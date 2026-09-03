import Link from "next/link";

import Header from "@/components/Header";
import HeroCarousel from "@/components/HeroCarousel";
import BeforeAfterSlider, { type BeforeAfterImage } from "@/components/BeforeAfterSlider";
import EventCalendar from "@/components/EventCalendar";
import BibleBook from "@/components/BibleBook";
import GalleryGrid from "@/components/GalleryGrid";
import MemberScroll from "@/components/MemberScroll";
import ScrollPager from "@/components/ScrollPager";
import type { GroupData } from "@/data/groups";
import { placeholderImg } from "@/lib/placeholder";
import styles from "./GroupPageContent.module.css";

export default function GroupPageContent({
  group,
  heroBeforeAfter,
}: {
  group: GroupData;
  /** 지정하면 상단 히어로가 자동 캐러셀 대신 비포/애프터 비교 슬라이더로 렌더링됩니다. */
  heroBeforeAfter?: { before: BeforeAfterImage; after: BeforeAfterImage; initial?: number };
}) {
  const heroText = (
    <>
      <span className={styles.heroTag}>{group.nameEn}</span>
      <h1 className={styles.heroTitle}>{group.name}</h1>
      <p className={styles.heroTagline}>{group.tagline}</p>
    </>
  );

  return (
    <>
      <Header overlay />
      <ScrollPager />

      <div className={`${styles.slidePane} ${styles.heroSlide}`} data-snap-section>
        {heroBeforeAfter ? (
          <BeforeAfterSlider
            before={heroBeforeAfter.before}
            after={heroBeforeAfter.after}
            initial={heroBeforeAfter.initial}
            height="100vh"
            priority
            beforeLabel=""
            afterLabel=""
          >
            {heroText}
          </BeforeAfterSlider>
        ) : (
          <HeroCarousel
            slides={group.heroImages.map((img) => ({
              src: placeholderImg(img.seed, 1920, 1080),
              alt: `${group.name} - ${img.caption}`,
              caption: img.caption,
            }))}
            height="100vh"
            priority
          >
            {heroText}
          </HeroCarousel>
        )}
      </div>

      <section className={`section ${styles.slidePane} ${styles.slidePaneCenter}`} data-snap-section>
        <div className={`container ${styles.introGrid}`}>
          <div>
            <span className="section-eyebrow">About</span>
            <h2 className="section-title" style={{ textAlign: "left" }}>{group.intro.lead}</h2>
            {group.intro.paragraphs.map((p, i) => (
              <p key={i} className={styles.introP}>{p}</p>
            ))}
          </div>

          <ul className={styles.pointList}>
            {group.intro.points.map((pt) => (
              <li key={pt.title}>
                <strong>{pt.title}</strong>
                <span>{pt.desc}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`section ${styles.calendarSection} ${styles.slidePane}`} data-snap-section>
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">Schedule</span>
            <h2 className="section-title">{group.name} 일정</h2>
          </div>
          <EventCalendar events={group.schedule} initialMonth="2026-08" />
        </div>
      </section>

      <section className={`section ${styles.slidePane} ${styles.slidePaneCenter}`} data-snap-section>
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">Today&apos;s Word</span>
            <h2 className="section-title">오늘의 말씀</h2>
          </div>
          <BibleBook verses={group.bibleVerses} groupName={group.name} />
        </div>
      </section>

      <section className={`section ${styles.gallerySection} ${styles.slidePane}`} data-snap-section>
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">Gallery</span>
            <h2 className="section-title">{group.name} 활동 사진</h2>
          </div>
          <GalleryGrid
            images={group.gallerySeeds.slice(0, 6).map((seed) => ({
              src: placeholderImg(seed, 900, 700),
              alt: `${group.name} 활동 사진`,
            }))}
          />
          <div className={styles.galleryMore}>
            <Link href={`/groups/${group.slug}/gallery`} className="btn btn-outline">
              활동 사진 더보기
            </Link>
          </div>
        </div>
      </section>

      <section className={`section ${styles.slidePane} ${styles.slidePaneCenter}`} data-snap-section>
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">Members</span>
            <h2 className="section-title">{group.name} 단원 소개</h2>
          </div>
          <MemberScroll members={group.members} />
        </div>
      </section>
    </>
  );
}
