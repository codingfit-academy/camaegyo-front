"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import styles from "./HeroCarousel.module.css";

export interface HeroSlide {
  src: string;
  alt: string;
  caption?: string;
}

export default function HeroCarousel({
  slides,
  height = "100vh",
  interval = 5500,
  priority = false,
  children,
}: {
  slides: HeroSlide[];
  height?: string;
  interval?: number;
  priority?: boolean;
  children?: React.ReactNode;
}) {

const [index, setIndex] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), interval);
    return () => clearInterval(t);
  }, [slides.length, interval]);

  return (
    <div className={styles.hero} style={{ "--hero-h": height } as React.CSSProperties}>
      {slides.map((slide, i) => (
        <div key={slide.src} className={`${styles.slide} ${i === index ? styles.active : ""}`}>
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            sizes="100vw"
            quality={95}
            priority={priority && i === 0}
            className={styles.img}
          />
        </div>
      ))}
      <div className={styles.overlay} />

      <div className={styles.content}>{children}</div>

      {slides.length > 1 && (
        <div className={styles.dots}>
          {slides.map((slide, i) => (
            <button
              key={slide.src}
              className={`${styles.dot} ${i === index ? styles.dotActive : ""}`}
              aria-label={`${i + 1}번째 이미지 보기`}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      )}

      {slides[index]?.caption && (
        <p className={styles.caption}>{slides[index].caption}</p>
      )}
    </div>
  );
}
