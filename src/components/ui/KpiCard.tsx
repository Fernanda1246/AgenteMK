import styles from "./KpiCard.module.css";

export default function KpiCard({label,value,delta}:{label:string;value:string;delta?:number}){
  const cls = delta===undefined ? "" : (delta>=0 ? styles.deltaPos : styles.deltaNeg);
  return (
    <div className={styles.wrap}>
      <div className={styles.label}>{label}</div>
      <div className={styles.value}>{value}</div>
      {delta!==undefined && <div className={cls}>{delta>0?`↑ ${delta}%`:`↓ ${Math.abs(delta)}%`}</div>}
    </div>
  );
}
