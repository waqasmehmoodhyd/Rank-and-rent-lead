import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    { ok: false, error: "Call endpoint disabled — DryBoise operates on query-only lead matching." },
    { status: 410 }
  );
}
