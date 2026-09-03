import Image from "next/image";

import styles from "./SimpleHero.module.css";

export default function SimpleHero({
  eyebrow,
  title,
  desc,
  imageSrc,
}: {
  eyebrow: string;
  title: string;
  desc?: string;
  /** 지정하면 그라데이션 대신 이 사진을 배경으로 깔고 위에 반투명 색을 입힌다 */
  imageSrc?: string;
}) {
  return (
    <div className={styles.hero}>
      {imageSrc && (
        <>
          <Image
            src={imageSrc}
            alt=""
            fill
            sizes="100vw"
            priority
            quality={95}
            className={styles.bgImage}
          />
          <div className={styles.bgOverlay} aria-hidden="true" />
        </>
      )}

      <div className={`container ${styles.inner}`}>
        <span className={styles.eyebrow}>{eyebrow}</span>
        <h1 className={styles.title}>{title}</h1>
        {desc && <p className={styles.desc}>{desc}</p>}
      </div>
    </div>
  );
}
