import Header from "@/components/Header";
import HeroCarousel from "@/components/HeroCarousel";
import EventCalendar from "@/components/EventCalendar";
import BibleVerse from "@/components/BibleVerse";
import GalleryGrid from "@/components/GalleryGrid";
import MemberScroll from "@/components/MemberScroll";
import type { GroupData } from "@/data/groups";
import { placeholderImg } from "@/lib/placeholder";
import styles from "./GroupPageContent.module.css";

export default function GroupPageContent({ group }: { group: GroupData }) {
  return (
    <>
      <Header overlay />

      <HeroCarousel
        slides={group.heroImages.map((img) => ({
          src: placeholderImg(img.seed, 1920, 1080),
          alt: `${group.name} - ${img.caption}`,
          caption: img.caption,
        }))}
        height="86vh"
        priority
      >
        <span className={styles.heroTag}>{group.nameEn}</span>
        <h1 className={styles.heroTitle}>{group.name}</h1>
        <p className={styles.heroTagline}>{group.tagline}</p>
      </HeroCarousel>

      <section className="section">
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

      <section className={`section ${styles.calendarSection}`}>
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">Schedule</span>
            <h2 className="section-title">{group.name} 일정</h2>
          </div>
          <EventCalendar events={group.schedule} initialMonth="2026-08" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <BibleVerse text={group.bibleVerse.text} reference={group.bibleVerse.reference} />
        </div>
      </section>

      <section className={`section ${styles.gallerySection}`}>
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">Gallery</span>
            <h2 className="section-title">{group.name} 활동 사진</h2>
          </div>
          <GalleryGrid
            images={group.gallerySeeds.map((seed) => ({
              src: placeholderImg(seed, 900, 700),
              alt: `${group.name} 활동 사진`,
            }))}
          />
        </div>
      </section>

      <section className="section">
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
