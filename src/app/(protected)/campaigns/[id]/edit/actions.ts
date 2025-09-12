"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerAction } from "@/lib/supabaseServer";

/** Autosave de campo Ãºnico */
export async function updateCampaignField(formData: FormData) {
  const supabase = await createSupabaseServerAction();

  const id = String(formData.get("id") || "");
  const field = String(formData.get("field") || "");
  let value: any = formData.get("value");

  if (!id || !field) return { ok: false, error: "Dados insuficientes." };

  if (field === "channels") {
    const raw = String(value || "");
    value = raw.split(",").map(s => s.trim()).filter(Boolean);
  } else {
    value = String(value ?? "");
  }

  const payload: Record<string, any> = { [field]: value, updated_at: new Date().toISOString() };

  const { error } = await supabase
    .from("campaigns")
    .update(payload)
    .eq("id", id);

  if (error) return { ok: false, error: error.message };

  revalidatePath(`/campaigns/${id}/edit`);
  return { ok: true };
}

export async function updateCampaignFieldAction(formData: FormData): Promise<void> {
  "use server";
  await updateCampaignField(formData);
}
