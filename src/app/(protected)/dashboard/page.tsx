import styles from "./dashboard.module.css";
import OnboardingWidgetServer from './OnboardingWidgetServer';
import OnboardingWidget from "./OnboardingWidget";
import OnboardingWidgetServer from './OnboardingWidgetServer';
export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function Dashboard() {
  return (
    <div className={styles.wrap}>
      <div className={styles.grid}>
        {/* Widget de Onboarding */}
<OnboardingWidgetServer />

        {/* EspaÃ§o para futuros cards (mÃ©tricas, Ãºltimas campanhas, etc.) */}
      </div>
    </div>
  );
}



