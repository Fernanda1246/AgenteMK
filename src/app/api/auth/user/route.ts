import { NextResponse } from "next/server";
import { createSupabaseServerAction } from "@/lib/supabaseServer";

export async function GET() {
  const supabase = createSupabaseServerAction();
  const { data: { session }, error } = await supabase.auth.getSession();
  if (error) return NextResponse.json({ ok:false, error:error.message }, { status:500 });
  return NextResponse.json({ ok:true, user: session?.user ?? null });
}



