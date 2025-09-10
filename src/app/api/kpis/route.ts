import { NextResponse } from "next/server";

export async function GET() {
  // KPIs de exemplo (últimos 7 dias)
  const data = {
    period: "last_7d",
    kpis: {
      spend_today: 520.00,
      cpa: 24.9,
      roas: 3.8,
      leads: 20
    },
    top: [
      { name: "Var A — Headline 1", cpa: 18.7, roas: 4.3 },
      { name: "Var B — Headline 2", cpa: 22.1, roas: 3.9 },
      { name: "Var C — Público lookalike 2%", cpa: 23.5, roas: 3.6 }
    ],
    bottom: [
      { name: "Var D — Interesses genéricos", cpa: 38.2, roas: 1.2 },
      { name: "Var E — Broad", cpa: 31.0, roas: 1.6 },
      { name: "Var F — Remarketing 30d", cpa: 29.8, roas: 1.9 }
    ],
    decisions: [
      { ts: "09:15", text: "+15% budget na Campanha A (vencedora 3d)" },
      { ts: "11:40", text: "Pausada Var F (CPA > p75)" },
      { ts: "14:05", text: "Criadas 2 novas headlines p/ Campanha B" }
    ],
    alerts: []
  };
  return NextResponse.json(data, { headers: { "Cache-Control": "no-store" }});
}

