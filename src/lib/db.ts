/**
 * PostgreSQL 연결 풀
 * ─────────────────────────────────────────────────────────────
 * Route Handler(src/app/api/**) 에서만 import 하세요. 브라우저 코드에서 쓰면 안 됩니다.
 *
 *   import { query } from "@/lib/db"
 *   const { rows } = await query("SELECT * FROM items WHERE id = $1", [id])
 *
 * 환경변수는 서버의 provision 과정에서 자동 주입됩니다.
 * 로컬 개발 시에는 프로젝트 루트에 .env 를 만들어 사용하세요 (.env.example).
 */
import { Pool, type QueryResultRow } from "pg";

import { serverConfig } from "./config";

// dev 모드는 파일이 바뀔 때마다 모듈을 다시 읽으므로,
// 그때마다 새 Pool 이 생기지 않도록 globalThis 에 캐싱한다.
const globalForPg = globalThis as unknown as { pgPool?: Pool };

export const pool =
  globalForPg.pgPool ??
  new Pool({
    host: serverConfig.db.host,
    port: serverConfig.db.port,
    database: serverConfig.db.name,
    user: serverConfig.db.user,
    password: serverConfig.db.pass,
  });

if (process.env.NODE_ENV !== "production") globalForPg.pgPool = pool;

pool.on("error", (err) => {
  console.error("DB 연결 오류:", err.message);
});

/** 쿼리 실행 헬퍼 */
export function query<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params?: unknown[],
) {
  return pool.query<T>(text, params);
}

/** items 테이블이 없으면 만든다 (예시용 — 실제 프로젝트는 마이그레이션을 쓰세요) */
export async function ensureItemsTable() {
  await query(`
    CREATE TABLE IF NOT EXISTS items (
      id         SERIAL PRIMARY KEY,
      title      VARCHAR(100) NOT NULL,
      content    TEXT,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `);
}
