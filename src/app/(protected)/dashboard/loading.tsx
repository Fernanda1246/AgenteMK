import Card from "@/components/ui/Card";
import Skeleton from "@/components/Skeleton";

export default function Loading(){
  return (
    <div className="grid">
      {/* Banner placeholder */}
      <div style={{
        padding:"12px 16px", border:"1px solid var(--line)", borderRadius:12,
        background:"var(--surface-2)", marginBottom:20
      }}>
        <Skeleton height={14} lines={2} />
      </div>

      <div className="grid grid-3">
        {/* 4 KPIs */}
        <Card><Skeleton height={18} lines={2} /></Card>
        <Card><Skeleton height={18} lines={2} /></Card>
        <Card><Skeleton height={18} lines={2} /></Card>
        <Card><Skeleton height={18} lines={2} /></Card>

        {/* Decisões */}
        <Card title="Decisões recentes"><Skeleton height={14} lines={4} /></Card>

        {/* Top/Bottom */}
        <Card title="Top / Bottom 3"><Skeleton height={14} lines={6} /></Card>

        {/* Alertas */}
        <Card title="Alertas"><Skeleton height={14} lines={2} /></Card>
      </div>
    </div>
  );
}
