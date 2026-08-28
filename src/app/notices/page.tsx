import type { Metadata } from "next";

import Header from "@/components/Header";
import SimpleHero from "@/components/SimpleHero";
import NoticeList from "@/components/NoticeList";
import { notices } from "@/data/notices";

export const metadata: Metadata = {
  title: "복사단 소식 | 매교동성당",
  description: "매교동성당 복사단 및 본당 공지사항 모음",
};

export default function NoticesPage() {
  return (
    <>
      <Header />
      <SimpleHero
        eyebrow="Notice"
        title="복사단 소식"
        desc="복사단과 본당의 소식을 최신순으로 안내합니다."
      />

      <section className="section">
        <div className="container">
          <NoticeList notices={notices} />
        </div>
      </section>
    </>
  );
}
