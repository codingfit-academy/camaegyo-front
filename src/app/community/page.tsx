import type { Metadata } from "next";

import Header from "@/components/Header";
import SimpleHero from "@/components/SimpleHero";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "신앙 공동체 | 매교동성당",
  description: "매교동성당의 신앙 공동체를 소개합니다.",
};

const communities = [
  { name: "구역·반 모임", desc: "이웃과 함께 말씀을 나누고 기도하는 본당의 기초 공동체입니다." },
  { name: "청년 공동체", desc: "청년 미사와 소모임을 통해 신앙과 우정을 함께 키워갑니다." },
  { name: "레지오 마리애", desc: "성모님을 본받아 기도와 봉사로 살아가는 평신도 사도직 모임입니다." },
  { name: "성서 모임", desc: "말씀을 깊이 묵상하며 삶에 적용하는 성경 공부 소모임입니다." },
];

export default function CommunityPage() {
  return (
    <>
      <Header />
      <SimpleHero
        eyebrow="Community"
        title="신앙 공동체"
        desc="매교동성당은 크고 작은 신앙 공동체 안에서 서로를 돌보며 함께 성장합니다."
      />

      <section className="section">
        <div className="container">
          <div className={styles.grid}>
            {communities.map((c) => (
              <div key={c.name} className={styles.card}>
                <h3>{c.name}</h3>
                <p>{c.desc}</p>
              </div>
            ))}
          </div>

          <div className={styles.contact}>
            <h3>공동체 문의</h3>
            <p>새 신자, 냉담 교우 여러분도 언제든 사무실로 문의해 주세요. 따뜻하게 맞이하겠습니다.</p>
            <a href="tel:0225952416" className="btn btn-primary">전화 문의 02-595-2416</a>
          </div>
        </div>
      </section>
    </>
  );
}
