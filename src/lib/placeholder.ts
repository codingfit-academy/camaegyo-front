/** 샘플(placeholder) 이미지 URL 생성기. 실제 사진 자산으로 교체 전까지 사용합니다. */
export function placeholderImg(seed: string, width: number, height: number) {
  return `https://picsum.photos/seed/${encodeURIComponent(seed)}/${width}/${height}`;
}
