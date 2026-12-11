import Link from "next/link";
import { type ArticleIndexEntry } from "@/lib/articles";
import { type ClusterDef, HUB_PAGE_SIZE } from "@/lib/site";
import { getClusterAmazonProduct } from "@/lib/amazon";
import AmazonProductCard from "@/components/AmazonProductCard";

interface CategoryHubViewProps {
  cluster: ClusterDef;
  allClusterArticles: ArticleIndexEntry[];
  currentPage: number;
}

export default function CategoryHubView({
  cluster,
  allClusterArticles,
  currentPage,
}: CategoryHubViewProps) {
  // Prioritize transactional with photos first, then remaining transactional, then informational
  const sorted = [...allClusterArticles].sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    if (a.type !== b.type) return a.type === "transactional" ? -1 : 1;
    return a.slug.localeCompare(b.slug);
  });

  const totalPages = Math.max(1, Math.ceil(sorted.length / HUB_PAGE_SIZE));
  const safePage = Math.max(1, Math.min(totalPages, currentPage));
  const start = (safePage - 1) * HUB_PAGE_SIZE;
  const pageItems = sorted.slice(start, start + HUB_PAGE_SIZE);
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);
  const clusterProduct = getClusterAmazonProduct(cluster.id);

  const transCount = allClusterArticles.filter((a) => a.type === "transactional").length;
  const infoCount = allClusterArticles.filter((a) => a.type === "informational").length;

  return (
    <div className="wrap py-12">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-[#4b5e73]">
        <Link href="/" className="hover:text-[#0284c7]">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <span className="font-semibold text-[#0f1b2b]">{cluster.name}</span>
      </nav>

      {/* Hub Hero */}
      <header className="rounded-3xl border border-[#1e3a5f] bg-gradient-to-br from-[#07101c] via-[#0b1624] to-[#13263d] p-7 text-white sm:p-9">
        <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-[#38bdf8]">
          {cluster.badge} · {allClusterArticles.length} Guides ({transCount} Comparisons · {infoCount} Room Guides)
        </span>
        <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          {cluster.name}
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
          {cluster.description}
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5 text-xs">
            <div className="font-bold uppercase tracking-wider text-[#34d399]">Typical Room Fit</div>
            <div className="mt-1 font-mono text-white">{cluster.typicalRoomSpec}</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5 text-xs">
            <div className="font-bold uppercase tracking-wider text-[#38bdf8]">Footprint Spec</div>
            <div className="mt-1 font-mono text-white">{cluster.tableFootprint}</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5 text-xs">
            <div className="font-bold uppercase tracking-wider text-[#fbbf24]">Key Buying Focus</div>
            <div className="mt-1 text-slate-200">{cluster.buyingFocus}</div>
          </div>
        </div>
      </header>

      {/* Top Static Pagination Bar (Direct Links to ALL pages 1..5 => strictly <= 3 clicks from Home) */}
      {totalPages > 1 && (
        <nav
          aria-label="Category hub pages"
          className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#d6dfe8] bg-white px-4 py-3 text-xs"
        >
          <span className="font-semibold text-[#4b5e73]">
            Showing {start + 1}–{Math.min(start + HUB_PAGE_SIZE, sorted.length)} of {sorted.length}{" "}
            guides (Page {safePage} of {totalPages})
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            {pageNumbers.map((p) => {
              const href = p === 1 ? `/category/${cluster.id}/` : `/category/${cluster.id}/page/${p}/`;
              return (
                <Link
                  key={p}
                  href={href}
                  aria-current={p === safePage ? "page" : undefined}
                  className={`rounded-lg px-3 py-1.5 font-bold transition ${
                    p === safePage
                      ? "bg-[#0b1624] text-white"
                      : "border border-[#cbd5e1] bg-[#f8fafc] text-[#0f1b2b] hover:border-[#0284c7] hover:text-[#0369a1]"
                  }`}
                >
                  {p}
                </Link>
              );
            })}
          </div>
        </nav>
      )}

      {/* Contextual Amazon Pick for This Cluster */}
      {safePage === 1 && <AmazonProductCard product={clusterProduct} compact />}

      {/* Articles Grid */}
      <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {pageItems.map((art) => (
          <Link
            key={art.slug}
            href={`/${art.slug}/`}
            className="card spot group flex flex-col overflow-hidden"
          >
            {art.type === "transactional" && art.requiresImage && art.image && (
              <div className="aspect-[3/2] w-full overflow-hidden bg-[#0b1624]">
                <img
                  src={art.image}
                  alt={art.imageAlt || art.title}
                  width={art.imageWidth || 840}
                  height={art.imageHeight || 560}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            )}
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider">
                <span className={art.type === "transactional" ? "text-[#059669]" : "text-[#0369a1]"}>
                  {art.type === "transactional" ? "Buying Comparison" : "Measurement Guide"}
                </span>
                <span className="text-[#64748b]">{art.readTime}</span>
              </div>
              <h2 className="mt-2 font-display text-base font-bold leading-snug text-[#0f1b2b] group-hover:text-[#0284c7]">
                {art.title}
              </h2>
              <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#4b5e73]">
                {art.metaDescription}
              </p>
              <div className="mt-auto pt-3 text-xs font-bold text-[#0369a1]">
                Read full blueprint →
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Bottom Static Pagination Bar */}
      {totalPages > 1 && (
        <nav
          aria-label="Category hub bottom pagination"
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
        >
          {pageNumbers.map((p) => {
            const href = p === 1 ? `/category/${cluster.id}/` : `/category/${cluster.id}/page/${p}/`;
            return (
              <Link
                key={p}
                href={href}
                aria-current={p === safePage ? "page" : undefined}
                className={`rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                  p === safePage
                    ? "bg-[#0b1624] text-white"
                    : "border border-[#cbd5e1] bg-white text-[#0f1b2b] hover:border-[#0284c7]"
                }`}
              >
                Page {p}
              </Link>
            );
          })}
        </nav>
      )}
    </div>
  );
}
