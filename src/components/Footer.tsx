import Link from "next/link";

import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className="container">
          <div className={styles.top}>
            <div className={styles.brand}>
              <strong>매교동성당</strong>
              <p>경기도 수원시 팔달구 수원천로202번길 17</p>
              <p>대표전화 031-225-6004</p>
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
            <p className={styles.copyright}>Copyright © 매교동 성당 / 김태인(매교초) / 코딩핏학원. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
