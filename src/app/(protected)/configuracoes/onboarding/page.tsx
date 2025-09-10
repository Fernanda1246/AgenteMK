import styles from "./onboarding.module.css";
import StepForm from "./StepForm";
import { resetOnboarding } from "./actions";
import { createSupabaseServerReadOnly } from "@/lib/supabaseServer";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function OnboardingPage() {
  const supabase = await createSupabaseServerReadOnly();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user?.id) {
    return <div style={{padding:16}}>Sem sessão.</div>;
  }

  const { data } = await supabase
    .from("onboarding")
    .select("company, goals, integrations, guardrails, completed, updated_at")
    .eq("user_id", user.id)
    .maybeSingle();

  const completed = !!data?.completed;

  async function doReset() {
    "use server";
    await resetOnboarding();
  }

  const badge = completed ? `${styles.badge} ${"done"}` : `${styles.badge} ${"missing"}`;

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <div className={styles.title}>Onboarding</div>
        <div className={styles.actions}>
          <span className={badge}>{completed ? "Concluído" : "Pendente"}</span>
          <form action={doReset} style={{display:"inline"}}>
            <button className={`${styles.btn} ${styles.secondary}`} type="submit">Recomeçar</button>
          </form>
        </div>
      </div>

      <div className={styles.grid}>
        <div className={styles.card}>
          <div className={styles.cardHead}>
            <h3>Empresa</h3>
            <span className={styles.badge}>{data?.company ? "preenchido" : "faltando"}</span>
          </div>
          <StepForm
            field="company"
            kind="json"
            label="Dados da empresa (JSON)"
            placeholder='{"nome":"Minha Empresa","segmento":"SaaS","tamanho":"10-50"}'
            initialValue={data?.company ?? {}}
            tip="Ex.: nome, segmento, público, tom de voz…"
          />
        </div>

        <div className={styles.card}>
          <div className={styles.cardHead}>
            <h3>Objetivos</h3>
            <span className={styles.badge}>{data?.goals ? "preenchido" : "faltando"}</span>
          </div>
          <StepForm
            field="goals"
            kind="textarea"
            label="Quais metas quer atingir?"
            placeholder="Crescer MQLs em 20%, melhorar taxa de aprovação de campanhas, etc."
            initialValue={data?.goals ?? ""}
          />
        </div>

        <div className={styles.card}>
          <div className={styles.cardHead}>
            <h3>Integrações</h3>
            <span className={styles.badge}>{data?.integrations ? "preenchido" : "faltando"}</span>
          </div>
          <StepForm
            field="integrations"
            kind="json"
            label="Integrações (JSON)"
            placeholder='{"crm":"HubSpot","ads":{"facebook":true,"google":false}}'
            initialValue={data?.integrations ?? {}}
            tip="Ex.: CRM, ferramentas de analytics, ads, etc."
          />
        </div>

        <div className={styles.card}>
          <div className={styles.cardHead}>
            <h3>Guardrails</h3>
            <span className={styles.badge}>{data?.guardrails ? "preenchido" : "faltando"}</span>
          </div>
          <StepForm
            field="guardrails"
            kind="textarea"
            label="Diretrizes e restrições"
            placeholder="O que pode e não pode; palavras proibidas; exigências legais…"
            initialValue={data?.guardrails ?? ""}
          />
        </div>
      </div>
    </div>
  );
}