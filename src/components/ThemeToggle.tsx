"use client";
import { useEffect, useState } from "react";

export default function ThemeToggle(){
  const [theme,setTheme]=useState<"light"|"dark">("light");

  useEffect(()=>{
    const saved=(localStorage.getItem("theme") as "light"|"dark")||"light";
    setTheme(saved);
    document.documentElement.setAttribute("data-theme",saved);
  },[]);

  const toggle=()=>{
    const next=theme==="light"?"dark":"light";
    setTheme(next);
    localStorage.setItem("theme",next);
    document.documentElement.setAttribute("data-theme",next);
  };

  return (
    <button onClick={toggle} aria-label="Alternar tema" style={{
      padding:"8px 12px",
      borderRadius:8,
      border:"1px solid var(--line)",
      background:"var(--surface-2)",
      color:"var(--ink)"
    }}>
      {theme==="light"?"🌙 Dark":"☀️ Light"}
    </button>
  );
}
