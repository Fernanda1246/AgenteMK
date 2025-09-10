"use client";
import { useState, useTransition } from "react";
import { approveCampaign, rejectCampaign } from "./actions";
import styles from "./approvals.module.css";

export default function ApproveRejectClient({ id }: { id: string }) {
  const [comment, setComment] = useState("");
  const [pending, start] = useTransition();

  const onApprove = () => start(async () => {
    await approveCampaign(id, comment.trim() || undefined);
    setComment("");
  });

  const onReject = () => start(async () => {
    await rejectCampaign(id, comment.trim() || undefined);
    setComment("");
  });

  return (
    <div className={styles.form}>
      <input
        className={styles.input}
        placeholder="Comentário (opcional)"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />
      <div className={styles.actions}>
        <button className={styles.btn} onClick={onApprove} disabled={pending}>
          {pending ? "Aprovando…" : "Aprovar"}
        </button>
        <button className={`${styles.btn} ${styles.danger}`} onClick={onReject} disabled={pending}>
          {pending ? "Rejeitando…" : "Rejeitar"}
        </button>
      </div>
    </div>
  );
}