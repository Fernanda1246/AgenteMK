export type PendingAction = { id: string; kind: "create_ad"|"adjust_budget"; text: string };

let pending: PendingAction[] = [
  { id: "act1", kind: "create_ad", text: "Criar anúncio — Campanha A (\"Frete grátis hoje\")" },
  { id: "act2", kind: "adjust_budget", text: "Ajustar orçamento +15% — Campanha B (vencedora 3d)" }
];

export function getPending(){ return pending; }
export function approve(id: string){
  pending = pending.filter(p => p.id !== id);
  return { ok: true, id };
}
export function reject(id: string){
  pending = pending.filter(p => p.id !== id);
  return { ok: true, id };
}
