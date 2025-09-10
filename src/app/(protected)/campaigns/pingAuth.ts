"use server";
import { createSupabaseServerAction } from "@/lib/supabaseServer";

export async function pingAuth() {
  const supabase = await createSupabaseServerAction();
  const { data: { user }, error } = await supabase.auth.getUser();
  return { ok: !error && !!user?.id, uid: user?.id ?? null, err: error?.message ?? null };
}