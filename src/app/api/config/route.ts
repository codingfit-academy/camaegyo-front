import { NextResponse } from "next/server";

import { serverConfig } from "@/lib/config";

// 런타임 env 를 읽으므로 빌드 시점에 고정되면 안 된다.
export const dynamic = "force-dynamic";

/** 프론트용 공개 설정 — GET /api/config (지도 API 키 등) */
export async function GET() {
  return NextResponse.json(serverConfig.public);
}
