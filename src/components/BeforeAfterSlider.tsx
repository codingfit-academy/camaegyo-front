"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";

import styles from "./BeforeAfterSlider.module.css";

export interface BeforeAfterImage {
  src: string;
  alt: string;
}

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

export default function BeforeAfterSlider({
  before,
  after,
  height = "86vh",
  priority = false,
  initial = 50,
  beforeLabel = "",
  afterLabel = "",
  children,
}: {
  before: BeforeAfterImage;
  after: BeforeAfterImage;
  height?: string;
  priority?: boolean;
  initial?: number;
  beforeLabel?: string;
  afterLabel?: string;
  children?: React.ReactNode;
}) {
  const [pos, setPos] = useState(initial);
  const [dragging, setDragging] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);

  // 컨테이너 기준 좌표로 변환 — 화면 전체 clientX가 아니라
  // 슬라이더 프레임의 getBoundingClientRect().left 를 차감해 커서 위치에 정확히 붙게 한다.
  const updateFromClientX = useCallback((clientX: number) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const ratio = (clientX - rect.left) / rect.width;
    setPos(clamp(ratio * 100, 0, 100));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault(); // 텍스트 선택/이미지 드래그 같은 기본 동작 방지
    setDragging(true);
    updateFromClientX(e.clientX);
    frameRef.current?.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    e.preventDefault();
    updateFromClientX(e.clientX);
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    setDragging(false);
    frameRef.current?.releasePointerCapture(e.pointerId);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 10 : 3;
    if (e.key === "ArrowLeft") setPos((p) => clamp(p - step, 0, 100));
    else if (e.key === "ArrowRight") setPos((p) => clamp(p + step, 0, 100));
    else if (e.key === "Home") setPos(0);
    else if (e.key === "End") setPos(100);
    else return;
    e.preventDefault();
  };

  return (
    <div className={styles.hero} style={{ "--hero-h": height } as React.CSSProperties}>
      <div
        ref={frameRef}
        className={styles.frame}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div className={styles.imageLayer}>
          <Image
            src={after.src}
            alt={after.alt}
            fill
            sizes="100vw"
            quality={95}
            priority={priority}
            className={styles.img}
            draggable={false}
          />
        </div>
        <div
          className={styles.imageLayer}
          style={{
            clipPath: `inset(0 ${100 - pos}% 0 0)`,
            transition: dragging ? "none" : undefined,
          }}
        >
          <Image
            src={before.src}
            alt={before.alt}
            fill
            sizes="100vw"
            quality={95}
            priority={priority}
            className={styles.img}
            draggable={false}
          />
        </div>

        <div className={styles.overlay} />
        <div className={styles.content}>{children}</div>

        {/* <span className={`${styles.badge} ${styles.badgeBefore}`} style={{ opacity: pos > 12 ? 1 : 0 }}>
          {beforeLabel}
        </span>
        <span className={`${styles.badge} ${styles.badgeAfter}`} style={{ opacity: pos < 88 ? 1 : 0 }}>
          {afterLabel}
        </span> */}

        <div
          className={styles.divider}
          style={{ left: `${pos}%`, transition: dragging ? "none" : undefined }}
        >
          <span className={styles.line} />
          <div
            className={styles.handle}
            role="slider"
            tabIndex={0}
            aria-label="비포/애프터 비교 슬라이더"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(pos)}
            aria-orientation="horizontal"
            onKeyDown={handleKeyDown}
          >
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
              <path
                d="M5 3 1 8l4 5M11 3l4 5-4 5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
