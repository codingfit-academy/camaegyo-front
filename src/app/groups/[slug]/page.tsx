import type { Metadata } from "next";
import { notFound } from "next/navigation";

import GroupPageContent from "@/components/GroupPageContent";
import { groups, groupList, type GroupSlug } from "@/data/groups";

type Context = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return groupList.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Context): Promise<Metadata> {
  const { slug } = await params;
  const group = groups[slug as GroupSlug];
  if (!group) return {};
  return {
    title: `${group.name} | 매교동성당 전례부`,
    description: group.summary,
  };
}

export default async function GroupPage({ params }: Context) {
  const { slug } = await params;
  const group = groups[slug as GroupSlug];
  if (!group) notFound();

  return <GroupPageContent group={group} />;
}
