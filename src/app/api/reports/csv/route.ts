import { NextResponse } from "next/server";

export async function GET() {
  // Mesmo mock do JSON, mas em CSV
  const rows = [
    ["section","name","spend","cpa","roas","leads","time","action"],
    ["kpi","-",520.00,24.9,3.8,20,"",""],
    ["top","Var A — Headline 1","",18.7,4.3,9,"",""],
    ["top","Var B — Headline 2","",22.1,3.9,7,"",""],
    ["top","Var C — LLA 2%","",23.5,3.6,4,"",""],
    ["bottom","Var D — Interesses","",38.2,1.2,0,"",""],
    ["bottom","Var E — Broad","",31.0,1.6,0,"",""],
    ["bottom","Var F — RMK 30d","",29.8,1.9,0,"",""],
    ["decision","-","-","-","-","-","09:15","+15% budget Campanha A"],
    ["decision","-","-","-","-","-","11:40","Pausada Var F (CPA > p75)"],
    ["decision","-","-","-","-","-","14:05","2 novas headlines p/ B"]
  ];
  const csv = rows.map(r => r.map(x => {
    const s = String(x ?? "");
    return /[",\n;]/.test(s) ? `"${s.replace(/"/g,'""')}"` : s;
  }).join("," )).join("\n");

  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": "attachment; filename=relatorio-diario.csv",
      "Cache-Control": "no-store"
    }
  });
}

