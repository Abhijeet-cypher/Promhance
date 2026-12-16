import { getSupabaseAdmin } from "@/lib/supabase/server";

/**
 * Read on every entitlement check so grants and revocations apply across
 * serverless instances immediately. Missing storage never grants a benefit.
 */
export async function hasUnlimitedUsage(userId: string | null): Promise<boolean> {
  if (!userId) return false;
  const supabase = getSupabaseAdmin();
  if (!supabase) return false;

  const { data, error } = await supabase
    .from("user_benefits")
    .select("unlimited_usage")
    .eq("user_id", userId)
    .maybeSingle<{ unlimited_usage: boolean }>();

  if (error) {
    // Deploying the app before its migration must not break existing plans.
    if (error.code !== "42P01" && error.code !== "PGRST205") {
      console.error("User benefit lookup failed:", error.message);
    }
    return false;
  }
  return data?.unlimited_usage === true;
}
