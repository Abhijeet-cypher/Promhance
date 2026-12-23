/**
 * AdSense settings. All values are public ids (they appear in the page source)
 * and are read at BUILD time, so changing one needs a new build.
 *
 *  - publisher id only   → site verification tag + ads.txt; no ads, no ad script
 *  - publisher id + flag → ads show in every placement that has a slot id
 *
 * Setup guide: docs/adsense-setup.md
 */
const rawClient = (process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? "").trim();

/** "ca-pub-…", or null when unset or malformed. */
export const ADSENSE_CLIENT: string | null = /^ca-pub-\d+$/.test(rawClient) ? rawClient : null;

/** Master switch. Ads never show without it. */
export const ADS_ENABLED =
  ADSENSE_CLIENT !== null && process.env.NEXT_PUBLIC_ADS_ENABLED === "true";

export type AdPlacement = "blogMiddle" | "blogEnd" | "viralPrompts";

// Each variable is spelled out because Next.js only inlines literal names.
const SLOT_IDS: Record<AdPlacement, string | undefined> = {
  blogMiddle: process.env.NEXT_PUBLIC_ADSENSE_SLOT_BLOG_MIDDLE,
  blogEnd: process.env.NEXT_PUBLIC_ADSENSE_SLOT_BLOG_END,
  viralPrompts: process.env.NEXT_PUBLIC_ADSENSE_SLOT_VIRAL_PROMPTS,
};

/** The ad unit id for a placement, or null when ads are off or it has none. */
export function adSlotId(placement: AdPlacement): string | null {
  const id = (SLOT_IDS[placement] ?? "").trim();
  return ADS_ENABLED && /^\d+$/.test(id) ? id : null;
}
