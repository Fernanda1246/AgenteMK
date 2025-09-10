import { NextResponse } from "next/server";
import { getPending } from "./store";

export async function GET() {
  return NextResponse.json({ pending: getPending() }, { headers: { "Cache-Control": "no-store" }});
}

