import type { Metadata } from "next";

import GroupPageContent from "@/components/GroupPageContent";
import { groups } from "@/data/groups";

const servers = groups.servers;

export const metadata: Metadata = {
  title: `${servers.name} | 매교동성당`,
  description: servers.summary,
};

export default function Home() {
  return <GroupPageContent group={servers} />;
}
