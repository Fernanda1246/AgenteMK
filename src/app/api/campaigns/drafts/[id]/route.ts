import { NextResponse } from "next/server";
import { createSupabaseServerAction } from "@/lib/supabaseServer";

/** GET /api/campaigns/drafts/[id] */
export async function GET(_: Request, { params }: { params: { id: string } }) {
  const supabase = createSupabaseServerAction();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });

  const { data, error } = await supabase
    .from("campaign_drafts")
    .select("*")
    .eq("id", params.id)
    .eq("user_id", user.id)
    .single();

  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true, draft: data ?? null });
}

/** PUT /api/campaigns/drafts/[id] */
export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const body = await req.json().catch(() => ({}));
  const { title, payload } = body as { title?: string; payload?: any };

  const supabase = createSupabaseServerAction();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });

  const { data, error } = await supabase
    .from("campaign_drafts")
    .upsert(
      {
        id: params.id,
        user_id: user.id,
        title: title ?? null,
        payload: payload ?? {},
        updated_at: new Date().toISOString(),
      },
      { onConflict: "id" }
    )
    .select("*")
    .single();

  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true, draft: data });
}