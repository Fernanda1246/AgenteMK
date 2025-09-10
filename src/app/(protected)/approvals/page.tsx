import styles from "./approvals.module.css";
import ApprovalsListServer from "./ApprovalsListServer";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function Page({ searchParams }: { searchParams: { tab?: string } }) {
  const tab = (searchParams?.tab as any) ?? "pending";
  const Tab = ({t,label}:{t:"pending"|"approved"|"rejected",label:string}) => (
    <a href={`/approvals?tab=${t}`} className={styles.tab} data-active={tab===t? "true":"false"}>{label}</a>
  );

  return (
    <div className={styles.wrapper}>
      <div className={styles.toolbar}>
        <div className={styles.tabs}>
          <Tab t="pending" label="Pendentes" />
          <Tab t="approved" label="Aprovadas" />
          <Tab t="rejected" label="Rejeitadas" />
        </div>
      </div>

      {/* @ts-expect-error Async Server Component */}
      <ApprovalsListServer tab={tab} />
    </div>
  );
}