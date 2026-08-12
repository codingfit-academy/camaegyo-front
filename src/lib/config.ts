/**
 * 중앙 설정 — 서버 전용
 * ─────────────────────────────────────────────────────────────
 * Route Handler(src/app/api/**) 와 서버 컴포넌트에서만 import 하세요.
 *
 *   import { serverConfig } from "@/lib/config"
 *
 * ⚠ 이 파일의 값은 브라우저로 나가지 않습니다.
 *   브라우저에서 써야 하는 값은 src/config.ts (NEXT_PUBLIC_ 접두사) 를 쓰세요.
 *
 * env 주입 경로:
 *   - DB_*     : 서버 provision 과정에서 컨테이너에 자동 주입
 *                (로컬은 .env 를 직접 만들어 사용 — .env.example 참고)
 *   - public.* : 선생님 공유 키(config/maps.env) → 컨테이너 →
 *                GET /api/config 로 프론트에 노출 (공개해도 되는 값만!)
 *   - 그 외    : admin.codingfit.kr → 학생 → "환경변수" → 백엔드 탭.
 *                저장하면 env/api.env 에 기록되고 컨테이너가 재생성되어
 *                바로 반영됩니다(리빌드 불필요). 비밀키는 여기에 넣으세요.
 *
 * 새 환경변수가 필요하면 아래에 한 줄씩 추가하세요.
 */
export const serverConfig = {
  // ── DB (provision 자동 주입) ──────────────────────────────
  db: {
    host: process.env.DB_HOST || "postgres",
    port: parseInt(process.env.DB_PORT || "5432", 10),
    name: process.env.DB_NAME,
    user: process.env.DB_USER,
    pass: process.env.DB_PASS,
  },

  // ── 프론트에 내려줄 공개 값 (GET /api/config) ─────────────
  //    ⚠ 브라우저에 노출됩니다. 공개해도 되는 값만 넣으세요.
  public: {
    naverMapsClientId: process.env.NAVER_MAPS_CLIENT_ID || "",
    kakaoMapsAppKey: process.env.KAKAO_MAPS_APP_KEY || "",
    // 새 공개 키는 여기 한 줄 추가
  },

  // ── 서버에서만 쓰는 비공개 값 (절대 /api/config 로 내보내지 말 것) ──
  secret: {
    // 예: openaiApiKey: process.env.OPENAI_API_KEY || "",
  },
};
