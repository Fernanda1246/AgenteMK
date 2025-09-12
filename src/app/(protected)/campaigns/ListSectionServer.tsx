import { Suspense } from "react";
import CampaignListServer from "./CampaignListServer";

export default async function ListSectionServer({ status }: { status?: string }) {
  return (
    <Suspense fallback={<div>Carregando campanhas…</div>}>
      {/* Server Component chamado por outro Server Component */}
      <CampaignListServer status={status} />
    </Suspense>
  );
}