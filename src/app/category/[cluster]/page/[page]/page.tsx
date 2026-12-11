import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CategoryHubView from "@/components/CategoryHubView";
import { getArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, getClusterById, HUB_PAGE_SIZE, SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  const params: { cluster: string; page: string }[] = [];
  for (const c of CLUSTERS) {
    const total = getArticlesByCluster(c.id).length;
    const pages = Math.max(1, Math.ceil(total / HUB_PAGE_SIZE));
    for (let p = 2; p <= pages; p++) {
      params.push({ cluster: c.id, page: String(p) });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}): Promise<Metadata> {
  const { cluster, page } = await params;
  const def = getClusterById(cluster);
  if (!def) return {};
  const pageNum = Number(page) || 2;
  return {
    title: `${def.name} — Page ${pageNum}`,
    description: `${def.description} (Directory page ${pageNum})`,
    alternates: { canonical: `${SITE_URL}/category/${def.id}/page/${pageNum}/` },
  };
}

export default async function CategoryHubPaginatedPage({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}) {
  const { cluster, page } = await params;
  const def = getClusterById(cluster);
  if (!def) notFound();
  const pageNum = Number(page);
  const articles = getArticlesByCluster(def.id);
  const totalPages = Math.max(1, Math.ceil(articles.length / HUB_PAGE_SIZE));
  if (!Number.isInteger(pageNum) || pageNum < 2 || pageNum > totalPages) notFound();
  return <CategoryHubView cluster={def} allClusterArticles={articles} currentPage={pageNum} />;
}
