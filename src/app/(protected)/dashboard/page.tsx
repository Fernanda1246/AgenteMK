import styles from "./dashboard.module.css";
import OnboardingWidget from "./OnboardingWidget";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function Dashboard() {
  return (
    <div className={styles.wrap}>
      <div className={styles.grid}>
        {/* Widget de Onboarding */}
        {/* @ts-expect-error Async Server Component */}
        <OnboardingWidget />

        {/* Espaço para futuros cards (métricas, últimas campanhas, etc.) */}
      </div>
    </div>
  );
}