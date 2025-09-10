"use client";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createSupabaseBrowser } from "@/lib/supabaseBrowser";
import Button from "@/components/ui/Button";

export default function LoginPage(){
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [err,setErr] = useState("");
  const [loading,setLoading] = useState(false);
  const router = useRouter();
  const q = useSearchParams();
  const supabase = createSupabaseBrowser();

  async function onSubmit(e: React.FormEvent){
    e.preventDefault();
    setErr(""); setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if(error){ setErr(error.message); return; }
    router.push(q.get("redirectedFrom") || "/dashboard");
  }

  return (
    <div style={{maxWidth:420, margin:"60px auto"}}>
      <h1>Entrar</h1>
      <form className="card" onSubmit={onSubmit}>
        <label>E-mail</label>
        <input type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <div style={{height:12}}/>
        <label>Senha</label>
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
        {err && <p style={{color:"#dc2626"}}>{err}</p>}
        <div style={{display:"flex", gap:8, marginTop:16}}>
          <Button type="submit" disabled={loading}>{loading ? "Entrando..." : "Entrar"}</Button>
          <a href="/signup" style={{alignSelf:"center"}}>Criar conta</a>
        </div>
      </form>
    </div>
  );
}
