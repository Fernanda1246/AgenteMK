"use client";
import { useEffect, useRef, useState } from "react";
import { saveDraft, StepKey } from "./onboardingDraft";

function stable(obj: any){ try{ return JSON.stringify(obj); } catch { return "" } }

export function useAutoSave(step: StepKey, data: any, delay = 2000){
  const [status, setStatus] = useState<"idle"|"saving"|"saved">("idle");
  const prev = useRef<string>("");

  useEffect(()=>{
    const tick = () => {
      const now = stable(data);
      if (now && now !== prev.current){
        setStatus("saving");
        const ok = saveDraft(step, data);
        prev.current = now;
        setStatus(ok ? "saved" : "idle");
      }
    };
    const id = setInterval(tick, delay);
    return () => clearInterval(id);
  }, [step, data, delay]);

  return status; // "idle" | "saving" | "saved"
}
