/** 화면과 API 가 함께 쓰는 타입. 새 테이블을 만들면 여기에 타입을 추가하세요. */
export interface Item {
  id: number;
  title: string;
  content: string | null;
  created_at: string;
}
