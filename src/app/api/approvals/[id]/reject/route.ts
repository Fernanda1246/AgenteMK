import { NextResponse } from "next/server";
import { reject } from "../../store";

export async function POST(_: Request, { params }: { params: { id: string }}) {
  const res = reject(params.id);
  return NextResponse.json(res, { headers: { "Cache-Control": "no-store" }});
}
