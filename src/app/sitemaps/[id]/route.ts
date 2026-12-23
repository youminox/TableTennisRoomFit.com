import { getAllArticleIndex, getArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, HUB_PAGE_SIZE, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const CHUNK_SIZE = 500;

export function generateStaticParams() {
  const total = getAllArticleIndex().length;
  const chunks = Math.max(1, Math.ceil(total / CHUNK_SIZE));
  const params: { id: string }[] = [{ id: "core" }];
  for (let i = 1; i <= chunks; i++) {
    params.push({ id: `articles-${i}` });
  }
  return params;
}

function urlNode(loc: string, lastmod: string, priority: string) {
  return `<url><loc>${loc}</loc><lastmod>${lastmod}</lastmod><priority>${priority}</priority></url>`;
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const now = new Date().toISOString().slice(0, 10);
  const urls: string[] = [];

  if (id === "core") {
    const corePaths: [string, string][] = [
      ["/", "1.0"],
      ["/planner/", "0.95"],
      ["/guides/", "0.90"],
      ["/about/", "0.70"],
      ["/carlos-eden-lingan-borja/", "0.70"],
      ["/affiliate-disclosure/", "0.50"],
      ["/privacy-policy/", "0.40"],
      ["/terms-of-service/", "0.40"],
      ["/contact/", "0.50"],
    ];
    for (const [p, pri] of corePaths) {
      urls.push(urlNode(`${SITE_URL}${p}`, now, pri));
    }
    for (const c of CLUSTERS) {
      urls.push(urlNode(`${SITE_URL}/category/${c.id}/`, now, "0.85"));
      const total = getArticlesByCluster(c.id).length;
      const pages = Math.max(1, Math.ceil(total / HUB_PAGE_SIZE));
      for (let p = 2; p <= pages; p++) {
        urls.push(urlNode(`${SITE_URL}/category/${c.id}/page/${p}/`, now, "0.65"));
      }
    }
  } else if (id.startsWith("articles-")) {
    const num = Number(id.replace("articles-", "")) || 1;
    const all = getAllArticleIndex();
    const slice = all.slice((num - 1) * CHUNK_SIZE, num * CHUNK_SIZE);
    for (const a of slice) {
      const pri = a.requiresImage ? "0.95" : a.type === "transactional" ? "0.85" : "0.75";
      urls.push(urlNode(`${SITE_URL}/${a.slug}/`, a.updatedAt || now, pri));
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
