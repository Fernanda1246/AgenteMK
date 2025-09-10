"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerAction, createSupabaseServerReadOnly } from "@/lib/supabaseServer";

type Steps = {
  company?: any;
  goals?: any;
  integrations?: any;
  guardrails?: any;
};

async function getUserId() {
  const supa = await createSupabaseServerReadOnly();
  const { data: { user }, error } = await supa.auth.getUser();
  if (error || !user?.id) throw new Error("Sessão inválida.");
  return user.id;
}

function isComplete(data: Steps) {
  const has = (v: any) => v != null && (typeof v === "string" ? v.trim().length > 0 : true);
  return has(data.company) && has(data.goals) && has(data.integrations) && has(data.guardrails);
}

/** Upsert de uma etapa (autosave) */
export async function updateOnboardingField(field: keyof Steps, value: any) {
  const uid = await getUserId();
  const supabase = await createSupabaseServerAction();

  // carrega atual para calcular completed
  const { data: current } = await supabase
    .from("onboarding")
    .select("company, goals, integrations, guardrails, completed")
    .eq("user_id", uid)
    .maybeSingle();

  const next: Steps = { ...(current || {}), [field]: value };
  const completed = isComplete(next);

  const { error } = await supabase
    .from("onboarding")
    .upsert({ user_id: uid, ...next, completed })
    .eq("user_id", uid);

  if (error) return { ok: false, error: error.message };

  revalidatePath("/configuracoes/onboarding");
  revalidatePath("/dashboard");
  return { ok: true, completed };
}

/** Recomeçar onboarding (limpa dados e marca completed=false) */
export async function resetOnboarding() {
  const uid = await getUserId();
  const supabase = await createSupabaseServerAction();

  // sobrescreve registro para estado inicial
  const { error } = await supabase
    .from("onboarding")
    .upsert({
      user_id: uid,
      company: null,
      goals: null,
      integrations: null,
      guardrails: null,
      completed: false,
    })
    .eq("user_id", uid);

  if (error) return { ok: false, error: error.message };

  revalidatePath("/configuracoes/onboarding");
  revalidatePath("/dashboard");
  return { ok: true };
}