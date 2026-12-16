import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase/server";
import { adminOrError } from "@/lib/admin";
import { isValidUuid } from "@/lib/supabase/identity";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const DEFAULT_LIMIT = 25;
const MAX_LIMIT = 100;
const MAX_SEARCH_LENGTH = 200;

function clampInt(value: string | null, fallback: number, min: number, max: number) {
  const parsed = Number.parseInt(value ?? "", 10);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.min(Math.max(parsed, min), max);
}

function escapeForLike(value: string): string {
  return value.replace(/[\\%_]/g, (char) => `\\${char}`);
}

/**
 * GET /api/admin/users
 *
 * Paginated profiles with per-user activity counts, country and last activity.
 */
export async function GET(req: Request) {
  const guard = await adminOrError();
  if (!guard.ok) return guard.response;

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ error: "Not configured." }, { status: 503 });
  }

  const { searchParams } = new URL(req.url);
  const limit = clampInt(searchParams.get("limit"), DEFAULT_LIMIT, 1, MAX_LIMIT);
  const offset = clampInt(searchParams.get("offset"), 0, 0, 1_000_000);
  const search = (searchParams.get("q") ?? "").trim().slice(0, MAX_SEARCH_LENGTH);

  const [page, total] = await Promise.all([
    supabase.rpc("admin_users_page", {
      p_limit: limit,
      p_offset: offset,
      p_search: search || null,
    }),
    (() => {
      let countQuery = supabase
        .from("profiles")
        .select("*", { count: "exact", head: true });
      if (search) {
        const term = escapeForLike(search);
        countQuery = countQuery.or(`email.ilike.%${term}%,display_name.ilike.%${term}%`);
      }
      return countQuery;
    })(),
  ]);

  if (page.error) {
    console.error("Admin users failed:", page.error.message);
    return NextResponse.json(
      { error: "Could not load users. Has the admin migration been run?" },
      { status: 500 }
    );
  }

  const users = (page.data ?? []) as { id: string; [key: string]: unknown }[];
  const benefits = users.length
    ? await supabase
        .from("user_benefits")
        .select("user_id, unlimited_usage")
        .in("user_id", users.map((user) => user.id))
    : { data: [], error: null };
  if (benefits.error) console.error("Admin user benefits failed:", benefits.error.message);
  const gifted = new Set(
    (benefits.data ?? []).filter((row) => row.unlimited_usage).map((row) => row.user_id)
  );

  return NextResponse.json({
    users: users.map((user) => ({ ...user, unlimited_usage: gifted.has(user.id) })),
    benefitsAvailable: !benefits.error,
    total: total.count ?? (page.data?.length ?? 0),
    limit,
    offset,
  }, { headers: { "Cache-Control": "no-store" } });
}

/** PATCH /api/admin/users — grant or revoke an unlimited-usage gift. */
export async function PATCH(req: Request) {
  const guard = await adminOrError();
  if (!guard.ok) return guard.response;

  const body = await req.json().catch(() => null);
  if (
    !body || Array.isArray(body) ||
    !isValidUuid(body.userId) || typeof body.unlimitedUsage !== "boolean"
  ) {
    return NextResponse.json(
      { error: "A valid userId and unlimitedUsage boolean are required." },
      { status: 400 }
    );
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ error: "Not configured." }, { status: 503 });

  const { data: user, error: userError } = await supabase
    .from("profiles")
    .select("id")
    .eq("id", body.userId)
    .maybeSingle();
  if (userError) {
    console.error("Benefit user lookup failed:", userError.message);
    return NextResponse.json({ error: "Could not load user." }, { status: 500 });
  }
  if (!user) return NextResponse.json({ error: "User not found." }, { status: 404 });

  const { data, error } = await supabase
    .from("user_benefits")
    .upsert({
      user_id: body.userId,
      unlimited_usage: body.unlimitedUsage,
      updated_by: guard.userId,
      updated_at: new Date().toISOString(),
    })
    .select("user_id, unlimited_usage")
    .single();

  if (error || !data) {
    console.error("Benefit update failed:", error?.message);
    return NextResponse.json(
      { error: "Could not save the benefit. Check that the user benefits migration has been run." },
      { status: 500 }
    );
  }
  return NextResponse.json({
    userId: data.user_id,
    unlimitedUsage: data.unlimited_usage,
  }, { headers: { "Cache-Control": "no-store" } });
}
