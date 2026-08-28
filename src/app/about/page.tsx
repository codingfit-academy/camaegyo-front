import Link from "next/link";
import type { Metadata } from "next";

import Header from "@/components/Header";
import SimpleHero from "@/components/SimpleHero";
import { groupList } from "@/data/groups";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "전례부 소개 | 매교동성당",
  description: "매교동성당 전례부(성가대·찬양단·복사단) 소개",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <SimpleHero
        eyebrow="Liturgy Ministries"
        title="전례부 소개"
        desc="미사와 전례가 더욱 정성스럽고 아름답게 봉헌될 수 있도록 돕는 매교동성당 신자들의 모임입니다."
      />

      <section className="section">
        <div className="container">
          <div className={styles.list}>
            {groupList.map((g, i) => (
              <article key={g.slug} className={styles.row} data-reverse={i % 2 === 1}>
                <div className={styles.text}>
                  <span className={styles.tag}>{g.nameEn}</span>
                  <h2>{g.name}</h2>
                  <p className={styles.tagline}>{g.tagline}</p>
                  <p className={styles.body}>{g.intro.paragraphs[0]}</p>
                  <ul className={styles.points}>
                    {g.intro.points.map((pt) => (
                      <li key={pt.title}>
                        <strong>{pt.title}</strong>
                        <span>{pt.desc}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href={`/groups/${g.slug}`} className="btn btn-primary">
                    {g.name} 자세히 보기
                  </Link>
                </div>
                <div className={styles.card}>
                  <span className={styles.cardName}>{g.name}</span>
                  <span className={styles.cardTagline}>{g.doorLabel}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
