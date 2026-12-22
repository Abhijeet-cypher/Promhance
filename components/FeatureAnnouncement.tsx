"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";

/**
 * The feature currently being announced. To announce something new, change every
 * field here, including `id` (each account sees a card once per id).
 *
 * This is deliberately a small card that never blocks the page, shown only to
 * signed-in accounts created before `releasedAt`. First-time visitors have no
 * "old version" to compare with, and a popup over a page opened from search
 * hurts both readers and rankings. Label new controls with a badge instead.
 */
const ANNOUNCEMENT = {
  id: "deep_research_beta_v1",
  releasedAt: "2026-11-24T23:40:55+05:30",
  title: "Deep Research (beta)",
  body: "Promhance can now research your topic first, then write a more complete prompt.",
  cta: { label: "Try Deep Research", href: "/#deep-research" },
};

const storageKey = (userId: string) => `promhance_announcement_${ANNOUNCEMENT.id}_${userId}`;

export default function FeatureAnnouncement() {
  const pathname = usePathname();
  const { user, loading } = useAuth();
  const [open, setOpen] = useState(false);
  const userId = user?.id;
  const seenIds = user?.user_metadata?.announcements_seen as string[] | undefined;
  const eligible =
    !!user &&
    new Date(user.created_at) < new Date(ANNOUNCEMENT.releasedAt) &&
    !seenIds?.includes(ANNOUNCEMENT.id);

  const dismiss = useCallback(() => {
    setOpen(false);
    if (!userId) return;
    try {
      window.localStorage.setItem(storageKey(userId), "1");
    } catch {
      // Storage unavailable — the account flag below still covers it.
    }
    // Best effort: remember it on the account so other devices don't show it.
    void createBrowserSupabaseClient()
      ?.auth.updateUser({
        data: { announcements_seen: [...new Set([...(seenIds ?? []), ANNOUNCEMENT.id])] },
      })
      .catch(() => {});
  }, [userId, seenIds]);

  useEffect(() => {
    if (loading || !eligible || !userId) return;
    try {
      if (window.localStorage.getItem(storageKey(userId)) === "1") return;
    } catch {
      // Can't read storage: rely on the account flag.
    }
    const timer = setTimeout(() => setOpen(true), 1200);
    return () => clearTimeout(timer);
  }, [loading, eligible, userId]);

  if (!open || !eligible) return null;
  if (pathname?.startsWith("/login") || pathname?.startsWith("/auth")) return null;

  return (
    <aside
      aria-labelledby="announcement-title"
      className="fixed bottom-4 inset-x-4 sm:left-auto sm:right-6 sm:bottom-6 sm:w-80 z-40 rounded-2xl border border-[#2a2a2a] bg-[#111111] p-4 shadow-[0_12px_40px_rgba(0,0,0,0.5)] animate-fade-in-up"
    >
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss announcement"
        className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center rounded-md text-[#a1a1a1] hover:text-white hover:bg-white/5 transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
      <p id="announcement-title" className="pr-8 text-sm font-semibold text-white">
        New: {ANNOUNCEMENT.title}
      </p>
      <p className="mt-1 text-sm text-[#a1a1a1] leading-relaxed">{ANNOUNCEMENT.body}</p>
      <Link
        href={ANNOUNCEMENT.cta.href}
        onClick={dismiss}
        className="mt-3 inline-block text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors"
      >
        {ANNOUNCEMENT.cta.label}
      </Link>
    </aside>
  );
}
