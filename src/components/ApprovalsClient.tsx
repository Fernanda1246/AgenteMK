"use client";
import Button from "@/components/ui/Button";
import Toast from "@/components/Toast";
import { useEffect, useState, useTransition } from "react";

type Pending = { id: string; kind: "create_ad"|"adjust_budget"; text: string };

export default function ApprovalsClient(){
  const [list, setList] = useState<Pending[]>([]);
  const [isPending, startTransition] = useTransition();
  const [toast, setToast] = useState<{text:string; type:"success"|"error"}|null>(null);

  async function load(){
    const res = await fetch("/api/approvals", { cache: "no-store" });
    const data = await res.json();
    setList(data.pending);
  }

  useEffect(() => { load(); }, []);

  async function action(id: string, kind: "approve"|"reject"){
    try{
      const res = await fetch(`/api/approvals/${id}/${kind}`, { method: "POST" });
      if(!res.ok) throw new Error("Falha na ação");
      startTransition(load);
      setToast({ text: kind==="approve" ? "Ação aprovada!" : "Ação rejeitada.", type: "success" });
    }catch(e){
      setToast({ text: "Não foi possível executar. Tente novamente.", type: "error" });
    }
  }

  if (list.length === 0) {
    return <p style={{ color:"var(--ink-weak)" }}>Sem ações pendentes 🎉</p>;
  }

  return (
    <>
      <div className="grid">
        {list.map(p => (
          <div key={p.id} className="card">
            <strong>{p.kind === "create_ad" ? "Criar anúncio" : "Ajustar orçamento"}</strong>
            <p>{p.text}</p>
            <div style={{ display:"flex", gap:8 }}>
              <Button disabled={isPending} onClick={() => action(p.id, "approve")}>Aprovar</Button>
              <Button disabled={isPending} variant="secondary" onClick={() => action(p.id, "reject")}>Rejeitar</Button>
            </div>
          </div>
        ))}
      </div>

      {/* Container fixo para os toasts */}
      <div style={{ position:"fixed", right:16, bottom:16, display:"grid", gap:10, zIndex:60 }}>
        {toast && <Toast text={toast.text} type={toast.type} onClose={() => setToast(null)} />}
      </div>
    </>
  );
}
