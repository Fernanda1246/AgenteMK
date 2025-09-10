import { NextResponse } from "next/server";

export async function GET() {
  const data = {
    campaigns: [
      { id: "a1", name: "Campanha A", objective: "Leads", status: "Ativa", daily_budget: 200, cpa: 22, roas: 4.1 },
      { id: "b1", name: "Campanha B", objective: "Vendas", status: "Ativa", daily_budget: 150, cpa: 29, roas: 3.2 },
      { id: "c1", name: "Campanha C", objective: "Tráfego", status: "Pausada", daily_budget: 80, cpa: 0, roas: 0 }
    ],
    experiments: [
      { id: "e31", campaignId: "a1", hypothesis: "Nova promessa — frete grátis", status: "running" },
      { id: "e32", campaignId: "b1", hypothesis: "Lookalike 2% vs 5%", status: "planned" }
    ]
  };
  return NextResponse.json(data, { headers: { "Cache-Control": "no-store" }});
}

