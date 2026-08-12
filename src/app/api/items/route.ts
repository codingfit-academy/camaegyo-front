import { NextResponse } from "next/server";

import { ensureItemsTable, query } from "@/lib/db";
import type { Item } from "@/lib/types";

// DB 를 읽고 쓰므로 빌드 시점에 미리 실행되면 안 된다 (요청마다 실행).
export const dynamic = "force-dynamic";

/** 목록 조회 — GET /api/items */
export async function GET() {
  try {
    await ensureItemsTable();
    const { rows } = await query<Item>("SELECT * FROM items ORDER BY id");
    return NextResponse.json(rows);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

/** 생성 — POST /api/items  { title, content? } */
export async function POST(request: Request) {
  let body: { title?: string; content?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "JSON 본문이 필요합니다" }, { status: 400 });
  }

  if (!body.title) {
    return NextResponse.json({ error: "title은 필수입니다" }, { status: 400 });
  }

  try {
    await ensureItemsTable();
    const { rows } = await query<Item>(
      "INSERT INTO items (title, content) VALUES ($1, $2) RETURNING *",
      [body.title, body.content ?? null],
    );
    return NextResponse.json(rows[0], { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
