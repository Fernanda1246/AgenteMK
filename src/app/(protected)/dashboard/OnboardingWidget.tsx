import Link from "next/link";
import styles from "./dashboard.module.css";
import { createSupabaseServerReadOnly } from "@/lib/supabaseServer";

type Steps = { company?: any; goals?: any; integrations?: any; guardrails?: any; completed?: boolean; updated_at?: string };

const fmt = (iso?: string|null) =>
  iso ? new Date(iso).toLocaleString(undefined, { dateStyle: "short", timeStyle: "short" }) : "—";

export default async function OnboardingWidget() {
  const supabase = await createSupabaseServerReadOnly();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user?.id) return null;

  const { data } = await supabase
    .from("onboarding")
    .select("company, goals, integrations, guardrails, completed, updated_at")
    .eq("user_id", user.id)
    .maybeSingle();

  const steps: Steps = data ?? {};
  const done = !!steps.completed;

  const stepOk = (v: any) => v != null && (typeof v === "string" ? v.trim().length > 0 : true);
  const items = [
    { k: "company", label: "Empresa", ok: stepOk(steps.company) },
    { k: "goals", label: "Objetivos", ok: stepOk(steps.goals) },
    { k: "integrations", label: "Integrações", ok: stepOk(steps.integrations) },
    { k: "guardrails", label: "Guardrails", ok: stepOk(steps.guardrails) },
  ];

  return (
    <section className={styles.card} aria-labelledby="onb-title">
      <div className={styles.head}>
        <h2 id="onb-title" className={styles.title}>Onboarding</h2>
        <span className={`${styles.badge} ${done? styles.done : styles.pending}`}>
          {done ? "Concluído" : "Pendente"}
        </span>
      </div>

      <div className={styles.meta}>Última atualização: {fmt(steps.updated_at)}</div>

      <div className={styles.list}>
        {items.map(it => (
          <div key={it.k} className={styles.item}>
            <span className={`${styles.dot} ${it.ok ? "ok" : ""}`} />
            <div>
              <div><strong>{it.label}:</strong> {it.ok ? "preenchido" : "faltando"}</div>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.actions}>
        <Link href="/configuracoes/onboarding" className={styles.btn}>
          {done ? "Revisar" : "Completar agora"}
        </Link>
        {!done && (
          <Link href="/configuracoes" className={`${styles.btn} ${styles.secondary}`}>
            Ver configurações
          </Link>
        )}
      </div>
    </section>
  );
}