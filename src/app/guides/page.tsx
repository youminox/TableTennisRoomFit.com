import type { Metadata } from "next";
import Link from "next/link";
import { getAllArticleIndex } from "@/lib/articles";
import { CLUSTERS, GUIDES_PER_PAGE, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "All Ping-Pong Room Fit Guides & Table Buying Comparisons",
  description:
    "Browse all 2,500 ping-pong room sizing guides, obstacle clearance blueprints, and table/net buying comparisons organized across 10 thematic silos.",
  alternates: { canonical: `${SITE_URL}/guides/` },
};

export default function GuidesIndexPage() {
  const all = getAllArticleIndex();
  const totalPages = Math.max(1, Math.ceil(all.length / GUIDES_PER_PAGE));
  const items = all.slice(0, GUIDES_PER_PAGE);

  return (
    <div className="wrap py-12">
      <header className="max-w-3xl">
        <span className="eyebrow">Complete Editorial Index</span>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-[#0f1b2b] sm:text-4xl">
          All {all.length.toLocaleString()} Ping-Pong Room Fit &amp; Table Guides
        </h1>
        <p className="mt-3 text-sm text-[#4b5e73]">
          Jump straight into any of our 10 specialized room-fit silos below or browse our paginated
          directory.
        </p>
      </header>

      <div className="mt-6 flex flex-wrap gap-2">
        {CLUSTERS.map((c) => (
          <Link
            key={c.id}
            href={`/category/${c.id}/`}
            className="rounded-full border border-[#cbd5e1] bg-white px-3.5 py-1.5 text-xs font-bold text-[#0f1b2b] transition hover:border-[#0284c7] hover:text-[#0369a1]"
          >
            {c.shortName}
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((art) => (
          <Link key={art.slug} href={`/${art.slug}/`} className="card spot flex flex-col p-4">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#0369a1]">
              {art.type === "transactional" ? "Buying Comparison" : "Room Measurement Guide"}
            </span>
            <h2 className="mt-1.5 font-display text-base font-bold text-[#0f1b2b]">{art.title}</h2>
            <p className="mt-1.5 line-clamp-2 text-xs text-[#4b5e73]">{art.metaDescription}</p>
          </Link>
        ))}
      </div>

      {totalPages > 1 && (
        <nav aria-label="Guides pagination" className="mt-8 flex flex-wrap justify-center gap-2">
          <span className="rounded-lg bg-[#0b1624] px-3 py-1.5 text-xs font-bold text-white">1</span>
          {Array.from({ length: Math.min(10, totalPages - 1) }, (_, i) => i + 2).map((p) => (
            <Link
              key={p}
              href={`/guides/page/${p}/`}
              className="rounded-lg border border-[#cbd5e1] bg-white px-3 py-1.5 text-xs font-bold text-[#0f1b2b] hover:border-[#0284c7]"
            >
              {p}
            </Link>
          ))}
          {totalPages > 11 && (
            <Link
              href={`/guides/page/${totalPages}/`}
              className="rounded-lg border border-[#cbd5e1] bg-white px-3 py-1.5 text-xs font-bold text-[#0f1b2b] hover:border-[#0284c7]"
            >
              Last ({totalPages})
            </Link>
          )}
        </nav>
      )}
    </div>
  );
}
