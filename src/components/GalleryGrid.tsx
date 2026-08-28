import Image from "next/image";

import styles from "./GalleryGrid.module.css";

export default function GalleryGrid({
  images,
}: {
  images: { src: string; alt: string }[];
}) {
  return (
    <div className={styles.grid}>
      {images.map((img, i) => (
        <div className={styles.cell} key={img.src}>
          <Image
            src={img.src}
            alt={img.alt}
            fill
            sizes="(max-width: 720px) 50vw, 33vw"
            className={styles.img}
            priority={i === 0}
          />
        </div>
      ))}
    </div>
  );
}
