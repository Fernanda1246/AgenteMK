export type Company = { name: string; niche: string };
export type Goals = { target_cpa: number; target_roas: number; daily_budget: number; monthly_budget: number };
export type Integrations = { ga4: boolean; google_ads: boolean };
export type Guardrails = { daily_spend_cap: number; require_human_approval: boolean; brand_risky_flags: string[] };

type Onboarding = {
  company?: Company;
  goals?: Goals;
  integrations?: Integrations;
  guardrails?: Guardrails;
};

let onboarding: Onboarding = {};

export function setCompany(c: Company) { onboarding.company = c; }
export function setGoals(g: Goals) { onboarding.goals = g; }
export function setIntegrations(i: Integrations) { onboarding.integrations = i; }
export function setGuardrails(g: Guardrails) { onboarding.guardrails = g; }
export function getAll() { return onboarding; }
