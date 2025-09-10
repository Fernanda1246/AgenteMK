import ButtonNewCampaign from "./ButtonNewCampaign";
import CampaignListServer from "./CampaignListServer";
import styles from "./campaigns.module.css";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function Page({ searchParams }: { searchParams: { status?: string } }) {
  const status = searchParams?.status;

  const Filter = () => {
    const link = (href: string, label: string, active: boolean) =>
      <a href={href} data-active={active ? "true" : "false"}>{label}</a>;
    return (
      <div className={styles.filter}>
        {link("/campaigns", "todas", !status)}
        {link("/campaigns?status=draft", "rascunhos", status==="draft")}
        {link("/campaigns?status=submitted", "pendentes", status==="submitted")}
        {link("/campaigns?status=approved", "aprovadas", status==="approved")}
        {link("/campaigns?status=rejected", "rejeitadas", status==="rejected")}
        {link("/campaigns?status=archived", "arquivadas", status==="archived")}
      </div>
    );
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.toolbar}>
        <Filter />
        <ButtonNewCampaign />
      </div>

      {/* @ts-expect-error Async Server Component */}
      <CampaignListServer status={status} />
    </div>
  );
}