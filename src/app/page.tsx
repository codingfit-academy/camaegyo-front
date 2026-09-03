import type { Metadata } from "next";

import GroupPageContent from "@/components/GroupPageContent";
import { groups } from "@/data/groups";

const servers = groups.servers;

const heroBeforeAfter = {
  before: {
    src: "/before.png",
    alt: "복사단이 준비하기 전 제대",
  },
  after: {
    src: "/after.png",
    alt: "복사단이 정성껏 준비를 마친 제대",
  },
  initial: 100 / 3, // 화면 왼쪽에서 1/3 지점에서 슬라이더 시작
};

export const metadata: Metadata = {
  title: `${servers.name} | 매교동성당`,
  description: servers.summary,
};

export default function Home() {
  return <GroupPageContent group={servers} heroBeforeAfter={heroBeforeAfter} />;
}
