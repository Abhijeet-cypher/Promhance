/**
 * Single source of truth for subscription plans.
 * Used by the /pricing page now, and by quota enforcement later
 * (see PLAN_LIMITS — keep marketing copy and limits in one place).
 */

import { ADS_ENABLED } from "@/lib/ads";

export type PlanId = "free" | "pro" | "power";

/** `anonymous` = visitors who have not signed in. Not a purchasable plan. */
export type TierId = PlanId | "anonymous";

export type PlanLimits = {
  /** Total enhancements per period (Basic + Detail runs). */
  enhancementsPerMonth: number;
  /** Cap on Detail-mode (`high` intensity) runs, counted inside the total. null = only the total applies. */
  detailPerMonth: number | null;
  /** Quick-action refinements per period. Tracked separately from the total. */
  refinePerMonth: number;
  /**
   * Deep Research runs per period (research before enhancing). Open to every
   * tier during the beta; 0 would mean "not included". Each run also uses one
   * enhancement, and it is the most token-hungry feature, so it is capped.
   */
  researchPerMonth: number;
  /** PromAI chat messages per period (Ask + Test). Counted on their own, not as enhancements. */
  promaiPerMonth: number;
};

/**
 * ONE place to tune every number. Enforcement (lib/quota.ts) reads only this
 * table; the /pricing copy in PLANS below must be kept in step by hand.
 */
export const PLAN_LIMITS: Record<TierId, PlanLimits> = {
  anonymous: { enhancementsPerMonth: 10, detailPerMonth: 0, refinePerMonth: 0, researchPerMonth: 3, promaiPerMonth: 20 },
  free: { enhancementsPerMonth: 30, detailPerMonth: 5, refinePerMonth: 5, researchPerMonth: 5, promaiPerMonth: 100 },
  pro: { enhancementsPerMonth: 300, detailPerMonth: null, refinePerMonth: 60, researchPerMonth: 15, promaiPerMonth: 1000 },
  power: { enhancementsPerMonth: 1000, detailPerMonth: null, refinePerMonth: 200, researchPerMonth: 60, promaiPerMonth: 3000 },
};

/** Anonymous ids are client-generated and resettable, so each IP also gets a monthly ceiling of this multiple. */
export const ANON_IP_MULTIPLIER = 3;

export type Plan = {
  id: PlanId;
  name: string;
  tagline: string;
  badge?: string;
  priceMonthly: number;
  priceNote: string;
  audience: string;
  /** Shipped features only: never list something that is not built yet. */
  features: string[];
  cta: string;
  highlighted?: boolean;
};

export const PLANS: Plan[] = [
  {
    id: "free",
    name: "Free",
    tagline: "Acquisition",
    priceMonthly: 0,
    priceNote: "Forever",
    audience: "Everything you need to start writing better prompts",
    features: [
      "30 enhancements/month",
      "5 Detail Mode (High intensity) runs/month",
      "5 one-click refinements/month",
      "5 Deep Research runs/month (beta)",
      "6 modes: LLM, image, code, marketing, writing and general",
      "Searchable prompt history with saved versions, synced to your account",
      "100 PromAI chat messages/month to ask questions and test prompts",
      "Viral prompts library",
    ],
    cta: "Get started free",
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "My recommendation",
    badge: "Most popular",
    priceMonthly: 4.99,
    priceNote: "/ month",
    audience: "For students, developers and everyday AI users",
    features: [
      "Everything in Free",
      ...(ADS_ENABLED ? ["No ads"] : []),
      "300 enhancements/month",
      "Full Detail Mode: use it for any of your enhancements",
      "60 one-click refinements/month",
      "15 Deep Research runs/month (beta)",
      "1,000 PromAI chat messages/month",
    ],
    cta: "Join the Pro waitlist",
    highlighted: true,
  },
  {
    id: "power",
    name: "Power",
    tagline: "Advanced users",
    priceMonthly: 9.99,
    priceNote: "/ month",
    audience: "For developers, freelancers, creators and heavy AI users",
    features: [
      "Everything in Pro",
      "1,000 enhancements/month",
      "200 one-click refinements/month",
      "60 Deep Research runs/month (beta)",
      "3,000 PromAI chat messages/month",
    ],
    cta: "Join the Power waitlist",
  },
];
