import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { fetchUser } from "@/lib/fetchUser";
import { createSupabaseServerAction } from "@/lib/supabaseServer";

export const metadata = { title: "Agente IA" };
export const dynamic = "force-dynamic";      // ✅ sem cache em rotas protegidas
export const revalidate = 0;

export default async function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const user = await fetchUser();            // ✅ garante sessão aqui

  async function signOutAction() {
    "use server";
    const supa = await createSupabaseServerAction();
    await supa.auth.signOut();
    redirect("/login");
  }

  return (
    <>
      <nav style={{display:"flex",gap:16,alignItems:"center",padding:"12px 20px",borderBottom:"1px solid #E2E8F0"}}>
        <strong>Agente IA</strong>
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/campaigns">Campanhas</Link>
        <Link href="/approvals">Aprovações</Link>
        <Link href="/reports">Relatórios</Link>
        <Link href="/configuracoes">Configurações</Link>
        <div style={{marginLeft:"auto",fontSize:12,opacity:.7}}>{user.email}</div>
        <form action={signOutAction} style={{marginLeft:8}}>
          <button type="submit">Sair</button>
        </form>
      </nav>
      <main style={{padding:"24px"}}>{children}</main>
    </>
  );
}