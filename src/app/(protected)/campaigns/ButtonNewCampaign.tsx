"use client";

import { useFormStatus } from "react-dom";
import styles from "./campaigns.module.css";
import { createCampaignAndGoToEdit } from "./actions";

function Submit() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className={styles.primary} disabled={pending}>
      {pending ? "Criando…" : "Nova campanha"}
    </button>
  );
}

export default function ButtonNewCampaign() {
  return (
    <form action={createCampaignAndGoToEdit}>
      <Submit />
    </form>
  );
}