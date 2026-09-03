"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import { placeholderImg } from "@/lib/placeholder";
import styles from "./BibleBook.module.css";

export interface BibleBookVerse {
  text: string;
  reference: string;
  photoSeed: string;
}

type Flip = { dir: 1 | -1; from: number };

const FLIP_MS = 650;

/**
 * 성경책 페이지를 넘기는 듯한 3D 플립 애니메이션 위에 사진과 말씀을 얹는다.
 * 참고: https://html-in-canvas.dev/demos/page-curl-book-turn (WebGL 셰이더 기반 원단 데모)
 * 이 구현은 동일한 브라우저 API 의존 없이 CSS 3D transform 으로 같은 "책장 넘김" 경험을 재현한다.
 */
export default function BibleBook({ verses, groupName }: { verses: BibleBookVerse[]; groupName: string }) {
  const [index, setIndex] = useState(0);
  const [flip, setFlip] = useState<Flip | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const go = (dir: 1 | -1) => {
    if (flip) return; // 애니메이션 중엔 무시
    const from = index;
    const next = (index + dir + verses.length) % verses.length;
    setFlip({ dir, from });
    setIndex(next);
    timerRef.current = setTimeout(() => setFlip(null), FLIP_MS);
  };

  const goTo = (target: number) => {
    if (flip || target === index) return;
    const dir = target > index ? 1 : -1;
    setFlip({ dir, from: index });
    setIndex(target);
    timerRef.current = setTimeout(() => setFlip(null), FLIP_MS);
  };

  const renderFace = (v: BibleBookVerse) => (
    <>
      <div className={styles.photo}>
        <Image
          src={placeholderImg(v.photoSeed, 640, 420)}
          alt={`${groupName} 오늘의 말씀 사진`}
          fill
          sizes="(max-width: 720px) 100vw, 620px"
          className={styles.photoImg}
        />
      </div>
      <div className={styles.verseArea}>
        <span className={styles.quoteMark} aria-hidden="true">&ldquo;</span>
        <p className={styles.verseText}>{v.text}</p>
        <p className={styles.verseRef}>{v.reference}</p>
      </div>
    </>
  );

  return (
    <div className={styles.wrap}>
      <div className={styles.row}>
        <button
          type="button"
          className={styles.navBtn}
          aria-label="이전 말씀"
          onClick={() => go(-1)}
        >
          ‹
        </button>

        <div className={styles.book}>
          <div className={styles.spine} aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M9 2v14M2 9h14" stroke="var(--gold-400)" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </div>

          <div className={styles.stage}>
            <div className={styles.page}>{renderFace(verses[index])}</div>

            {flip && (
              <div
                key={flip.from}
                className={styles.pageFlip}
                data-dir={flip.dir}
                onAnimationEnd={() => setFlip(null)}
              >
                <div className={`${styles.pageFace} ${styles.pageFront}`}>{renderFace(verses[flip.from])}</div>
                <div className={`${styles.pageFace} ${styles.pageBack}`} />
              </div>
            )}
          </div>
        </div>

        <button
          type="button"
          className={styles.navBtn}
          aria-label="다음 말씀"
          onClick={() => go(1)}
        >
          ›
        </button>
      </div>

      <div className={styles.dots}>
        {verses.map((v, i) => (
          <button
            key={v.reference}
            type="button"
            className={`${styles.dot} ${i === index ? styles.dotActive : ""}`}
            aria-label={`${i + 1}번째 말씀 보기`}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </div>
  );
}
