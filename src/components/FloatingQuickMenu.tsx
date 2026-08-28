"use client";

import Link from "next/link";
import { useState } from "react";

import styles from "./FloatingQuickMenu.module.css";

export default function FloatingQuickMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className={styles.wrap}>
      {open && (
        <div className={styles.menu} role="menu">
          <Link href="/" className={styles.item} role="menuitem">
            <span aria-hidden="true">✚</span> 복사단 소개
          </Link>
          <Link href="/notices" className={styles.item} role="menuitem">
            <span aria-hidden="true">◍</span> 복사단 소식
          </Link>
          <a href="tel:0225952416" className={styles.item} role="menuitem">
            <span aria-hidden="true">☎</span> 전화 문의
          </a>
          <button
            type="button"
            className={styles.item}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <span aria-hidden="true">▲</span> 맨 위로
          </button>
        </div>
      )}

      <button
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-label="퀵 메뉴 열기"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? "✕" : "＋"}
      </button>
    </div>
  );
}
