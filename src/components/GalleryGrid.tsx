"use client";

import Image from "next/image";
import { useState } from "react";

import Lightbox from "./Lightbox";
import styles from "./GalleryGrid.module.css";

export default function GalleryGrid({
  images,
}: {
  images: { src: string; alt: string }[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <div className={styles.grid}>
        {images.map((img, i) => (
          <button
            type="button"
            className={styles.cell}
            key={img.src}
            onClick={() => setOpenIndex(i)}
            aria-label="사진 크게 보기"
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(max-width: 720px) 50vw, 33vw"
              className={styles.img}
              priority={i === 0}
            />
          </button>
        ))}
      </div>

      {openIndex !== null && (
        <Lightbox
          images={images}
          index={openIndex}
          onClose={() => setOpenIndex(null)}
          onNavigate={setOpenIndex}
        />
      )}
    </>
  );
}
