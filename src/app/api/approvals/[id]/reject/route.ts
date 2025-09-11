import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseServerAction } from "@/lib/supabaseServer";

type Params = { id: string };

export async function POST(req: NextRequest, { params }: { params: Promise<Params> }) {
  const { id } = await params; // Next 15.5: params vem como Promise
  try {
    const supabase = createSupabaseServerAction();

    const { data: { user }, error: userErr } = await supabase.auth.getUser();
    if (userErr || !user?.id) {
      return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
    }

    const body = await req.json().catch(() => ({} as { comment?: string }));
    const comment = body?.comment ?? null;

    // upsert simples: marca rejeitado
    const { error } = await supabase
      .from("approvals")
      .upsert({
        campaign_id: id,
        status: "rejected",
        reviewed_by: user.id,
        comment,
      });

    if (error) {
      return NextResponse.json({ ok: false, error: error.message }, { status: 400 });
    }

    return NextResponse.json({ ok: true, id });
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "internal_error";
    return NextResponse.json({ ok: false, error: msg }, { status: 500 });
  }
}