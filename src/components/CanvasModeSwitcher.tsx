"use client";

import { useCanvasMode } from "./CanvasBackgroundProvider";
import type { CanvasMode } from "./CanvasBackground";
import styles from "./CanvasModeSwitcher.module.css";

const OPTIONS: { mode: CanvasMode; label: string }[] = [
  { mode: "particles", label: "빛 입자" },
  { mode: "smoke", label: "향 연기" },
  { mode: "rays", label: "광선" },
  { mode: "blobs", label: "블롭" },
];

/** 디자인 검토용 임시 프리뷰 스위처. 배경 스타일이 확정되면 제거하세요. */
export default function CanvasModeSwitcher() {
  const { mode, setMode } = useCanvasMode();

  return (
    <div className={styles.wrap} role="group" aria-label="배경 애니메이션 미리보기 전환">
      <span className={styles.label}>배경 미리보기</span>
      <div className={styles.options}>
        {OPTIONS.map((o) => (
          <button
            key={o.mode}
            type="button"
            className={`${styles.btn} ${mode === o.mode ? styles.active : ""}`}
            onClick={() => setMode(o.mode)}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
