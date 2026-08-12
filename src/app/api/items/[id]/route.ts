import { NextResponse } from "next/server";

import { query } from "@/lib/db";
import type { Item } from "@/lib/types";

export const dynamic = "force-dynamic";

// Next 15+ 부터 동적 라우트의 params 는 Promise 입니다.
type Context = { params: Promise<{ id: string }> };

/** 단건 조회 — GET /api/items/:id */
export async function GET(request: Request, { params }: Context) {
  const { id } = await params;
  try {
    const { rows } = await query<Item>("SELECT * FROM items WHERE id = $1", [id]);
    if (!rows.length) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(rows[0]);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

/** 삭제 — DELETE /api/items/:id */
export async function DELETE(request: Request, { params }: Context) {
  const { id } = await params;
  try {
    const { rowCount } = await query("DELETE FROM items WHERE id = $1", [id]);
    if (!rowCount) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return new NextResponse(null, { status: 204 });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
