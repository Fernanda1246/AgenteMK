import { NextResponse } from "next/server";
import { createSupabaseServer } from "@/lib/supabaseServer";

export async function GET(){
  const supabase = createSupabaseServerAction();
  const { data: { user } } = await supabase.auth.getUser();
  if(!user) return NextResponse.json({ error:"unauthorized" }, { status:401 });

  const { data, error } = await supabase
    .from("onboarding")
    .select("*")
    .eq("user_id", user.id)
    .single();

  if(error && error.code !== "PGRST116") { // not found error code varies; ignore "no rows"
    return NextResponse.json({ error: error.message }, { status:400 });
  }
  return NextResponse.json(data ?? {});
}

