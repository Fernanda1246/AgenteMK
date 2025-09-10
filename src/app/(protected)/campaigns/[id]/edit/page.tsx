import { notFound } from "next/navigation";
import { createSupabaseServerReadOnly } from "@/lib/supabaseServer";
import SubmitForApprovalClient from "./SubmitForApprovalClient";
import styles from "./editorHeader.module.css";
import EditForm from "./EditForm";

export const dynamic = "force-dynamic";
export const revalidate = 0;

type Props = { params: { id: string } };

export default async function EditCampaignPage({ params }: Props) {
  const supabase = await createSupabaseServerReadOnly();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user?.id) notFound();

  const { data: camp, error } = await supabase
    .from("campaigns")
    .select("id, title, brief, audience, offer, channels, status, updated_at")
    .eq("id", params.id)
    .single();

  if (error || !camp) notFound();

  const badgeCls =
    camp.status === "approved" ? `${styles.badge} ${styles.approved}` :
    camp.status === "rejected" ? `${styles.badge} ${styles.rejected}` :
    camp.status === "submitted" ? `${styles.badge} ${styles.submitted}` :
    camp.status === "archived" ? `${styles.badge} ${styles.archived}` :
    styles.badge;

  const showSubmit = camp.status === "draft" || camp.status === "rejected";

  return (
    <div>
      <div className={styles.header}>
        <div className={styles.left}>
          <span className={badgeCls}>{camp.status}</span>
          <span className={styles.note}>
            Última atualização: {new Date(camp.updated_at).toLocaleString()}
          </span>
        </div>

        {showSubmit ? (
          <SubmitForApprovalClient id={camp.id} />
        ) : (
          <span className={styles.note}>
            {camp.status === "submitted" && "Aguardando aprovação…"}
            {camp.status === "approved" && "Aprovada ✅"}
            {camp.status === "archived" && "Arquivada"}
          </span>
        )}
      </div>

      {/* Editor com autosave (já existente) */}
      <EditForm campaign={camp as any} />
    </div>
  );
}