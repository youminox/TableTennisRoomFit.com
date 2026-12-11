import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CategoryHubView from "@/components/CategoryHubView";
import { getArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, getClusterById, SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster } = await params;
  const def = getClusterById(cluster);
  if (!def) return {};
  return {
    title: `${def.name} — Room Sizing & Buying Hub`,
    description: def.description,
    alternates: { canonical: `${SITE_URL}/category/${def.id}/` },
  };
}

export default async function CategoryHubPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  const { cluster } = await params;
  const def = getClusterById(cluster);
  if (!def) notFound();
  const articles = getArticlesByCluster(def.id);
  return <CategoryHubView cluster={def} allClusterArticles={articles} currentPage={1} />;
}
