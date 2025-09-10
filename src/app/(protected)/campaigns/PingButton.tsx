"use client";
import { useTransition } from "react";
import { pingAuth } from "./pingAuth";

export default function PingButton() {
  const [p, start] = useTransition();
  return (
    <button
      type="button"
      onClick={() => start(async () => {
        const r = await pingAuth();
        alert(JSON.stringify(r, null, 2));
      })}
      disabled={p}
      style={{padding:"8px 12px", border:"1px solid #0F766E", borderRadius:8}}
    >
      {p ? "Verificando…" : "Testar sessão"}
    </button>
  );
}