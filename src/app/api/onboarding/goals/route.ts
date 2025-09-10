import { NextResponse } from "next/server";
import { createSupabaseServer } from "@/lib/supabaseServer";

export async function POST(req: Request){
  const supabase = createSupabaseServerAction();
  const { data: { user } } = await supabase.auth.getUser();
  if(!user) return NextResponse.json({error:"unauthorized"},{status:401});

  const b = await req.json();
  const goals = {
    target_cpa: Number(b?.target_cpa||0),
    target_roas: Number(b?.target_roas||0),
    daily_budget: Number(b?.daily_budget||0),
    monthly_budget: Number(b?.monthly_budget||0),
  };

  const { error } = await supabase
    .from("onboarding")
    .upsert({ user_id: user.id, goals }, { onConflict: "user_id" });
  if(error) return NextResponse.json({error:error.message},{status:400});

  return NextResponse.json({ ok:true });
}

