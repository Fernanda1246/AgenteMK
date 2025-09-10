import { NextResponse } from "next/server";
import { createSupabaseServerAction } from "@/lib/supabaseServer";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const supabase = await createSupabaseServerAction();
    const { data: { user } } = await supabase.auth.getUser();
    return NextResponse.json({
      ok: true,
      auth: !!user?.id,
      ts: new Date().toISOString(),
    }, { headers: { "Cache-Control": "no-store" }});
  } catch (e:any) {
    return NextResponse.json({ ok: false, error: e?.message || "internal_error" }, { status: 500 });
  }
}