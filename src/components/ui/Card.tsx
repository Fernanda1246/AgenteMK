import styles from "./Card.module.css";
import { PropsWithChildren, ReactNode } from "react";

export default function Card({title,action,children}:PropsWithChildren<{title?:string;action?:ReactNode}>){
  return (
    <section className={styles.card}>
      {(title||action) && (
        <div className={styles.header}>
          <h3 className={styles.title}>{title}</h3>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}
