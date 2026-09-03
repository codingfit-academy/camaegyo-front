export type GroupSlug = "choir" | "praise" | "servers";

export interface ScheduleEvent {
  date: string; // YYYY-MM-DD
  title: string;
}

export interface Member {
  name: string;
  role: string;
  photoSeed: string;
}

export interface GroupData {
  slug: GroupSlug;
  name: string;
  nameEn: string;
  doorLabel: string;
  tagline: string;
  summary: string;
  heroImages: { seed: string; caption: string }[];
  intro: {
    lead: string;
    paragraphs: string[];
    points: { title: string; desc: string }[];
  };
  bibleVerses: { text: string; reference: string; photoSeed: string }[];
  schedule: ScheduleEvent[];
  gallerySeeds: string[];
  members: Member[];
}

export const groups: Record<GroupSlug, GroupData> = {
  choir: {
    slug: "choir",
    name: "성가대",
    nameEn: "CHOIR",
    doorLabel: "성가대 입구",
    tagline: "찬미의 목소리로 미사를 채우는 이들",
    summary:
      "매 주일 대미사와 대축일 전례를 노래로 봉헌하며, 회중과 함께 하느님을 찬미하는 성가대입니다.",
    heroImages: [
      { seed: "camaegyo-choir-1", caption: "주일 대미사 성가 봉헌" },
      { seed: "camaegyo-choir-2", caption: "성탄 축하 음악회" },
      { seed: "camaegyo-choir-3", caption: "매주 목요일 정기 연습" },
    ],
    intro: {
      lead: "노래로 바치는 기도, 매교동 성당 성가대",
      paragraphs: [
        "성가대는 미사 중 성가와 응답송을 통해 전례를 더욱 풍성하게 하고, 신자들이 마음을 모아 하느님을 찬미할 수 있도록 돕는 전례 봉사 단체입니다.",
        "소프라노, 알토, 테너, 베이스 4부 화음으로 구성되며, 매주 목요일 저녁 정기 연습과 대축일을 위한 특별 연습을 통해 실력을 다지고 있습니다.",
      ],
      points: [
        { title: "정기 활동", desc: "매주 일요일 10시 대미사 성가 봉헌" },
        { title: "연습 일정", desc: "매주 목요일 오후 8시, 성당 2층 연습실" },
        { title: "모집 대상", desc: "화음에 관심 있는 본당 신자 누구나 환영" },
      ],
    },
    bibleVerses: [
      {
        text: "새 노래로 주님을 찬양하여라, 그지없이 아름답게 찬양하여라.",
        reference: "시편 33장 3절",
        photoSeed: "choir-word-1",
      },
      {
        text: "어서 와 주님께 환호성 올리세, 우리 구원의 반석께 환성을 올리세.",
        reference: "시편 95장 1절",
        photoSeed: "choir-word-2",
      },
      {
        text: "시편과 찬미가와 영적인 노래로 감사하는 마음을 담아 하느님을 찬양하십시오.",
        reference: "콜로새서 3장 16절",
        photoSeed: "choir-word-3",
      },
    ],
    schedule: [
      { date: "2026-08-02", title: "주일 대미사 성가 봉헌" },
      { date: "2026-08-09", title: "주일 대미사 성가 봉헌" },
      { date: "2026-08-15", title: "성모 승천 대축일 특별 성가" },
      { date: "2026-08-16", title: "주일 대미사 성가 봉헌" },
      { date: "2026-08-21", title: "정기 연습 (2층 연습실)" },
      { date: "2026-08-23", title: "주일 대미사 성가 봉헌" },
      { date: "2026-08-30", title: "주일 대미사 성가 봉헌" },
    ],
    gallerySeeds: [
      "camaegyo-choir-g1",
      "camaegyo-choir-g2",
      "camaegyo-choir-g3",
      "camaegyo-choir-g4",
      "camaegyo-choir-g5",
      "camaegyo-choir-g6",
      "camaegyo-choir-g7",
      "camaegyo-choir-g8",
      "camaegyo-choir-g9",
      "camaegyo-choir-g10",
      "camaegyo-choir-g11",
      "camaegyo-choir-g12",
    ],
    members: [
      { name: "김안나", role: "지휘자", photoSeed: "choir-m1" },
      { name: "박요셉", role: "반주자", photoSeed: "choir-m2" },
      { name: "이마리아", role: "소프라노 파트장", photoSeed: "choir-m3" },
      { name: "정베드로", role: "테너 파트장", photoSeed: "choir-m4" },
      { name: "최데레사", role: "알토 파트장", photoSeed: "choir-m5" },
      { name: "한바오로", role: "베이스 파트장", photoSeed: "choir-m6" },
      { name: "오루치아", role: "총무", photoSeed: "choir-m7" },
      { name: "윤스테파노", role: "단원", photoSeed: "choir-m8" },
    ],
  },
  praise: {
    slug: "praise",
    name: "찬양단",
    nameEn: "PRAISE BAND",
    doorLabel: "찬양단 입구",
    tagline: "젊은 감각으로 함께 찬양하는 이들",
    summary:
      "청년 미사와 청소년 미사에서 밴드 음악으로 찬양을 이끌며, 젊은이들이 신앙 안에서 자유롭게 하느님을 만나도록 돕는 찬양단입니다.",
    heroImages: [
      { seed: "camaegyo-praise-1", caption: "청년 미사 찬양 인도" },
      { seed: "camaegyo-praise-2", caption: "청소년 여름 캠프 찬양" },
      { seed: "camaegyo-praise-3", caption: "매주 금요일 합주 연습" },
    ],
    intro: {
      lead: "젊은이와 함께하는 찬양, 매교동 성당 찬양단",
      paragraphs: [
        "찬양단은 기타, 드럼, 건반, 보컬 등으로 구성된 밴드 형태의 전례 음악팀으로, 청년 미사와 특별 행사에서 찬양을 인도합니다.",
        "형식에 얽매이지 않는 편안한 분위기 속에서 신앙의 기쁨을 노래하며, 특히 젊은 세대가 교회 안에서 주인공이 될 수 있도록 다양한 활동을 기획하고 있습니다.",
      ],
      points: [
        { title: "정기 활동", desc: "매주 일요일 저녁 7시 청년 미사 찬양" },
        { title: "연습 일정", desc: "매주 금요일 오후 8시, 청년관 합주실" },
        { title: "모집 대상", desc: "악기 연주 및 보컬에 관심 있는 청년·청소년" },
      ],
    },
    bibleVerses: [
      {
        text: "언제나 주님 안에서 기뻐하십시오. 다시 말합니다. 기뻐하십시오.",
        reference: "필리피서 4장 4절",
        photoSeed: "praise-word-1",
      },
      {
        text: "기쁨으로 주님을 섬기고 환호하며 그 앞으로 나아가라.",
        reference: "시편 100장 2절",
        photoSeed: "praise-word-2",
      },
      {
        text: "시편과 찬미가와 영적인 노래로 서로 화답하고, 마음으로 노래하며 주님을 찬양하십시오.",
        reference: "에페소서 5장 19절",
        photoSeed: "praise-word-3",
      },
    ],
    schedule: [
      { date: "2026-08-02", title: "청년 미사 찬양 인도" },
      { date: "2026-08-08", title: "청소년 여름 캠프 (1박 2일)" },
      { date: "2026-08-09", title: "청년 미사 찬양 인도" },
      { date: "2026-08-16", title: "청년 미사 찬양 인도" },
      { date: "2026-08-21", title: "합주 연습 (청년관)" },
      { date: "2026-08-23", title: "청년 미사 찬양 인도" },
      { date: "2026-08-30", title: "청년 미사 찬양 인도" },
    ],
    gallerySeeds: [
      "camaegyo-praise-g1",
      "camaegyo-praise-g2",
      "camaegyo-praise-g3",
      "camaegyo-praise-g4",
      "camaegyo-praise-g5",
      "camaegyo-praise-g6",
      "camaegyo-praise-g7",
      "camaegyo-praise-g8",
      "camaegyo-praise-g9",
      "camaegyo-praise-g10",
      "camaegyo-praise-g11",
      "camaegyo-praise-g12",
    ],
    members: [
      { name: "강토마스", role: "단장 · 보컬", photoSeed: "praise-m1" },
      { name: "서루카", role: "기타", photoSeed: "praise-m2" },
      { name: "문가브리엘", role: "드럼", photoSeed: "praise-m3" },
      { name: "임세실리아", role: "건반", photoSeed: "praise-m4" },
      { name: "홍필립보", role: "베이스", photoSeed: "praise-m5" },
      { name: "장클라라", role: "보컬", photoSeed: "praise-m6" },
      { name: "배안드레아", role: "음향", photoSeed: "praise-m7" },
    ],
  },
  servers: {
    slug: "servers",
    name: "복사단",
    nameEn: "ALTAR SERVERS",
    doorLabel: "복사단 입구",
    tagline: "제대 곁에서 미사를 돕는 어린이·청소년",
    summary:
      "사제를 도와 제대에서 미사가 정성스럽게 봉헌되도록 섬기며, 어린이와 청소년이 신앙 안에서 함께 성장하는 복사단입니다.",
    heroImages: [
      { seed: "camaegyo-servers-1", caption: "주일 미사 복사 봉사" },
      { seed: "camaegyo-servers-2", caption: "여름 복사단 캠프" },
      { seed: "camaegyo-servers-3", caption: "복사단 신입 교육" },
    ],
    intro: {
      lead: "제대 곁의 작은 봉사자, 매교동 성당 복사단",
      paragraphs: [
        "복사단은 미사 중 사제를 도와 촛불, 향, 십자가, 성작 등을 준비하며 전례가 경건하게 진행되도록 돕는 어린이·청소년 봉사 단체입니다.",
        "봉사를 통해 전례에 대한 이해를 넓히고, 또래 친구들과 신앙 공동체 안에서 우정을 쌓으며 함께 성장할 수 있도록 다양한 교육과 캠프를 진행합니다.",
      ],
      points: [
        { title: "정기 활동", desc: "매주 일요일 각 미사 시간 복사 봉사" },
        { title: "교육 일정", desc: "매월 첫째 주 토요일, 신입·정기 교육" },
        { title: "모집 대상", desc: "초등학교 3학년 ~ 고등학생 본당 신자" },
      ],
    },
    bibleVerses: [
      {
        text: "너희 가운데에서 첫째가 되려는 사람은 모든 이의 종이 되어야 한다.",
        reference: "마르코 복음 10장 44절",
        photoSeed: "servers-word-1",
      },
      {
        text: "너희가 내 형제 중에 가장 작은 이 하나에게 해 준 것이 바로 나에게 해 준 것이다.",
        reference: "마태오 복음 25장 40절",
        photoSeed: "servers-word-2",
      },
      {
        text: "말씀하십시오, 주님. 종이 듣고 있습니다.",
        reference: "사무엘기 상권 3장 10절",
        photoSeed: "servers-word-3",
      },
    ],
    schedule: [
      { date: "2026-08-01", title: "복사단 정기 교육" },
      { date: "2026-08-02", title: "주일 미사 복사 봉사" },
      { date: "2026-08-09", title: "주일 미사 복사 봉사" },
      { date: "2026-08-11", title: "복사단 여름 캠프 (~8/12)" },
      { date: "2026-08-16", title: "주일 미사 복사 봉사" },
      { date: "2026-08-23", title: "주일 미사 복사 봉사" },
      { date: "2026-08-30", title: "주일 미사 복사 봉사" },
    ],
    gallerySeeds: [
      "camaegyo-servers-g1",
      "camaegyo-servers-g2",
      "camaegyo-servers-g3",
      "camaegyo-servers-g4",
      "camaegyo-servers-g5",
      "camaegyo-servers-g6",
      "camaegyo-servers-g7",
      "camaegyo-servers-g8",
      "camaegyo-servers-g9",
      "camaegyo-servers-g10",
      "camaegyo-servers-g11",
      "camaegyo-servers-g12",
    ],
    members: [
      { name: "이시몬", role: "단장", photoSeed: "servers-m1" },
      { name: "김요한", role: "부단장", photoSeed: "servers-m2" },
      { name: "박한나", role: "총무", photoSeed: "servers-m3" },
      { name: "정미카엘", role: "단원", photoSeed: "servers-m4" },
      { name: "최유스티나", role: "단원", photoSeed: "servers-m5" },
      { name: "오다니엘", role: "단원", photoSeed: "servers-m6" },
      { name: "한로사", role: "단원", photoSeed: "servers-m7" },
      { name: "윤빈센트", role: "단원", photoSeed: "servers-m8" },
    ],
  },
};

export const groupList = Object.values(groups);
