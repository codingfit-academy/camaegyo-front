export interface Notice {
  id: number;
  date: string; // YYYY-MM-DD
  category: string;
  title: string;
}

export const notices: Notice[] = [
  { id: 12, date: "2026-08-10", category: "공지", title: "2026년 예비신자 교리반 모집 안내" },
  { id: 11, date: "2026-08-07", category: "전례부", title: "복사단 여름 캠프 참가 신청 안내 (8/11~8/12)" },
  { id: 10, date: "2026-08-03", category: "주일학교", title: "주일학교 가을 소풍 일정 공지" },
  { id: 9, date: "2026-07-28", category: "전례부", title: "성가대 신입 단원 모집 (파트 무관)" },
  { id: 8, date: "2026-07-20", category: "공지", title: "여름 성지순례 참가자 명단 확인 요청" },
  { id: 7, date: "2026-07-15", category: "청년", title: "청년 미사 찬양단 정기 오디션 안내" },
  { id: 6, date: "2026-07-08", category: "공지", title: "성당 주차장 이용 안내 변경" },
  { id: 5, date: "2026-06-29", category: "전례부", title: "복사단 신입 교육 수료식 안내" },
  { id: 4, date: "2026-06-20", category: "주일학교", title: "여름 신앙학교 참가 신청 마감 임박" },
  { id: 3, date: "2026-06-12", category: "공지", title: "본당 사목협의회 정기 회의 결과 안내" },
  { id: 2, date: "2026-06-01", category: "청년", title: "청년 공동체의 밤 후기 및 사진 안내" },
  { id: 1, date: "2026-05-20", category: "공지", title: "2026년 상반기 성당 대청소의 날 안내" },
];

export const latestNotices = notices.slice(0, 5);
