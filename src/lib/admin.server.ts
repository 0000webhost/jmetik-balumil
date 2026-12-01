import type { SupabaseClient } from "@supabase/supabase-js";

import type { Database } from "@/integrations/supabase/types";

/** True when the signed-in caller holds the admin role (checked in the database). */
export async function callerIsAdmin(supabase: SupabaseClient<Database>, userId: string) {
  const { data, error } = await supabase.rpc("has_role", { _user_id: userId, _role: "admin" });
  return !error && data === true;
}

/**
 * Grants the admin role to an account whose verified email is on the admin allowlist
 * (administrators carried over from the source project). Returns whether the user is an admin.
 */
export async function claimAdminRole(userId: string): Promise<boolean> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data: existing } = await supabaseAdmin
    .from("user_roles")
    .select("id")
    .eq("user_id", userId)
    .eq("role", "admin")
    .maybeSingle();
  if (existing) return true;

  const { data: account, error } = await supabaseAdmin.auth.admin.getUserById(userId);
  const email = account.user?.email?.trim().toLowerCase();
  if (error || !email || !account.user?.email_confirmed_at) return false;

  const { data: allowed } = await supabaseAdmin
    .from("admin_allowlist")
    .select("email")
    .eq("email", email)
    .maybeSingle();
  if (!allowed) return false;

  const { error: grantError } = await supabaseAdmin
    .from("user_roles")
    .upsert({ user_id: userId, role: "admin" }, { onConflict: "user_id,role" });
  return !grantError;
}
