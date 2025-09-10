import { NextResponse } from "next/server";
import { createSupabaseServer } from "@/lib/supabaseServer";

export async function POST(req: Request){
  const supabase = createSupabaseServerAction();
  const { data: { user } } = await supabase.auth.getUser();
  if(!user) return NextResponse.json({error:"unauthorized"},{status:401});

  const b = await req.json();
  const flags = String(b?.brand_risky_flags||"")
    .split(",").map((s:string)=>s.trim()).filter(Boolean);

  const guardrails = {
    daily_spend_cap: Number(b?.daily_spend_cap||0),
    require_human_approval: !!b?.require_human_approval,
    brand_risky_flags: flags,
  };

  const { error } = await supabase
    .from("onboarding")
    .upsert({ user_id: user.id, guardrails, completed: true }, { onConflict: "user_id" });
  if(error) return NextResponse.json({error:error.message},{status:400});

  return NextResponse.json({ ok:true });
}

