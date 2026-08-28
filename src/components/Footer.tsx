import Link from "next/link";

import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <strong>매교동성당</strong>
            <p>서울특별시 서초구 잠원로 110 (잠원동)</p>
            <p>대표전화 02-595-2416</p>
          </div>

          <nav className={styles.linkGroup} aria-label="바로가기">
            <h4>바로가기</h4>
            <ul>
              <li><Link href="/">복사단 소개</Link></li>
              <li><Link href="/notices">복사단 소식</Link></li>
            </ul>
          </nav>
        </div>

        <div className={styles.bottom}>
          <div className={styles.legal}>
            <Link href="/privacy">개인정보처리방침</Link>
            <span aria-hidden="true">|</span>
            <Link href="/terms">이용약관</Link>
          </div>
          <p className={styles.copyright}>Copyright © 잠원동 성당. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
