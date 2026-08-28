import Link from "next/link";

import { groupList } from "@/data/groups";
import styles from "./CathedralDoors.module.css";

/**
 * 홈 히어로의 "3D 성당 입구" 자리. 지금은 CSS 로 만든 샘플 아치문이며,
 * 추후 실제 3D 성당 모델(문을 누르면 각 전례부로 진입)로 교체될 영역입니다.
 */
export default function CathedralDoors() {
  return (
    <div className={styles.wrap}>
      <p className={styles.hint}>문을 열고 전례부로 들어가 보세요</p>
      <div className={styles.doors}>
        {groupList.map((g) => (
          <Link key={g.slug} href={`/groups/${g.slug}`} className={styles.door}>
            <span className={styles.arch}>
              <span className={styles.glass} />
              <span className={styles.rose} aria-hidden="true" />
            </span>
            <span className={styles.label}>{g.name}</span>
            <span className={styles.sub}>{g.doorLabel}</span>
          </Link>
        ))}
      </div>
      <p className={styles.note}>* 3D 성당 모델 자리 — 지금은 샘플 이미지로 표시됩니다</p>
    </div>
  );
}
