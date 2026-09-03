"use client";

import Image from "next/image";
import { useCallback, useEffect } from "react";

import styles from "./Lightbox.module.css";

export interface LightboxImage {
  src: string;
  alt: string;
}

export default function Lightbox({
  images,
  index,
  onClose,
  onNavigate,
}: {
  images: LightboxImage[];
  index: number;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}) {
  const go = useCallback(
    (delta: number) => {
      onNavigate((index + delta + images.length) % images.length);
    },
    [index, images.length, onNavigate]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose, go]);

  const current = images[index];
  if (!current) return null;

  return (
    <div className={styles.overlay} onClick={onClose} role="dialog" aria-modal="true" aria-label="사진 크게 보기">
      <button type="button" className={styles.close} aria-label="닫기" onClick={onClose}>
        ✕
      </button>

      {images.length > 1 && (
        <button
          type="button"
          className={`${styles.nav} ${styles.navPrev}`}
          aria-label="이전 사진"
          onClick={(e) => {
            e.stopPropagation();
            go(-1);
          }}
        >
          ‹
        </button>
      )}

      <div className={styles.imageWrap} onClick={(e) => e.stopPropagation()}>
        <Image
          key={current.src}
          src={current.src}
          alt={current.alt}
          fill
          sizes="90vw"
          quality={95}
          className={styles.image}
        />
      </div>

      {images.length > 1 && (
        <button
          type="button"
          className={`${styles.nav} ${styles.navNext}`}
          aria-label="다음 사진"
          onClick={(e) => {
            e.stopPropagation();
            go(1);
          }}
        >
          ›
        </button>
      )}

      {images.length > 1 && (
        <p className={styles.counter}>
          {index + 1} / {images.length}
        </p>
      )}
    </div>
  );
}
