"use client";
import Button from "@/components/ui/Button";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import Stepper from "@/components/Stepper";
import { loadDraft, saveDraft, clearDraft } from "@/lib/onboardingDraft";
import { useAutoSave } from "@/lib/useAutoSave";

const steps = [{ label:"Empresa" },{ label:"Metas" },{ label:"Integrações" },{ label:"Guardrails" }];

export default function IntegrationsStep(){
  const router = useRouter();
  const [ga4, setGa4] = useState(true);
  const [google_ads, setAds] = useState(true);
  const [saved, setSaved] = useState<null|"ok"|"err">(null);

  useEffect(()=>{
    const d = loadDraft<any>("integrations") || {};
    setGa4(d.ga4 ?? true);
    setAds(d.google_ads ?? true);

    (async ()=>{
      try{
        const res = await fetch("/api/onboarding/me", { cache:"no-store" });
        if(!res.ok) return;
        const ob = await res.json();
        const integ = ob?.integrations || {};
        setGa4(prev => typeof prev === "boolean" ? prev : !!integ.ga4);
        setAds(prev => typeof prev === "boolean" ? prev : !!integ.google_ads);
      }catch{}
    })();
  },[]);

  const data = useMemo(()=>({ ga4, google_ads }), [ga4, google_ads]);
  const auto = useAutoSave("integrations", data, 2000);

  async function onSubmit(e: React.FormEvent){
    e.preventDefault();
    const res = await fetch("/api/onboarding/integrations", {
      method:"POST", headers:{ "Content-Type":"application/json" }, body: JSON.stringify(data)
    });
    if(res.ok){ clearDraft("integrations"); router.push("/guardrails"); }
  }

  function onSaveDraft(){ const ok = saveDraft("integrations", data); setSaved(ok?"ok":"err"); setTimeout(()=>setSaved(null),1500); }

  return (
    <div style={{maxWidth:560,margin:"40px auto"}}>
      <Stepper steps={steps} current={2} />
      <h1>Integrações</h1>
      <form className="card" onSubmit={onSubmit}>
        <label style={{display:"flex",gap:8,alignItems:"center"}}>
          <input type="checkbox" checked={ga4} onChange={e=>setGa4(e.target.checked)} /> Conectar GA4 (leitura)
        </label>
        <div style={{height:8}} />
        <label style={{display:"flex",gap:8,alignItems:"center"}}>
          <input type="checkbox" checked={google_ads} onChange={e=>setAds(e.target.checked)} /> Conectar Google Ads (leitura)
        </label>
        <div style={{display:"flex",gap:8,marginTop:16,alignItems:"center"}}>
          <Button type="button" variant="secondary" onClick={()=>router.push("/goals")}>Voltar</Button>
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
