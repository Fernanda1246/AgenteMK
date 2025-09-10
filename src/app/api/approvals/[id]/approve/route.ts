import { NextResponse } from "next/server";
import { approve } from "../../store";

export async function POST(_: Request, { params }: { params: { id: string }}) {
  const res = approve(params.id);
  return NextResponse.json(res, { headers: { "Cache-Control": "no-store" }});
}
