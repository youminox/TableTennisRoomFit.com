import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllArticleIndex } from "@/lib/articles";
import { GUIDES_PER_PAGE, SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  const total = getAllArticleIndex().length;
  const pages = Math.max(1, Math.ceil(total / GUIDES_PER_PAGE));
  const list: { page: string }[] = [];
  for (let p = 2; p <= pages; p++) list.push({ page: String(p) });
  return list;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  const pageNum = Number(page) || 2;
  return {
    title: `All Ping-Pong Room Fit Guides — Page ${pageNum}`,
    description: `Browse page ${pageNum} of our complete TableTennisRoomFit.com room sizing blueprints and table comparisons.`,
    alternates: { canonical: `${SITE_URL}/guides/page/${pageNum}/` },
  };
}

export default async function GuidesPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const pageNum = Number(page);
  const all = getAllArticleIndex();
  const totalPages = Math.max(1, Math.ceil(all.length / GUIDES_PER_PAGE));
  if (!Number.isInteger(pageNum) || pageNum < 2 || pageNum > totalPages) notFound();

  const start = (pageNum - 1) * GUIDES_PER_PAGE;
  const items = all.slice(start, start + GUIDES_PER_PAGE);

  return (
    <div className="wrap py-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="eyebrow">Guides Directory · Page {pageNum} of {totalPages}</span>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-[#0f1b2b]">
            Ping-Pong Room Fit &amp; Table Guides (Page {pageNum})
          </h1>
        </div>
        <Link href="/guides/" className="btn btn-ghost text-xs">
          ← Back to Page 1
        </Link>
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

      <nav aria-label="Guides pagination" className="mt-8 flex flex-wrap justify-center gap-2">
        <Link
          href={pageNum === 2 ? "/guides/" : `/guides/page/${pageNum - 1}/`}
          className="rounded-lg border border-[#cbd5e1] bg-white px-3.5 py-1.5 text-xs font-bold text-[#0f1b2b] hover:border-[#0284c7]"
        >
          ← Previous
        </Link>
        <span className="rounded-lg bg-[#0b1624] px-3.5 py-1.5 text-xs font-bold text-white">
          Page {pageNum} / {totalPages}
        </span>
        {pageNum < totalPages && (
          <Link
            href={`/guides/page/${pageNum + 1}/`}
            className="rounded-lg border border-[#cbd5e1] bg-white px-3.5 py-1.5 text-xs font-bold text-[#0f1b2b] hover:border-[#0284c7]"
          >
            Next →
          </Link>
        )}
      </nav>
    </div>
  );
}
