"use client";
import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { duplicateCampaign, archiveCampaign } from "./actions";
import styles from "./campaigns.module.css";

export default function ClientActions({ id }: { id: string }) {
  const [pending, start] = useTransition();
  const router = useRouter();

  const dup = () => start(async () => {
    try {
      await duplicateCampaign(id);
      router.refresh();
    } catch (e) { alert("Erro ao duplicar"); }
  });

  const arch = () => start(async () => {
    try {
      await archiveCampaign(id);
      router.refresh();
    } catch (e) { alert("Erro ao arquivar"); }
  });

  return (
    <div className={styles.actions}>
      <button className={styles.btn} onClick={dup} disabled={pending}>
        {pending ? "Duplicando…" : "Duplicar"}
      </button>
      <span>·</span>
      <button className={styles.btn} onClick={arch} disabled={pending}>
        {pending ? "Arquivando…" : "Arquivar"}
      </button>
    </div>
  );
}