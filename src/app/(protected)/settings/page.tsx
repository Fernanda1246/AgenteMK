import { fetchUser } from "@/lib/fetchUser";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function SettingsPage() {
  const user = await fetchUser(); // ✅ já garante sessão

  return (
    <div style={{padding:16}}>
      <h1>Configurações</h1>
      <p><strong>Usuária:</strong> {user.email}</p>
      {/* Aqui entram os demais blocos de configurações */}
    </div>
  );
}