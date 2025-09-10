import Link from "next/link";
import styles from "./reports.module.css";
import { getMetrics, getTopRecent } from "./queries";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function ReportsPage({ searchParams }: { searchParams: { scope?: string } }) {
  const scope = (searchParams?.scope === "all" ? "all" : "last30") as "last30"|"all";

  const [m, top] = await Promise.all([
    getMetrics(scope),
    getTopRecent(5),
  ]);

  return (
    <div className={styles.wrap}>
      <div className={styles.head}>
        <h1 className={styles.title}>Relatórios</h1>
        <div className={styles.actions}>
          <Link className={`${styles.btn} ${styles.secondary}`} href="/api/reports/export">Export CSV</Link>
          <Link className={`${styles.btn} ${scope==="last30" ? "" : styles.secondary}`} href="/reports?scope=last30">Últimos 30 dias</Link>
          <Link className={`${styles.btn} ${scope==="all" ? "" : styles.secondary}`} href="/reports?scope=all">Todos os tempos</Link>
        </div>
      </div>

      <div className={styles.grid}>
        <section className={styles.card} aria-labelledby="kpi-title">
          <h2 id="kpi-title" className={styles.cardTitle}>Métricas</h2>
          <div className={styles.mgrid}>
            <div className={styles.kpi}>
              <div className={styles.kpiLabel}>Campanhas criadas</div>
              <div className={styles.kpiValue}>{m.totalCreated}</div>
              <div className={styles.kpiNote}>{scope==="last30"?"últimos 30 dias":"todos os tempos"}</div>
            </div>
            <div className={styles.kpi}>
              <div className={styles.kpiLabel}>Campanhas aprovadas</div>
              <div className={styles.kpiValue}>{m.totalApproved}</div>
              <div className={styles.kpiNote}>{scope==="last30"?"últimos 30 dias":"todos os tempos"}</div>
            </div>
            <div className={styles.kpi}>
              <div className={styles.kpiLabel}>Taxa de aprovação</div>
              <div className={styles.kpiValue}>{m.approvalRate}%</div>
              <div className={styles.kpiNote}>aprovadas / criadas</div>
            </div>
          </div>
        </section>

        <section className={styles.card} aria-labelledby="top-title">
          <h2 id="top-title" className={styles.cardTitle}>Top campanhas recentes</h2>
          <table className={styles.table}>
            <thead>
              <tr className={styles.tr}>
                <th className={styles.th}>Título</th>
                <th className={styles.th}>Status</th>
                <th className={styles.th}>Atualizada</th>
              </tr>
            </thead>
            <tbody>
              {top.map((c) => (
                <tr key={c.id} className={styles.tr}>
                  <td className={styles.td}>
                    <Link href={`/campaigns/${c.id}/edit`}>{c.title || "(Sem título)"}</Link>
                  </td>
                  <td className={styles.td}>
                    <span className={`${styles.badge} ${c.status==="approved"?styles.approved:c.status==="submitted"?styles.submitted:c.status==="rejected"?styles.rejected:c.status==="archived"?styles.archived:""}`}>
                      {c.status}
                    </span>
                  </td>
                  <td className={styles.td}>
                    <span className={styles.meta}>{new Date(c.updated_at).toLocaleString()}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}