"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/components/AuthProvider";

/** One lookup per signed-in user, shared by every ad slot on the page. */
let lookup: { userId: string; adFree: Promise<boolean> } | null = null;

function isAdFree(userId: string): Promise<boolean> {
  if (lookup?.userId !== userId) {
    const adFree = fetch("/api/usage", { cache: "no-store" })
      .then(async (res) => {
        if (!res.ok) throw new Error(`Usage lookup failed: ${res.status}`);
        return ((await res.json()) as { adFree?: unknown }).adFree !== false;
      })
      .catch(() => {
        lookup = null; // let the next page try again
        return true; // never risk showing ads to someone who paid
      });
    lookup = { userId, adFree };
  }
  return lookup.adFree;
}

/**
 * Whether this visitor should see ads: signed-out visitors and Free users do;
 * Pro, Power, gifted supporters and admins do not. "pending" until known, so
 * the ad script is never loaded for someone who turns out to be ad-free.
 */
export function useShowAds(): "pending" | "show" | "hide" {
  const { user, loading } = useAuth();
  const userId = user?.id ?? null;
  const [result, setResult] = useState<{ userId: string; adFree: boolean } | null>(null);

  useEffect(() => {
    if (loading || !userId) return;
    let active = true;
    void isAdFree(userId).then((adFree) => {
      if (active) setResult({ userId, adFree });
    });
    return () => {
      active = false;
    };
  }, [loading, userId]);

  if (loading) return "pending";
  if (!userId) return "show";
  if (result?.userId !== userId) return "pending";
  return result.adFree ? "hide" : "show";
}
