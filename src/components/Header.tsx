"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import styles from "./Header.module.css";

const NAV = [
  { label: "복사단 소개", href: "/" },
  { label: "복사단 소식", href: "/notices" },
];

export default function Header({ overlay = false }: { overlay?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!overlay) return;
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overlay]);

  const solid = !overlay || scrolled;

  return (
    <header className={`${styles.header} ${solid ? styles.solid : styles.transparent}`}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.logo} aria-label="매교동성당 홈">
          <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
            <circle cx="15" cy="15" r="14" stroke="currentColor" strokeWidth="1.4" />
            <path d="M15 6v18M9 12h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M12.2 9.2 15 6l2.8 3.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className={styles.logoText}>
            <strong>매교동성당</strong>
            <em>MAEGYO-DONG CATHOLIC CHURCH</em>
          </span>
        </Link>

        <nav className={styles.nav} aria-label="주 메뉴">
          <ul>
            {NAV.map((item) => (
              <li key={item.href} className={styles.navItem}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          className={styles.burger}
          aria-label="메뉴 열기"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {menuOpen && (
        <div className={styles.mobileMenu}>
          {NAV.map((item) => (
            <div key={item.href} className={styles.mobileGroup}>
              <Link href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </Link>
            </div>
          ))}
        </div>
      )}
    </header>
  );
}
