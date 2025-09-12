"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import styles from "./onboarding.module.css";
import { updateOnboardingField } from "./actions";

type Props = {
  field: "company" | "goals" | "integrations" | "guardrails";
  kind: "text" | "textarea" | "json";
  label: string;
  placeholder?: string;
  initialValue: any;
  tip?: string;
};

function useDebounce<T extends (...args:any[])=>void>(fn:T, delay:number){
  const t = useRef<number | undefined>(undefined);
  return (...args:Parameters<T>)=>{
    window.clearTimeout(t.current);
    t.current = window.setTimeout(()=>fn(...args), delay);
  };
}

export default function StepForm({ field, kind, label, placeholder, initialValue, tip }: Props) {
  const [val, setVal] = useState(
    kind === "json" ? JSON.stringify(initialValue ?? {}, null, 2) : (initialValue ?? "")
  );
  const [status, setStatus] = useState<"idle"|"saving"|"saved"|"error">("idle");
  const [isPending, start] = useTransition();

  const save = (value: string) => {
    setStatus("saving");
    start(async ()=>{
      try{
        let parsed:any = value;
        if (kind === "json") {
          try { parsed = value ? JSON.parse(value) : {}; } catch { throw new Error("JSON invÃ¡lido"); }
        }
        const res = await updateOnboardingField(field, kind==="text"||kind==="textarea" ? value : parsed);
        setStatus(res.ok ? "saved" : "error");
        setTimeout(()=>setStatus("idle"), 1200);
      }catch(e){ setStatus("error"); setTimeout(()=>setStatus("idle"), 1500); }
    });
  };

  const debounced = useDebounce(save, kind==="text" ? 800 : 1000);

  const common = {
    className: kind==="textarea" ? styles.textarea : styles.input,
    placeholder,
    onBlur:(e:any)=> save(e.currentTarget.value),
    "aria-label": label
  } as any;

  return (
    <div className={styles.form}>
      <label className={styles.label}>{label}</label>

      {kind === "textarea" ? (
        <textarea
          {...common}
          rows={6}
          value={val}
          onChange={(e)=>{ setVal(e.target.value); debounced(e.target.value); }}
        />
      ) : kind === "json" ? (
        <textarea
          {...common}
          rows={8}
          value={val}
          onChange={(e)=>{ setVal(e.target.value); debounced(e.target.value); }}
        />
      ) : (
        <input
          {...common}
          value={val}
          onChange={(e)=>{ setVal(e.target.value); debounced(e.target.value); }}
        />
      )}

      <div className={styles.status} aria-live="polite">
        {isPending || status==="saving" ? "Salvandoâ€¦" : status==="saved" ? "Salvo" : status==="error" ? "Erro ao salvar" : ""}
      </div>
      {tip && <div className={styles.tip}>{tip}</div>}
    </div>
  );
}
