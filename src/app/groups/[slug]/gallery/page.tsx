import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import Header from "@/components/Header";
import SimpleHero from "@/components/SimpleHero";
import GalleryGrid from "@/components/GalleryGrid";
import { groups, groupList, type GroupSlug } from "@/data/groups";
import { placeholderImg } from "@/lib/placeholder";
import styles from "./page.module.css";

type Context = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return groupList.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Context): Promise<Metadata> {
  const { slug } = await params;
  const group = groups[slug as GroupSlug];
  if (!group) return {};
  return {
    title: `${group.name} 활동 사진 | 매교동성당`,
    description: `${group.name} 활동 사진 모음`,
  };
}

export default async function GroupGalleryPage({ params }: Context) {
  const { slug } = await params;
  const group = groups[slug as GroupSlug];
  if (!group) notFound();

  return (
    <>
      <Header />
      <SimpleHero
        eyebrow="Gallery"
        title={`${group.name} 활동 사진`}
        desc="사진을 누르면 크게 볼 수 있습니다."
        imageSrc={placeholderImg(group.gallerySeeds[0], 1920, 640)}
      />

      <section className="section">
        <div className="container">
          <GalleryGrid
            images={group.gallerySeeds.map((seed) => ({
              src: placeholderImg(seed, 900, 700),
              alt: `${group.name} 활동 사진`,
            }))}
          />

          <div className={styles.back}>
            <Link href={`/groups/${group.slug}`} className="btn btn-outline">
              ← {group.name} 소개로 돌아가기
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
