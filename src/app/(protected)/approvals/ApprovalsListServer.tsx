import Link from "next/link";
import styles from "./approvals.module.css";
import { createSupabaseServerReadOnly } from "@/lib/supabaseServer";
import ApproveRejectClient from "./ApproveRejectClient";

type Row = {
  id: string;
  title: string | null;
  status: "draft" | "submitted" | "approved" | "rejected" | "archived";
  updated_at: string;
};

type Log = { action: "approved"|"rejected"; comment: string | null; created_at: string };

const fmt = (iso: string) =>
  new Date(iso).toLocaleString(undefined, { dateStyle: "short", timeStyle: "short" });

export default async function ApprovalsListServer({ tab }: { tab: "pending"|"approved"|"rejected" }) {
  const supabase = await createSupabaseServerReadOnly();

  // Base: todas campanhas do usuÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¡rio (RLS cuida)
  const { data } = await supabase
    .from("campaigns")
    .select("id, title, status, updated_at")
    .order("updated_at", { ascending: false });

  let items = (data ?? []) as Row[];

  if (tab === "pending")   items = items.filter(i => i.status === "submitted");
  if (tab === "approved")  items = items.filter(i => i.status === "approved");
  if (tab === "rejected")  items = items.filter(i => i.status === "rejected");

  if (items.length === 0) {
    const label = tab === "pending" ? "pendentes" : tab === "approved" ? "aprovadas" : "rejeitadas";
    return <div className={styles.empty}>Nenhuma campanha {label}.</div>;
  }

  // Para aprovadas/rejeitadas, carrega ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Âºltimo comentÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¡rio (se houver)
  let comments: Record<string, Log | undefined> = {};
  if (tab !== "pending") {
    const ids = items.map(i => i.id);
    const { data: logs } = await supabase
      .from("approvals_log")
      .select("campaign_id:campaign_id, action, comment, created_at")
      .in("campaign_id", ids);
    for (const l of logs ?? []) {
      const k = (l as any).campaign_id as string;
      // mantÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â©m o mais recente
      if (!comments[k] || new Date(l.created_at) > new Date(comments[k]!.created_at))
        comments[k] = { action: l.action as any, comment: l.comment, created_at: l.created_at };
    }
  }

  const badge = (s: Row["status"]) => {
    const base = `${styles.badge}`;
    if (s === "approved") return `${base} ${styles.approved}`;
    if (s === "rejected") return `${base} ${styles.rejected}`;
    return base;
  };

  return (
    <ul className={styles.grid}>
      {items.map((c) => (
        <li key={c.id} className={styles.card}>
          <div className={styles.head}>
            <span className={badge(c.status)}>{c.status}</span>
            <span className={styles.meta}>{fmt(c.updated_at)}</span>
          </div>

          <h3 className={styles.title}>
            <Link className={styles.link} href={`/campaigns/${c.id}/edit`}>
              {c.title || "(Sem tÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â­tulo)"}
            </Link>
          </h3>

          {tab === "pending" ? (
            <ApproveRejectClient id={c.id} />
          ) : (
                        <div className={styles.meta}>
              {(() => {
                const cm = comments?.[c.id]?.comment as string | undefined;
                return cm && cm.length > 0 ? <>ComentÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¡rio: ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã¢â‚¬Å“{cm}ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚Â</> : <>Sem comentÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¡rio.</>;
              })()}
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
