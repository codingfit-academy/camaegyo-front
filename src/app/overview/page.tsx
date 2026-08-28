import type { Metadata } from "next";
import Link from "next/link";

import Header from "@/components/Header";
import HeroCarousel from "@/components/HeroCarousel";
import CathedralDoors from "@/components/CathedralDoors";
import EventCalendar from "@/components/EventCalendar";
import NoticeList from "@/components/NoticeList";
import GalleryGrid from "@/components/GalleryGrid";
import { groupList } from "@/data/groups";
import { latestNotices } from "@/data/notices";
import { placeholderImg } from "@/lib/placeholder";
import styles from "./page.module.css";

const heroSlides = [
  { src: placeholderImg("camaegyo-home-1", 1920, 1080), alt: "매교동성당 전경", caption: "매교동성당 전경" },
  { src: placeholderImg("camaegyo-home-2", 1920, 1080), alt: "주일 미사에 모인 신자들", caption: "주일 미사, 함께 모인 신자들" },
  { src: placeholderImg("camaegyo-home-3", 1920, 1080), alt: "전례부 봉사자들의 모습", caption: "전례로 봉사하는 이들" },
];

const parishSchedule = groupList.flatMap((g) =>
  g.schedule.map((ev) => ({ date: ev.date, title: `[${g.name}] ${ev.title}` }))
);

const gallerySeeds = [
  "camaegyo-parish-1",
  "camaegyo-parish-2",
  "camaegyo-parish-3",
  "camaegyo-parish-4",
  "camaegyo-parish-5",
  "camaegyo-parish-6",
];

// 현재 메인 페이지는 복사단 상세로 대체됨. 이 페이지는 네비게이션에 연결되지 않은 예비 페이지입니다.
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function OverviewPage() {
  return (
    <>
      <Header overlay />

      <HeroCarousel slides={heroSlides} priority>
        <p className={styles.eyebrow}>2026년 매교동성당 사목 목표</p>
        <h1 className={styles.heroTitle}>
          모두가 주인공인 교회
          <span>젊은이와 함께 하는 교회</span>
        </h1>
        <CathedralDoors />
      </HeroCarousel>

      <section className={`section ${styles.overview}`}>
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">Liturgy Ministries</span>
            <h2 className="section-title">전례부를 소개합니다</h2>
            <p className="section-desc">
              매교동성당 전례부는 미사와 전례가 더욱 정성스럽고 아름답게 봉헌될 수 있도록 돕는 신자들의 모임입니다.
            </p>
          </div>

          <div className={styles.cards}>
            {groupList.map((g) => (
              <Link key={g.slug} href={`/groups/${g.slug}`} className={styles.card}>
                <span className={styles.cardTag}>{g.nameEn}</span>
                <h3>{g.name}</h3>
                <p>{g.summary}</p>
                <span className={styles.cardMore}>자세히 보기 →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={`section ${styles.calendarSection}`}>
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">Parish Calendar</span>
            <h2 className="section-title">본당 일정 안내</h2>
            <p className="section-desc">전례부의 주요 활동과 본당 행사를 한눈에 확인하세요.</p>
          </div>
          <EventCalendar events={parishSchedule} initialMonth="2026-08" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.noticeHead}>
            <div>
              <span className="section-eyebrow">Notice</span>
              <h2 className="section-title">공지사항</h2>
            </div>
            <Link href="/notices" className="btn btn-outline">전체 보기</Link>
          </div>
          <NoticeList notices={latestNotices} />
        </div>
      </section>

      <section className={`section ${styles.gallerySection}`}>
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">Gallery</span>
            <h2 className="section-title">본당 갤러리</h2>
            <p className="section-desc">신자들과 함께한 소중한 순간들을 담았습니다.</p>
          </div>
          <GalleryGrid
            images={gallerySeeds.map((seed) => ({
              src: placeholderImg(seed, 900, 700),
              alt: "매교동성당 활동 사진",
            }))}
          />
        </div>
      </section>
    </>
  );
}
