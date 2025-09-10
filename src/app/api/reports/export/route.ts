import { NextResponse } from "next/server";
import { createSupabaseServerAction } from "@/lib/supabaseServer";

/**
 * GET /api/reports/export
 * CSV com campanhas do usuário: id,title,status,created_at,updated_at
 */
export async function GET() {
  try {
    const supabase = await createSupabaseServerAction();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user?.id) {
      return new NextResponse("unauthorized\n", { status: 401 });
    }

    const { data, error } = await supabase
      .from("campaigns")
      .select("id,title,status,created_at,updated_at")
      .order("updated_at", { ascending: false });

    if (error) {
      return new NextResponse("error: " + error.message + "\n", { status: 500 });
    }

    const rows = data ?? [];
    const header = "id,title,status,created_at,updated_at";
    const esc = (v: any) => {
      if (v == null) return "";
      const s = String(v).replace(/"/g,'""');
      return /[",\n]/.test(s) ? `"${s}"` : s;
    };
    const csv = [header, ...rows.map(r => [
      esc(r.id), esc(r.title ?? ""), esc(r.status),
      esc(r.created_at), esc(r.updated_at)
    ].join(","))].join("\n");

    const res = new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Cache-Control": "no-store",
        "Content-Disposition": `attachment; filename="campaigns_export.csv"`,
      }
    });
    return res;
  } catch (e: any) {
    return new NextResponse("internal_error\n", { status: 500 });
  }
}