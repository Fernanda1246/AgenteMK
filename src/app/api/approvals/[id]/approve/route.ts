import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerAction } from "@/lib/supabaseServer";

export async function POST(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = createSupabaseServerAction();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user?.id) return NextResponse.json({ ok:false, error:"unauthorized" }, { status:401 });

  const { error } = await supabase
    .from("approvals")
    .update({ status:"approved", updated_at: new Date().toISOString() })
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) return NextResponse.json({ ok:false, error:error.message }, { status:400 });
  return NextResponse.json({ ok:true, id });
}