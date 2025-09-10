import styles from "./Skeleton.module.css";

export default function Skeleton({ lines = 1, height = 14 }: { lines?: number; height?: number }) {
  return (
    <div className={styles.block}>
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} className={styles.shimmer} style={{ height, marginBottom: 8 }} />
      ))}
    </div>
  );
}
