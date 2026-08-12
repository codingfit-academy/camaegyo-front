# Next.js + API (풀스택) 스타터

화면과 백엔드가 **한 레포, 한 컨테이너**에 들어 있는 템플릿입니다.
Next.js 의 Route Handler 가 API 역할을 하므로 별도의 백엔드 서버가 필요 없습니다.

```
https://<프로젝트>.codingfit.kr
  ├── /          →  화면          (src/app/page.tsx)
  └── /api/*     →  API + DB      (src/app/api/)
```

프론트에서는 그냥 `fetch('/api/items')` 처럼 부르면 됩니다. CORS 설정도 필요 없습니다.

## 폴더 구조

| 경로 | 설명 |
|---|---|
| `src/app/page.tsx` | 화면. 브라우저에서 돕니다. |
| `src/config.ts` | **프론트** 환경변수는 여기 한 곳에서 (`NEXT_PUBLIC_` 접두사 필수). |
| `src/app/api/` | API 라우트. `items/route.ts` → `/api/items` |
| `src/lib/config.ts` | **서버** 환경변수는 여기 한 곳에서. 브라우저로 안 나갑니다. |
| `src/lib/db.ts` | PostgreSQL 연결 풀 (`query()` 헬퍼). |
| `src/lib/types.ts` | 화면과 API 가 함께 쓰는 타입. |

## 로컬에서 실행하기

```bash
cp .env.example .env          # DB 접속 정보 (서버용)
npm install
npm run dev                   # http://localhost:3000
```

DB 까지 통째로 띄우고 싶다면:

```bash
docker compose -f docker-compose.dev.yml up
```

## API 라우트 추가하기

`src/app/api/` 아래에 폴더를 만들고 `route.ts` 를 넣으면 그게 곧 주소가 됩니다.

```
src/app/api/posts/route.ts        → /api/posts        (GET, POST ...)
src/app/api/posts/[id]/route.ts   → /api/posts/123
```

**DB 를 쓰는 라우트에는 반드시 `export const dynamic = "force-dynamic"` 을 넣으세요.**
안 넣으면 빌드할 때 미리 실행하려다 DB 가 없어서 배포가 실패합니다.

```ts
import { NextResponse } from "next/server";
import { query } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const { rows } = await query("SELECT * FROM posts ORDER BY id");
  return NextResponse.json(rows);
}
```

서버 컴포넌트에서 `query()` 를 직접 써도 됩니다 (그 경우 fetch 도 필요 없습니다).

## 환경변수 넣는 법

admin.codingfit.kr → 학생 → **환경변수** 에서 넣습니다. 탭이 두 개인데 **성격이 다릅니다.**

| 탭 | 어디서 읽나 | 반영 방식 | 넣어도 되는 값 |
|---|---|---|---|
| **프론트** | `src/config.ts` (`NEXT_PUBLIC_*`) | `.env.production` 커밋 → 리빌드 (2~5분) | 공개 값만 (번들에 그대로 노출됨) |
| **백엔드** | `src/lib/config.ts` | 컨테이너 재생성 (10~30초) | 비밀키 OK |

**API 키 같은 비밀값은 반드시 백엔드 탭에 넣으세요.** 프론트 탭에 넣으면 브라우저에서 그대로 보입니다.

## DB

프로젝트를 만들 때 PostgreSQL 데이터베이스가 자동으로 생성되고, 접속 정보(`DB_*`)가
컨테이너에 자동 주입됩니다. `src/lib/db.ts` 의 `query()` 로 바로 접근할 수 있습니다.

`src/app/api/items/` 에 CRUD 예시가 들어 있으니 참고해서 늘려 나가세요.

## 배포

`main` 에 push → GitHub Actions 가 이미지를 빌드 → 선생님 승인 후 자동 배포됩니다.
Actions 탭에서 진행 상황을 볼 수 있습니다.
