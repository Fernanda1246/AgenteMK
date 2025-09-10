"use client";
import Button from "@/components/ui/Button";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import Stepper from "@/components/Stepper";
import { loadDraft, saveDraft, clearDraft } from "@/lib/onboardingDraft";
import { useAutoSave } from "@/lib/useAutoSave";

const steps = [{ label:"Empresa" },{ label:"Metas" },{ label:"Integrações" },{ label:"Guardrails" }];

export default function GoalsStep(){
  const router = useRouter();
  const [target_cpa, setCPA] = useState("");
  const [target_roas, setROAS] = useState("");
  const [daily_budget, setDaily] = useState("");
  const [monthly_budget, setMonthly] = useState("");
  const [saved, setSaved] = useState<null|"ok"|"err">(null);

  useEffect(()=>{
    const d = loadDraft<any>("goals") || {};
    setCPA(d.target_cpa?.toString() ?? "");
    setROAS(d.target_roas?.toString() ?? "");
    setDaily(d.daily_budget?.toString() ?? "");
    setMonthly(d.monthly_budget?.toString() ?? "");

    (async ()=>{
      try{
        const res = await fetch("/api/onboarding/me", { cache:"no-store" });
        if(!res.ok) return;
        const ob = await res.json();
        const g = ob?.goals || {};
        setCPA(prev => prev ? prev : (g.target_cpa?.toString() ?? ""));
        setROAS(prev => prev ? prev : (g.target_roas?.toString() ?? ""));
        setDaily(prev => prev ? prev : (g.daily_budget?.toString() ?? ""));
        setMonthly(prev => prev ? prev : (g.monthly_budget?.toString() ?? ""));
      }catch{}
    })();
  },[]);

  const data = useMemo(()=>({ target_cpa, target_roas, daily_budget, monthly_budget }),
    [target_cpa, target_roas, daily_budget, monthly_budget]);
  const auto = useAutoSave("goals", data, 2000);

  async function onSubmit(e: React.FormEvent){
    e.preventDefault();
    const res = await fetch("/api/onboarding/goals", {
      method:"POST", headers:{ "Content-Type":"application/json" },
      body: JSON.stringify({
        target_cpa: Number(target_cpa||0),
        target_roas: Number(target_roas||0),
        daily_budget: Number(daily_budget||0),
        monthly_budget: Number(monthly_budget||0),
      })
    });
    if(res.ok){ clearDraft("goals"); router.push("/integrations"); }
  }

  function onSaveDraft(){ const ok = saveDraft("goals", data); setSaved(ok?"ok":"err"); setTimeout(()=>setSaved(null),1500); }

  return (
    <div style={{maxWidth:560,margin:"40px auto"}}>
      <Stepper steps={steps} current={1} />
      <h1>Metas</h1>
      <form className="card" onSubmit={onSubmit}>
        <label>CPA alvo (R$)</label>
        <input inputMode="decimal" value={target_cpa} onChange={e=>setCPA(e.target.value)} placeholder="25.00" required />
        <div style={{height:12}} />
        <label>ROAS alvo (x)</label>
        <input inputMode="decimal" value={target_roas} onChange={e=>setROAS(e.target.value)} placeholder="3.0" required />
        <div style={{height:12}} />
        <label>Budget diário (R$)</label>
        <input inputMode="decimal" value={daily_budget} onChange={e=>setDaily(e.target.value)} placeholder="200" required />
        <div style={{height:12}} />
        <label>Budget mensal (R$)</label>
        <input inputMode="decimal" value={monthly_budget} onChange={e=>setMonthly(e.target.value)} placeholder="6000" required />
        <div style={{display:"flex",gap:8,marginTop:16,alignItems:"center"}}>
          <Button type="button" variant="secondary" onClick={()=>router.push("/company")}>Voltar</Button>
          <Button type="button" variant="secondary" onClick={onSaveDraft}>Salvar rascunho</Button>
          <div style={{flex:1}} />
          <span style={{fontSize:12,color:"var(--ink-weak)"}}>
            {auto==="saving" ? "Salvando..." : auto==="saved" ? "Rascunho salvo" : ""}
          </span>
          <Button type="submit">Continuar</Button>
        </div>
        {saved && <div style={{marginTop:8,fontSize:12,color:saved==="ok"?"#16a34a":"#dc2626"}}>
          {saved==="ok" ? "Rascunho salvo." : "Não foi possível salvar o rascunho."}
        </div>}
      </form>
    </div>
  );
}
