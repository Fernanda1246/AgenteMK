import { NextResponse } from "next/server";
import { createSupabaseServer } from "@/lib/supabaseServer";

export async function POST(req: Request){
  const supabase = createSupabaseServerAction();
  const { data: { user } } = await supabase.auth.getUser();
  if(!user) return NextResponse.json({error:"unauthorized"},{status:401});

  const b = await req.json();
  const integrations = { ga4: !!b?.ga4, google_ads: !!b?.google_ads };

  const { error } = await supabase
    .from("onboarding")
    .upsert({ user_id: user.id, integrations }, { onConflict: "user_id" });
  if(error) return NextResponse.json({error:error.message},{status:400});

  return NextResponse.json({ ok:true });
}

