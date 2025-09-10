import { redirect } from "next/navigation";
import { createSupabaseServerReadOnly } from "@/lib/supabaseServer";

/** Lê a usuária atual em Server Components (Next 15) e redireciona se não houver sessão */
export async function fetchUser() {
  const supabase = await createSupabaseServerReadOnly();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user?.id) {
    redirect("/login");
  }
  return user;
}