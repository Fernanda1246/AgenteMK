"use client";
import Button from "@/components/ui/Button";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import Stepper from "@/components/Stepper";
import { loadDraft, saveDraft, clearDraft } from "@/lib/onboardingDraft";
import { useAutoSave } from "@/lib/useAutoSave";

const steps = [{ label:"Empresa" },{ label:"Metas" },{ label:"Integrações" },{ label:"Guardrails" }];

export default function GuardrailsStep(){
  const router = useRouter();
  const [daily_spend_cap, setCap] = useState("");
  const [require_human_approval, setRequire] = useState(true);
  const [brand_risky_flags, setFlags] = useState("proibido, sensível");
  const [saved, setSaved] = useState<null|"ok"|"err">(null);

  useEffect(()=>{
    const d = loadDraft<any>("guardrails") || {};
    setCap(d.daily_spend_cap?.toString() ?? "");
    setRequire(d.require_human_approval ?? true);
    setFlags(typeof d.brand_risky_flags === "string" ? d.brand_risky_flags : (Array.isArray(d.brand_risky_flags) ? d.brand_risky_flags.join(", ") : "proibido, sensível"));

    (async ()=>{
      try{
        const res = await fetch("/api/onboarding/me", { cache:"no-store" });
        if(!res.ok) return;
        const ob = await res.json();
        const g = ob?.guardrails || {};
        setCap(prev => prev ? prev : (g.daily_spend_cap?.toString() ?? ""));
        setRequire(prev => typeof prev === "boolean" ? prev : !!g.require_human_approval);
        setFlags(prev => prev?.trim() ? prev : (
          Array.isArray(g.brand_risky_flags) ? g.brand_risky_flags.join(", ") : (g.brand_risky_flags ?? "proibido, sensível")
        ));
      }catch{}
    })();
  },[]);

  const data = useMemo(()=>({ daily_spend_cap, require_human_approval, brand_risky_flags }),
    [daily_spend_cap, require_human_approval, brand_risky_flags]);
  const auto = useAutoSave("guardrails", data, 2000);

  async function onSubmit(e: React.FormEvent){
    e.preventDefault();
    const res = await fetch("/api/onboarding/guardrails", {
      method:"POST", headers:{ "Content-Type":"application/json" }, body: JSON.stringify({
        daily_spend_cap: Number(daily_spend_cap || 0),
        require_human_approval, brand_risky_flags
      })
    });
    if(res.ok){ clearDraft("guardrails"); router.push("/dashboard"); }
  }

  function onSaveDraft(){ const ok = saveDraft("guardrails", data); setSaved(ok?"ok":"err"); setTimeout(()=>setSaved(null),1500); }

  return (
    <div style={{maxWidth:560,margin:"40px auto"}}>
      <Stepper steps={steps} current={3} />
      <h1>Guardrails</h1>
      <form className="card" onSubmit={onSubmit}>
        <label>Gasto diário máx. (R$)</label>
        <input inputMode="decimal" value={daily_spend_cap} onChange={e=>setCap(e.target.value)} placeholder="300" />
        <div style={{height:8}} />
        <label style={{display:"flex",gap:8,alignItems:"center"}}>
          <input type="checkbox" checked={require_human_approval} onChange={e=>setRequire(e.target.checked)} />
          Exigir aprovação humana para mudanças críticas
        </label>
        <div style={{height:8}} />
        <label>Termos proibidos/compliance (separe por vírgula)</label>
        <textarea rows={3} value={brand_risky_flags} onChange={e=>setFlags(e.target.value)} />
        <div style={{display:"flex",gap:8,marginTop:16,alignItems:"center"}}>
          <Button type="button" variant="secondary" onClick={()=>router.push("/integrations")}>Voltar</Button>
          <Button type="button" variant="secondary" onClick={onSaveDraft}>Salvar rascunho</Button>
          <div style={{flex:1}} />
          <span style={{fontSize:12,color:"var(--ink-weak)"}}>
            {auto==="saving" ? "Salvando..." : auto==="saved" ? "Rascunho salvo" : ""}
          </span>
          <Button type="submit">Concluir e ir ao Dashboard</Button>
        </div>
        {saved && <div style={{marginTop:8,fontSize:12,color:saved==="ok"?"#16a34a":"#dc2626"}}>
          {saved==="ok" ? "Rascunho salvo." : "Não foi possível salvar o rascunho."}
        </div>}
      </form>
    </div>
  );
}
