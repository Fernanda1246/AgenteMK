"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerAction } from "@/lib/supabaseServer";

/** Enviar campanha para aprovação */
export async function submitForApproval(id: string) {
  const supabase = await createSupabaseServerAction();
  const { error } = await supabase
    .from("campaigns")
    .update({ status: "submitted", updated_at: new Date().toISOString() })
    .eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/approvals");
  revalidatePath("/campaigns");
}

/** Aprovar campanha + log com comentário (opcional) */
export async function approveCampaign(id: string, comment?: string) {
  const supabase = await createSupabaseServerAction();

  const ins = await supabase
    .from("approvals_log")
    .insert({ campaign_id: id, action: "approved", comment: comment ?? null })
    .select("id")
    .single();
  if (ins.error) throw new Error(ins.error.message);

  const up = await supabase
    .from("campaigns")
    .update({ status: "approved", updated_at: new Date().toISOString() })
    .eq("id", id);
  if (up.error) throw new Error(up.error.message);

  revalidatePath("/approvals");
  revalidatePath("/campaigns");
}

/** Rejeitar campanha + log com comentário (opcional) */
export async function rejectCampaign(id: string, comment?: string) {
  const supabase = await createSupabaseServerAction();

  const ins = await supabase
    .from("approvals_log")
    .insert({ campaign_id: id, action: "rejected", comment: comment ?? null })
    .select("id")
    .single();
  if (ins.error) throw new Error(ins.error.message);

  const up = await supabase
    .from("campaigns")
    .update({ status: "rejected", updated_at: new Date().toISOString() })
    .eq("id", id);
  if (up.error) throw new Error(up.error.message);

  revalidatePath("/approvals");
  revalidatePath("/campaigns");
}