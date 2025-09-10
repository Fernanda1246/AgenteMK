"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createSupabaseServerAction } from "@/lib/supabaseServer";

/** Cria campanha e vai para /edit (user_id vem de trigger/DEFAULT + RLS) */
export async function createCampaignAndGoToEdit() {
  const supabase = await createSupabaseServerAction();

  const { data, error } = await supabase
    .from("campaigns")
    .insert({})
    .select("id")
    .single();

  if (error) throw new Error(error.message);
  revalidatePath("/campaigns");
  redirect(`/campaigns/${data.id}/edit`);
}

/** Duplica campanha da dona (RLS aplica) */
export async function duplicateCampaign(id: string) {
  const supabase = await createSupabaseServerAction();

  const { data: original, error: e1 } = await supabase
    .from("campaigns")
    .select("title, brief, audience, offer, channels, status")
    .eq("id", id)
    .single();

  if (e1) throw new Error(e1.message || "Campanha não encontrada.");

  const copyTitle = original?.title ? `${original.title} (cópia)` : "Nova campanha (cópia)";

  const { data: inserted, error: e2 } = await supabase
    .from("campaigns")
    .insert({
      title: copyTitle,
      brief: original?.brief ?? "",
      audience: original?.audience ?? "",
      offer: original?.offer ?? "",
      channels: original?.channels ?? [],
      status: "draft",
    })
    .select("id")
    .single();

  if (e2) throw new Error(e2.message);

  revalidatePath("/campaigns");
  return inserted.id as string;
}

/** Arquiva campanha */
export async function archiveCampaign(id: string) {
  const supabase = await createSupabaseServerAction();

  const { error } = await supabase
    .from("campaigns")
    .update({ status: "archived", updated_at: new Date().toISOString() })
    .eq("id", id);

  if (error) throw new Error(error.message);
  revalidatePath("/campaigns");
}