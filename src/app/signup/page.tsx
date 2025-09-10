"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowser } from "@/lib/supabaseBrowser";
import Button from "@/components/ui/Button";

export default function SignupPage(){
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [err,setErr] = useState("");
  const [ok,setOk] = useState("");
  const supabase = createSupabaseBrowser();
  const router = useRouter();

  async function onSubmit(e: React.FormEvent){
    e.preventDefault();
    setErr(""); setOk("");
    const { error } = await supabase.auth.signUp({ email, password });
    if(error){ setErr(error.message); return; }
    setOk("Conta criada. Faça login.");
    setTimeout(()=>router.push("/login"), 1000);
  }

  return (
    <div style={{maxWidth:420, margin:"60px auto"}}>
      <h1>Criar conta</h1>
      <form className="card" onSubmit={onSubmit}>
        <label>E-mail</label>
        <input type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <div style={{height:12}}/>
        <label>Senha</label>
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
        {err && <p style={{color:"#dc2626"}}>{err}</p>}
        {ok && <p style={{color:"#16a34a"}}>{ok}</p>}
        <div style={{display:"flex", gap:8, marginTop:16}}>
          <Button type="submit">Criar conta</Button>
          <a href="/login" style={{alignSelf:"center"}}>Já tenho conta</a>
        </div>
      </form>
    </div>
  );
}
