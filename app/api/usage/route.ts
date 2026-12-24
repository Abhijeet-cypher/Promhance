import { NextResponse } from "next/server";
import { getAdmin } from "@/lib/admin";
import { isQuotaEnforced } from "@/lib/app-settings";
import { getEntitlements } from "@/lib/entitlements";
import { getUsage } from "@/lib/quota";
import { parseAnonId, resolveUserId } from "@/lib/supabase/identity";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * GET /api/usage?anon_id=<uuid>
 *
 * What the caller's plan allows and how much of it is used this period, so the
 * UI can lock/unlock Deep Research and show "n left". Display only: every
 * limit is enforced again server-side on the action itself.
 */
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const anonId = parseAnonId(searchParams.get("anon_id"));
  const userId = await resolveUserId();

  const [ent, admin, enforced] = await Promise.all([
    getEntitlements(userId),
    getAdmin(),
    isQuotaEnforced(),
  ]);
  const used = await getUsage(userId, anonId, ent);

  const researchLimit = ent.limits.researchPerMonth;
  const enhancementLimit = ent.limits.enhancementsPerMonth;
  return NextResponse.json(
    {
      tier: ent.tier,
      signedIn: Boolean(userId),
      supporterBenefit: ent.unlimitedUsage,
      // Admins are ad-free too, so they never click ads on their own site.
      adFree: admin.admin || ent.unlimitedUsage || ent.tier === "pro" || ent.tier === "power",
      resetsAt: ent.resetsAt,
      enhancements: {
        // Admins bypass the plan limits, like research.
        unlimited: admin.admin || ent.unlimitedUsage,
        limit: enhancementLimit,
        used: used.total,
        remaining: Math.max(0, enhancementLimit - used.total),
      },
      refine: {
        // False only when the plan has no refinements at all (signed out).
        allowed: !enforced || ent.unlimitedUsage || ent.limits.refinePerMonth > 0,
      },
      detail: {
        // High depth. False only when the plan has none at all (signed out).
        allowed:
          !enforced || admin.admin || ent.unlimitedUsage || ent.limits.detailPerMonth !== 0,
      },
      research: {
        // Open to every tier (beta); a tier with a 0 limit would be locked.
        allowed: admin.admin || ent.unlimitedUsage || researchLimit > 0,
        unlimited: admin.admin || ent.unlimitedUsage,
        limit: researchLimit,
        used: used.research,
      },
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
