"use client";
import Button from "@/components/ui/Button";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import Stepper from "@/components/Stepper";
import { loadDraft, saveDraft, clearDraft } from "@/lib/onboardingDraft";
import { useAutoSave } from "@/lib/useAutoSave";

const steps = [{ label:"Empresa" },{ label:"Metas" },{ label:"Integrações" },{ label:"Guardrails" }];

export default function CompanyStep(){
  const router = useRouter();
  const [name, setName] = useState("");
  const [niche, setNiche] = useState("");
  const [saved, setSaved] = useState<null|"ok"|"err">(null);

  useEffect(()=>{
    const d = loadDraft<{name?:string;niche?:string}>("company") || {};
    setName(d.name ?? "");
    setNiche(d.niche ?? "");

    (async ()=>{
      try{
        const res = await fetch("/api/onboarding/me", { cache:"no-store" });
        if(!res.ok) return;
        const ob = await res.json();
        if(ob?.company){
          setName(prev => prev?.trim() ? prev : (ob.company.name ?? ""));
          setNiche(prev => prev?.trim() ? prev : (ob.company.niche ?? ""));
        }
      }catch{}
    })();
  },[]);

  const data = useMemo(()=>({ name, niche }), [name, niche]);
  const auto = useAutoSave("company", data, 2000);

  async function onSubmit(e: React.FormEvent){
    e.preventDefault();
    const res = await fetch("/api/onboarding/company", {
      method:"POST", headers:{ "Content-Type":"application/json" }, body: JSON.stringify(data)
    });
    if(res.ok){ clearDraft("company"); router.push("/goals"); }
  }

  function onSaveDraft(){ const ok = saveDraft("company", data); setSaved(ok?"ok":"err"); setTimeout(()=>setSaved(null),1500); }

  return (
    <div style={{maxWidth:560,margin:"40px auto"}}>
      <Stepper steps={steps} current={0} />
      <h1>Dados da empresa</h1>
      <form className="card" onSubmit={onSubmit}>
        <label>Nome</label>
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Minha Empresa LTDA" required />
        <div style={{height:12}} />
        <label>Nicho</label>
        <input value={niche} onChange={e=>setNiche(e.target.value)} placeholder="Clínica, E-commerce, Cursos..." />
        <div style={{display:"flex",gap:8,marginTop:16,alignItems:"center"}}>
          <Button type="button" variant="secondary" onClick={()=>router.push("/dashboard")}>Voltar</Button>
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
