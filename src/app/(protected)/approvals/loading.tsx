import Card from "@/components/ui/Card";
import Skeleton from "@/components/Skeleton";

export default function Loading(){
  return (
    <div className="grid">
      <Card title="Ações pendentes">
        <div className="grid">
          <div className="card"><Skeleton height={14} lines={3} /></div>
          <div className="card"><Skeleton height={14} lines={3} /></div>
        </div>
      </Card>
    </div>
  );
}
