"use client";
import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { submitForApproval } from "@/app/(protected)/approvals/actions";

export default function SubmitForApprovalClient({ id }: { id: string }) {
  const [pending, start] = useTransition();
  const router = useRouter();

  const onSubmit = () => start(async () => {
    try {
      await submitForApproval(id);
      router.refresh(); // reflete status atualizado
    } catch (e) {
      alert("Falha ao enviar para aprovação.");
    }
  });

  return (
    <button
      onClick={onSubmit}
      disabled={pending}
      style={{
        background:"#0f172a", color:"#fff", border:"none",
        borderRadius:10, padding:"10px 14px", cursor:"pointer"
      }}
    >
      {pending ? "Enviando…" : "Enviar p/ aprovação"}
    </button>
  );
}