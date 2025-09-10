import Card from "@/components/ui/Card";
import Skeleton from "@/components/Skeleton";

export default function Loading(){
  return (
    <div className="grid">
      <Card title="Campanhas">
        <Skeleton height={14} lines={8} />
      </Card>
      <Card title="Experimentos">
        <Skeleton height={14} lines={4} />
      </Card>
    </div>
  );
}
