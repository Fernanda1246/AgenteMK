import { createSupabaseServerReadOnly } from "@/lib/supabaseServer";

export async function getMetrics(scope: "last30"|"all") {
  const supabase = await createSupabaseServerReadOnly();

  const since = new Date();
  since.setDate(since.getDate() - 30);
  const base = supabase.from("campaigns").select("*", { count: "exact", head: true });

  const createdQ = scope === "last30" ? base.gte("created_at", since.toISOString()) : base;
  const approvedQ = scope === "last30"
    ? supabase.from("campaigns").select("*", { count:"exact", head:true }).eq("status","approved").gte("updated_at", since.toISOString())
    : supabase.from("campaigns").select("*", { count:"exact", head:true }).eq("status","approved");

  const [created, approved] = await Promise.all([createdQ, approvedQ]);

  const totalCreated = created.count ?? 0;
  const totalApproved = approved.count ?? 0;
  const approvalRate = totalCreated > 0 ? Math.round((totalApproved/totalCreated)*100) : 0;

  return { totalCreated, totalApproved, approvalRate };
}

export async function getTopRecent(limit = 5) {
  const supabase = await createSupabaseServerReadOnly();
  const { data } = await supabase
    .from("campaigns")
    .select("id, title, status, created_at, updated_at")
    .order("updated_at", { ascending: false })
    .limit(limit);

  return data ?? [];
}