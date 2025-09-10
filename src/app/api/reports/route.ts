import { NextResponse } from "next/server";

export async function GET() {
  // Mock do relatório diário
  const today = new Date().toISOString().slice(0,10);
  const data = {
    date: today,
    summary: "Campanha A segue vencedora. Realocado +15% de budget. Variação F pausada por CPA alto.",
    kpis: { spend: 520.00, cpa: 24.9, roas: 3.8, leads: 20 },
    top: [
      { name: "Var A — Headline 1", cpa: 18.7, roas: 4.3, leads: 9 },
      { name: "Var B — Headline 2", cpa: 22.1, roas: 3.9, leads: 7 },
      { name: "Var C — LLA 2%",    cpa: 23.5, roas: 3.6, leads: 4 }
    ],
    bottom: [
      { name: "Var D — Interesses", cpa: 38.2, roas: 1.2, leads: 0 },
      { name: "Var E — Broad",      cpa: 31.0, roas: 1.6, leads: 0 },
      { name: "Var F — RMK 30d",    cpa: 29.8, roas: 1.9, leads: 0 }
    ],
    decisions: [
      { time: "09:15", action: "+15% budget na Campanha A" },
      { time: "11:40", action: "Pausada Var F (CPA > p75)" },
      { time: "14:05", action: "Criadas 2 headlines p/ Campanha B" }
    ]
  };
  return NextResponse.json(data, { headers: { "Cache-Control": "no-store" }});
}

