import { getAllArticleIndex } from "@/lib/articles";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const CHUNK_SIZE = 500;

export async function GET() {
  const totalArticles = getAllArticleIndex().length;
  const articleChunks = Math.max(1, Math.ceil(totalArticles / CHUNK_SIZE));
  const now = new Date().toISOString();

  const entries: string[] = [
    `<sitemap><loc>${SITE_URL}/sitemaps/core/</loc><lastmod>${now}</lastmod></sitemap>`,
  ];
  for (let i = 1; i <= articleChunks; i++) {
    entries.push(
      `<sitemap><loc>${SITE_URL}/sitemaps/articles-${i}/</loc><lastmod>${now}</lastmod></sitemap>`
    );
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join("\n")}
</sitemapindex>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
