import Link from "next/link";
import styles from "./campaigns.module.css";
import { createSupabaseServerReadOnly } from "@/lib/supabaseServer";
import ClientActions from "./ClientActions";

type Campaign = {
  id: string;
  title: string | null;
  status: "draft" | "submitted" | "approved" | "rejected" | "archived";
  updated_at: string;
};

const fmt = (iso: string) =>
  new Date(iso).toLocaleString(undefined, { dateStyle: "short", timeStyle: "short" });

export default async function CampaignListServer({ status }: { status?: string }) {
  const supabase = await createSupabaseServerReadOnly();

  const { data } = await supabase
    .from("campaigns")
    .select("id, title, status, updated_at")
    .order("updated_at", { ascending: false });

  let items = (data ?? []) as Campaign[];
  if (status && ["draft","submitted","approved","rejected","archived"].includes(status)) {
    items = items.filter(c => c.status === status);
  }

  if (items.length === 0) {
    return <div className={styles.empty}>Nenhuma campanha {status ? `(${status})` : ""} ainda.</div>;
  }

  const badge = (s: Campaign["status"]) => `${styles.badge} ${styles["st_"+s]}`;

  return (
    <ul className={styles.grid}>
      {items.map((c) => (
        <li key={c.id} className={styles.card}>
          <div className={styles.meta}>
            <span className={badge(c.status)}>{c.status}</span>
            <span className={styles.updated}>{fmt(c.updated_at)}</span>
          </div>

          <h3 className={styles.title}>
            <Link className={styles.link} href={`/campaigns/${c.id}/edit`}>
              {c.title || "(Sem título)"}
            </Link>
          </h3>

          <div className={styles.actions}>
            <Link className={styles.link} href={`/campaigns/${c.id}/edit`}>Editar</Link>
            <span>·</span>
            <ClientActions id={c.id} />
          </div>
        </li>
      ))}
    </ul>
  );
}