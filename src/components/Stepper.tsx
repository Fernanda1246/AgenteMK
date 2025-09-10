import styles from "./Stepper.module.css";

export type Step = { label: string; href?: string };

export default function Stepper({
  steps,
  current
}: { steps: Step[]; current: number }) {
  return (
    <ol className={styles.wrap} aria-label="Progresso do onboarding">
      {steps.map((s, i) => {
        const state =
          i < current ? styles.done :
          i === current ? styles.active : styles.todo;
        return (
          <li key={s.label} className={[styles.item, state].join(" ")}>
            <div className={styles.bullet} aria-hidden>
              {i < current ? "✓" : i + 1}
            </div>
            <div className={styles.label}>{s.label}</div>
          </li>
        );
      })}
    </ol>
  );
}
