import Image from "next/image";

import { placeholderImg } from "@/lib/placeholder";
import type { Member } from "@/data/groups";
import styles from "./MemberScroll.module.css";

export default function MemberScroll({ members }: { members: Member[] }) {
  return (
    <div className={styles.scroller}>
      <div className={styles.track}>
        {members.map((m) => (
          <div className={styles.card} key={m.photoSeed}>
            <div className={styles.photo}>
              <Image
                src={placeholderImg(m.photoSeed, 240, 240)}
                alt={`${m.name} 프로필 사진`}
                fill
                sizes="120px"
                loading="eager"
              />
            </div>
            <p className={styles.name}>{m.name}</p>
            <p className={styles.role}>{m.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
