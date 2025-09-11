"use client";
import { updateCampaignField } from './actions';

import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import styles from "./edit.module.css";
import { updateCampaignField } from "./actions";

type Campaign = {
  id: string;
  title: string | null;
  brief: string | null;
  audience: string | null;
  offer: string | null;
  channels: string[] | null;
  status: "draft" | "submitted" | "approved" | "rejected" | "archived";
};

/** Hook simples de debounce */
function useDebounce(callback: (...args: any[]) => void, delay: number) {
  const timeoutRef = useRef<number | undefined>(undefined);
  function debounced(...args: any[]) {
    window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => callback(...args), delay);
  }
  useEffect(() => () => window.clearTimeout(timeoutRef.current), []);
  return debounced;
}

export default function EditForm({ campaign }: { campaign: Campaign }) {
  const [saving, setSaving] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [isPending, startTransition] = useTransition();

  // estados locais controlados
  const [title, setTitle] = useState(campaign.title ?? "");
  const [brief, setBrief] = useState(campaign.brief ?? "");
  const [audience, setAudience] = useState(campaign.audience ?? "");
  const [offer, setOffer] = useState(campaign.offer ?? "");
  const [channels, setChannels] = useState((campaign.channels ?? []).join(", "));

  // submit programático
  const formRef = useRef<HTMLFormElement>(null!);
  const fieldRef = useRef<HTMLInputElement>(null!);
  const valueRef = useRef<HTMLInputElement>(null!);

  const doSubmit = (field: string, value: string) => {
    if (!formRef.current) return;
    fieldRef.current.value = field;
    valueRef.current.value = value;
    setSaving("saving");
    startTransition(async () => {
      try {
        const formData = new FormData(formRef.current);
        const res = await updateCampaignField(formData);
        setSaving(res.ok ? "saved" : "error");
      } catch {
        setSaving("error");
      } finally {
        // limpa status "salvo" depois de 1.2s
        setTimeout(() => setSaving("idle"), 1200);
      }
    });
  };

  // uma função debounced por campo
  const saveTitle = useDebounce((v: string) => doSubmit("title", v), 500);
  const saveBrief = useDebounce((v: string) => doSubmit("brief", v), 600);
  const saveAudience = useDebounce((v: string) => doSubmit("audience", v), 600);
  const saveOffer = useDebounce((v: string) => doSubmit("offer", v), 600);
  const saveChannels = useDebounce((v: string) => doSubmit("channels", v), 600);

  const statusText = saving === "saving" ? "Salvando…" : saving === "saved" ? "Salvo" : saving === "error" ? "Erro ao salvar" : "";

  return (
    <div className={styles.sheet}>
      <div className={styles.header}>
        <h1>Editar campanha</h1>
        <div className={styles.status} aria-live="polite">{isPending ? "Salvando…" : statusText}</div>
      </div>

      {/* form “técnico” só para transportar id/field/value */}
      <form ref={formRef} action={async (formData) => { "use server"; const _r = await updateCampaignField(formData); /* tratar erros se quiser */ }} className={styles.hidden}>
        <input type="hidden" name="id" defaultValue={campaign.id} />
        <input ref={fieldRef} type="hidden" name="field" />
        <input ref={valueRef} type="hidden" name="value" />
      </form>

      <div className={styles.grid}>
        <label className={styles.block}>
          <span className={styles.label}>Título</span>
          <input
            className={styles.input}
            value={title}
            onChange={(e) => { setTitle(e.target.value); saveTitle(e.target.value); }}
            placeholder="Ex.: Lançamento outubro / Black Friday"
          />
        </label>

        <label className={styles.block}>
          <span className={styles.label}>Brief</span>
          <textarea
            className={styles.textarea}
            rows={5}
            value={brief}
            onChange={(e) => { setBrief(e.target.value); saveBrief(e.target.value); }}
            placeholder="Contexto, objetivo, mensagens, timing…"
          />
        </label>

        <label className={styles.block}>
          <span className={styles.label}>Público</span>
          <textarea
            className={styles.textarea}
            rows={4}
            value={audience}
            onChange={(e) => { setAudience(e.target.value); saveAudience(e.target.value); }}
            placeholder="Segmentos, perfis, dores, objeções…"
          />
        </label>

        <label className={styles.block}>
          <span className={styles.label}>Oferta</span>
          <textarea
            className={styles.textarea}
            rows={4}
            value={offer}
            onChange={(e) => { setOffer(e.target.value); saveOffer(e.target.value); }}
            placeholder="Produto, preço, bônus, garantias…"
          />
        </label>

        <label className={styles.block}>
          <span className={styles.label}>Canais (separados por vírgula)</span>
          <input
            className={styles.input}
            value={channels}
            onChange={(e) => { setChannels(e.target.value); saveChannels(e.target.value); }}
            placeholder="Instagram, Email, WhatsApp, YouTube…"
          />
        </label>
      </div>
    </div>
  );
}
