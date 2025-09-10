import { NextResponse } from "next/server";
import { createSupabaseServerAction } from "@/lib/supabaseServer";

/**
 * GET /api/onboarding/status
 * Retorna status consolidado do onboarding da usuária autenticada.
 * - 401 se não houver sessão
 * - 200 com defaults se ainda não existe registro
 */
export async function GET() {
  try {
    const supabase = await createSupabaseServerAction();

    // sessão
    const { data: { user }, error: uerr } = await supabase.auth.getUser();
    if (uerr || !user?.id) {
      return NextResponse.json({ ok: false, reason: "unauthorized" }, { status: 401 });
    }

    // busca registro
    const { data, error } = await supabase
      .from("onboarding")
      .select("company, goals, integrations, guardrails, completed, updated_at")
      .eq("user_id", user.id)
      .single();

    // se não existir, devolve defaults (não é erro)
    const payload = error ? {
      ok: true,
      completed: false,
      steps: {
        company: null,
        goals: null,
        integrations: null,
        guardrails: null,
      },
      updated_at: null,
    } : {
      ok: true,
      completed: !!data?.completed,
      steps: {
        company: data?.company ?? null,
        goals: data?.goals ?? null,
        integrations: data?.integrations ?? null,
        guardrails: data?.guardrails ?? null,
      },
      updated_at: data?.updated_at ?? null,
    };

    const res = NextResponse.json(payload, { status: 200 });
    // cache off para RSC
    res.headers.set("Cache-Control", "no-store");
    return res;
  } catch (e: any) {
    console.error("onboarding/status error:", e?.message ?? e);
    return NextResponse.json({ ok: false, reason: "internal_error" }, { status: 500 });
  }
}