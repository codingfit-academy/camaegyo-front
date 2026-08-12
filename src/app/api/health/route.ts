import { NextResponse } from "next/server";

import { query } from "@/lib/db";

// DB 를 읽으므로 빌드 시점에 미리 실행되면 안 된다 (요청마다 실행).
export const dynamic = "force-dynamic";

/** 헬스체크 — GET /api/health */
export async function GET() {
  try {
    await query("SELECT 1");
    return NextResponse.json({ status: "ok", db: "connected" });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ status: "error", message }, { status: 503 });
  }
}
