"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useShowAds } from "@/components/ads/use-show-ads";
import { ADSENSE_CLIENT, adSlotId, type AdPlacement } from "@/lib/ads";

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

let script: Promise<void> | null = null;

/** Loads the AdSense script once per visit. Rejects when it is blocked. */
function loadAdSense(client: string): Promise<void> {
  script ??= new Promise((resolve, reject) => {
    const el = document.createElement("script");
    el.async = true;
    el.crossOrigin = "anonymous";
    el.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`;
    el.onload = () => resolve();
    el.onerror = () => reject(new Error("AdSense script blocked"));
    document.head.appendChild(el);
  });
  return script;
}

/**
 * One labelled ad. Renders nothing when ads are off or the visitor is ad-free.
 * The height is fixed so the page does not jump when the ad arrives; if no ad
 * arrives, the space shows a small upgrade message instead.
 */
export default function AdSlot({
  placement,
  className = "",
}: {
  placement: AdPlacement;
  className?: string;
}) {
  const slotId = adSlotId(placement);
  if (!slotId || !ADSENSE_CLIENT) return null;
  return <ActiveAdSlot client={ADSENSE_CLIENT} slotId={slotId} className={className} />;
}

function ActiveAdSlot({
  client,
  slotId,
  className,
}: {
  client: string;
  slotId: string;
  className: string;
}) {
  const visibility = useShowAds();
  const adRef = useRef<HTMLModElement>(null);
  const requested = useRef(false);
  const [empty, setEmpty] = useState(false);

  useEffect(() => {
    const ad = adRef.current;
    if (visibility !== "show" || !ad) return;

    // AdSense reports the outcome on the element itself.
    const observer = new MutationObserver(() => {
      if (ad.dataset.adStatus === "unfilled") setEmpty(true);
    });
    observer.observe(ad, { attributes: true, attributeFilter: ["data-ad-status"] });

    // Ask for exactly one ad per mounted slot (effects run twice in dev).
    if (!requested.current) {
      requested.current = true;
      loadAdSense(client)
        .then(() => {
          (window.adsbygoogle ??= []).push({});
        })
        .catch(() => setEmpty(true));
    }
    return () => observer.disconnect();
  }, [visibility, client]);

  if (visibility === "hide") return null;

  return (
    <div className={`not-prose flex h-[312px] flex-col ${className}`}>
      {empty ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-2 rounded-2xl border border-[#2a2a2a] bg-[#111111] px-6 text-center">
          <span className="text-sm font-semibold text-white">Promhance is free thanks to ads</span>
          <Link href="/pricing" className="text-sm text-blue-400 hover:text-blue-300">
            Go ad-free with Pro
          </Link>
        </div>
      ) : (
        <>
          <span className="block h-8 text-center text-[11px] leading-8 text-[#737373]">
            Advertisement
          </span>
          {visibility === "show" && (
            <ins
              ref={adRef}
              className="adsbygoogle"
              style={{ display: "block", width: "100%", height: 280 }}
              data-ad-client={client}
              data-ad-slot={slotId}
              // Test ads outside production, so development never counts as traffic.
              data-adtest={process.env.NODE_ENV === "production" ? undefined : "on"}
            />
          )}
        </>
      )}
    </div>
  );
}
