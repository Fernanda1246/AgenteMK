export type StepKey = "company" | "goals" | "integrations" | "guardrails";

const MAP: Record<StepKey, string> = {
  company: "ob:company",
  goals: "ob:goals",
  integrations: "ob:integrations",
  guardrails: "ob:guardrails",
};

export function loadDraft<T=any>(step: StepKey): T | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(MAP[step]);
    return raw ? JSON.parse(raw) as T : null;
  } catch { return null; }
}

export function saveDraft(step: StepKey, data: any): boolean {
  if (typeof window === "undefined") return false;
  try {
    localStorage.setItem(MAP[step], JSON.stringify(data));
    return true;
  } catch { return false; }
}

export function clearDraft(step: StepKey) {
  if (typeof window === "undefined") return;
  try { localStorage.removeItem(MAP[step]); } catch {}
}
