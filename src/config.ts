/**
 * 중앙 설정 — 프론트(브라우저) 전용
 * ─────────────────────────────────────────────────────────────
 * 화면 코드는 이 파일을 import 하세요.
 *
 *   import { config, getPublicConfig } from "@/config"
 *
 * 이 템플릿은 풀스택입니다 — API 가 같은 주소의 /api 아래에 있으므로
 * apiUrl 은 그냥 '/api' 입니다. 별도의 API 도메인이 없습니다.
 *
 * ⚠ 브라우저에 노출되는 값은 반드시 NEXT_PUBLIC_ 접두사가 있어야 합니다.
 *   새 공개 env 가 필요하면 아래 config 객체에 한 줄 추가하세요.
 *
 * 값 주입 방법
 * ─────────────────────────────────────────────────────────────
 * - 로컬 개발  : .env.local (.env.local.example 참고)
 * - 배포 환경  : admin.codingfit.kr → 학생 → "환경변수" → 프론트 탭.
 *                저장하면 이 레포의 .env.production 이 갱신되고
 *                GitHub Actions 가 리빌드 후 자동 배포합니다.
 *   ⚠ 프론트 env 는 번들에 그대로 구워지므로 공개 값만 넣으세요.
 *      비밀키는 "환경변수 → 백엔드 탭"(런타임)을 쓰세요. src/lib/config.ts 참고.
 */
export const config = {
  apiUrl: process.env.NEXT_PUBLIC_API_URL || "/api",
  // 새 공개 env 는 여기 한 줄 추가 (예: kakaoKey: process.env.NEXT_PUBLIC_KAKAO_KEY)
};

export interface PublicConfig {
  naverMapsClientId: string;
  kakaoMapsAppKey: string;
}

/** 서버의 GET /api/config (선생님 공유 키 등) 조회 */
export async function getPublicConfig(): Promise<PublicConfig> {
  const res = await fetch(`${config.apiUrl}/config`);
  if (!res.ok) throw new Error(`/config 요청 실패: ${res.status}`);
  return res.json();
}
