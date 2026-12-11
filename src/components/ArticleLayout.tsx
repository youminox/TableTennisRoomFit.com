import Link from "next/link";
import {
  type ArticleData,
  type ArticleIndexEntry,
  slugifyHeading,
} from "@/lib/articles";
import { getClusterAmazonProduct } from "@/lib/amazon";
import { getClusterById, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import AmazonButton from "@/components/AmazonButton";
import AmazonProductCard from "@/components/AmazonProductCard";
import ReadingProgress from "@/components/ReadingProgress";

interface ArticleLayoutProps {
  article: ArticleData;
  relatedArticles: ArticleIndexEntry[];
}

export default function ArticleLayout({ article, relatedArticles }: ArticleLayoutProps) {
  const cluster = getClusterById(article.cluster);
  const clusterName = cluster?.name || "Table Tennis Room Fit";
  const clusterProduct = getClusterAmazonProduct(article.cluster);
  const isTransactional = article.type === "transactional";
  const hasRealPhoto = Boolean(isTransactional && article.requiresImage && article.image);
  const canonicalUrl = `${SITE_URL}/${article.slug}/`;

  const tocItems: { id: string; label: string }[] = [];
  if (isTransactional && article.comparisonTable) {
    tocItems.push({ id: "quick-comparison", label: "Quick Room-Fit & Spec Comparison" });
  }
  if (isTransactional && article.products && article.products.length > 0) {
    tocItems.push({ id: "product-evaluations", label: "Hands-On Table & Gear Evaluations" });
  }
  for (const sec of article.sections) {
    const id = sec.id || slugifyHeading(sec.heading);
    tocItems.push({ id, label: sec.heading });
  }
  if (isTransactional && article.buyersGuide) {
    tocItems.push({ id: "buyers-guide", label: article.buyersGuide.heading });
  }
  if (article.faqs && article.faqs.length > 0) {
    tocItems.push({ id: "faqs", label: "Frequently Asked Questions" });
  }

  // Clean, spam-free JSON-LD (STRICTLY NO fabricated AggregateRating)
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: clusterName,
        item: `${SITE_URL}/category/${article.cluster}/`,
      },
      { "@type": "ListItem", position: 3, name: article.title, item: canonicalUrl },
    ],
  };

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    mainEntityOfPage: canonicalUrl,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      "@type": "Organization",
      name: `${SITE_NAME} Room Sizing & Gear Editorial Team`,
      url: `${SITE_URL}/about/`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_DOMAIN,
      url: `${SITE_URL}/`,
    },
    ...(hasRealPhoto && article.image ? { image: [`${SITE_URL}${article.image}`] } : {}),
  };

  const faqJsonLd =
    article.faqs && article.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.answer,
            },
          })),
        }
      : null;

  const itemListJsonLd =
    isTransactional && article.products && article.products.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: article.title,
          itemListElement: article.products.map((p, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: p.name,
            description: p.bestFor,
          })),
        }
      : null;

  return (
    <>
      <ReadingProgress />
      <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
        />
        {faqJsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
          />
        )}
        {itemListJsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
          />
        )}

        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-[#4b5e73]">
          <Link href="/" className="hover:text-[#0284c7]">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href={`/category/${article.cluster}/`} className="hover:text-[#0284c7]">
            {cluster?.shortName || clusterName}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-[#0f1b2b]">{article.title}</span>
        </nav>

        {/* Affiliate Transparency Notice Near Top */}
        <div className="mb-6 rounded-xl border border-[#d6dfe8] bg-white px-4 py-2.5 text-xs text-[#4b5e73]">
          <strong className="text-[#0f1b2b]">Reader Transparency &amp; Affiliate Disclosure:</strong>{" "}
          {SITE_DOMAIN} calculates clearances from ITTF 9&apos;×5&apos; table dimensions, 6&quot; net
          overhangs, and real home room layouts. Buying via our Amazon links may earn a small
          commission at no extra cost to you.{" "}
          <Link href="/about/#methodology" className="font-semibold text-[#0369a1] underline">
            How we measure &amp; evaluate tables
          </Link>
          .
        </div>

        {/* TEMPLATE HEADER: Variant A (Verified <100 KB Photo) vs Variant B (Court Blueprint Typographic — ZERO img tags) */}
        <header
          className={`rounded-3xl border p-6 sm:p-8 ${
            hasRealPhoto
              ? "border-[#d6dfe8] bg-white shadow-sm"
              : "border-[#1e3a5f] bg-gradient-to-br from-[#07101c] via-[#0b1624] to-[#13263d] text-white shadow-md"
          }`}
        >
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <Link
              href={`/category/${article.cluster}/`}
              className={`rounded-full px-3 py-1 transition-colors ${
                hasRealPhoto
                  ? "bg-[#e0f2fe] text-[#0369a1] hover:bg-[#bae6fd]"
                  : "bg-white/10 text-[#38bdf8] hover:bg-white/20"
              }`}
            >
              {cluster?.shortName || clusterName}
            </Link>
            <span
              className={`rounded-full px-3 py-1 ${
                hasRealPhoto
                  ? "bg-[#d1fae5] text-[#065f46]"
                  : "bg-[#10b981]/20 text-[#6ee7b7]"
              }`}
            >
              {isTransactional ? "Buying Comparison & Room Fit" : "Room Measurement & Clearance Guide"}
            </span>
            <span className={hasRealPhoto ? "text-[#4b5e73]" : "text-slate-300"}>
              Updated {article.updatedAt} · {article.readTime}
            </span>
          </div>

          <h1
            className={`mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl ${
              hasRealPhoto ? "text-[#0f1b2b]" : "text-white"
            }`}
          >
            {article.title}
          </h1>

          {/* Room Clearance Spec Strip */}
          {article.roomSpecBadge && (
            <div
              className={`mt-5 grid gap-2.5 rounded-2xl border p-4 text-xs sm:grid-cols-3 ${
                hasRealPhoto
                  ? "border-[#d6dfe8] bg-[#f7f8fa] text-[#0f1b2b]"
                  : "border-white/15 bg-white/8 text-slate-100"
              }`}
            >
              <div>
                <div
                  className={`text-[10px] font-bold uppercase tracking-wider ${
                    hasRealPhoto ? "text-[#0369a1]" : "text-[#38bdf8]"
                  }`}
                >
                  Target Space
                </div>
                <div className="mt-0.5 font-semibold">{article.roomSpecBadge.targetRoom}</div>
              </div>
              <div>
                <div
                  className={`text-[10px] font-bold uppercase tracking-wider ${
                    hasRealPhoto ? "text-[#059669]" : "text-[#34d399]"
                  }`}
                >
                  Minimum Room Size
                </div>
                <div className="mt-0.5 font-mono text-[11px] font-semibold">
                  {article.roomSpecBadge.minRoomSize}
                </div>
              </div>
              <div>
                <div
                  className={`text-[10px] font-bold uppercase tracking-wider ${
                    hasRealPhoto ? "text-[#b45309]" : "text-[#fbbf24]"
                  }`}
                >
                  Table Footprint
                </div>
                <div className="mt-0.5 font-mono text-[11px] font-semibold">
                  {article.roomSpecBadge.tableFootprint}
                </div>
              </div>
            </div>
          )}

          {/* STRICTLY renders <img> ONLY on the exact 20 flagship transactional articles with verified local <100 KB WebP */}
          {hasRealPhoto && article.image && (
            <figure className="mt-6 overflow-hidden rounded-2xl border border-[#d6dfe8] bg-[#0b1624]">
              <img
                src={article.image}
                alt={article.imageAlt || article.title}
                width={article.imageWidth || 840}
                height={article.imageHeight || 560}
                decoding="async"
                className="h-auto w-full object-cover"
              />
            </figure>
          )}
        </header>

        {/* Quick Verdict / Featured Snippet Direct Answer (First 50–60 words) */}
        <section className="mt-7 rounded-2xl border border-[#bae6fd] bg-[#f0f9ff] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-display text-xs font-extrabold uppercase tracking-wider text-[#0369a1]">
              {isTransactional ? "Quick Buying Verdict" : "Key Takeaway & Direct Answer"}
            </span>
            <Link
              href="/planner/"
              className="text-xs font-bold text-[#0369a1] underline hover:text-[#0b1624]"
            >
              Test in Room Drawing Planner →
            </Link>
          </div>
          <p className="mt-2.5 text-sm leading-relaxed text-[#0f1b2b] sm:text-base">
            {article.directAnswer}
          </p>
        </section>

        {/* Table of Contents (Jump Links) */}
        {tocItems.length > 0 && (
          <nav
            aria-label="Table of contents"
            className="mt-6 rounded-2xl border border-[#d6dfe8] bg-white p-5"
          >
            <p className="font-display text-xs font-extrabold uppercase tracking-wider text-[#4b5e73]">
              In This Guide
            </p>
            <ol className="mt-2.5 grid gap-1.5 text-xs font-semibold text-[#0369a1] sm:grid-cols-2">
              {tocItems.map((item, idx) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="hover:underline">
                    {idx + 1}. {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {/* Transactional Above-the-Fold Quick Comparison Table */}
        {isTransactional && article.comparisonTable && (
          <section id="quick-comparison" className="mt-8 scroll-mt-24">
            <h2 className="font-display text-2xl font-extrabold text-[#0f1b2b]">
              Quick Room-Fit &amp; Spec Comparison
            </h2>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-[#d6dfe8] bg-white shadow-sm">
              <table className="w-full min-w-[580px] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#0b1624] text-white">
                    {article.comparisonTable.headers.map((h) => (
                      <th key={h} className="px-4 py-3 font-display font-bold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2e8f0]">
                  {article.comparisonTable.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-[#f8fafc]">
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-4 py-3 ${
                            cIdx === 0 ? "font-bold text-[#0f1b2b]" : "text-[#334155]"
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Transactional Concrete Product Evaluations (4–6 products) */}
        {isTransactional && article.products && article.products.length > 0 && (
          <section id="product-evaluations" className="mt-10 scroll-mt-24 space-y-6">
            <h2 className="font-display text-2xl font-extrabold text-[#0f1b2b]">
              Detailed Table &amp; Equipment Evaluations
            </h2>
            {article.products.map((prod, idx) => (
              <div
                key={prod.name}
                className="card spot overflow-hidden border-[#cbd5e1] bg-white p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#0b1624] px-2.5 py-0.5 font-mono text-xs font-bold text-white">
                      #{idx + 1}
                    </span>
                    {prod.badge && (
                      <span className="rounded-full bg-[#e0f2fe] px-3 py-0.5 text-xs font-bold text-[#0369a1]">
                        {prod.badge}
                      </span>
                    )}
                    <span className="rounded-full bg-[#d1fae5] px-2.5 py-0.5 text-xs font-semibold text-[#065f46]">
                      {prod.fitTier}
                    </span>
                  </div>
                  {prod.priceRange && (
                    <span className="font-mono text-xs font-bold text-[#0f1b2b]">
                      {prod.priceRange}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-display text-xl font-extrabold text-[#0f1b2b]">
                  {prod.name}
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#0369a1]">
                  Best For: {prod.bestFor} · Min Room: {prod.minRoomDims}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#334155]">{prod.analysis}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {prod.keySpecs.map((spec) => (
                    <span
                      key={spec}
                      className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#0f1b2b]"
                    >
                      {spec}
                    </span>
                  ))}
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#d1fae5] bg-[#ecfdf5]/70 p-3.5">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#065f46]">
                      Pros
                    </p>
                    <ul className="mt-2 space-y-1 text-xs text-[#064e3b]">
                      {prod.pros.map((p) => (
                        <li key={p}>+ {p}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl border border-[#fecdd3] bg-[#fff1f2]/70 p-3.5">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#9f1239]">
                      Cons
                    </p>
                    <ul className="mt-2 space-y-1 text-xs text-[#881337]">
                      {prod.cons.map((c) => (
                        <li key={c}>− {c}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#e2e8f0] pt-4">
                  <AmazonButton
                    queryUS={prod.queryUS}
                    queryES={prod.queryES}
                    asinUS={prod.asinUS}
                    asinES={prod.asinES}
                    label="Check Availability on Amazon"
                    showRegionHint
                  />
                  <span className="text-[11px] text-[#64748b]">
                    Affiliate link (Amazon US / ES)
                  </span>
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Body Sections (Both Informational & Transactional) */}
        <div className="mt-9 space-y-8">
          {article.sections.map((sec, idx) => {
            const secId = sec.id || slugifyHeading(sec.heading);
            return (
              <section key={secId} id={secId} className="scroll-mt-24">
                <h2 className="font-display text-2xl font-extrabold text-[#0f1b2b]">
                  {sec.heading}
                </h2>
                <div className="mt-3 space-y-3.5 text-sm leading-relaxed text-[#334155] sm:text-[15px]">
                  {sec.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>

                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2 rounded-2xl border border-[#e2e8f0] bg-white p-4 text-sm text-[#1e293b]">
                    {sec.bullets.map((b, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5">
                        <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#0284c7]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {sec.table && (
                  <div className="mt-5 overflow-x-auto rounded-2xl border border-[#d6dfe8] bg-white shadow-sm">
                    <table className="w-full min-w-[520px] border-collapse text-left text-xs sm:text-sm">
                      {sec.table.caption && (
                        <caption className="bg-[#f8fafc] px-4 py-2 text-left text-xs font-bold text-[#4b5e73]">
                          {sec.table.caption}
                        </caption>
                      )}
                      <thead>
                        <tr className="bg-[#0b1624] text-white">
                          {sec.table.headers.map((h) => (
                            <th key={h} className="px-4 py-2.5 font-display font-bold">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#e2e8f0]">
                        {sec.table.rows.map((r, rIdx) => (
                          <tr key={rIdx} className="hover:bg-[#f8fafc]">
                            {r.map((c, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-2.5 ${
                                  cIdx === 0 ? "font-semibold text-[#0f1b2b]" : "text-[#334155]"
                                }`}
                              >
                                {c}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {sec.callout && (
                  <div className="mt-4 rounded-2xl border border-[#fde68a] bg-[#fffbeb] p-4 text-xs leading-relaxed text-[#78350f] sm:text-sm">
                    <strong className="font-display uppercase tracking-wider text-[#92400e]">
                      {sec.callout.label}:
                    </strong>{" "}
                    {sec.callout.text}
                  </div>
                )}

                {/* Contextual Amazon Card mid-article on Informational pages (guarantees >= 1 Amazon card on 100% of pages) */}
                {!isTransactional && idx === 1 && <AmazonProductCard product={clusterProduct} />}
              </section>
            );
          })}
        </div>

        {/* Transactional Buyer's Guide Section */}
        {isTransactional && article.buyersGuide && (
          <section
            id="buyers-guide"
            className="mt-10 scroll-mt-24 rounded-3xl border border-[#d6dfe8] bg-white p-6 sm:p-7"
          >
            <h2 className="font-display text-2xl font-extrabold text-[#0f1b2b]">
              {article.buyersGuide.heading}
            </h2>
            <div className="mt-3 space-y-3.5 text-sm leading-relaxed text-[#334155] sm:text-[15px]">
              {article.buyersGuide.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </section>
        )}

        {/* Fallback Amazon Product Card if Informational had < 2 sections */}
        {!isTransactional && article.sections.length < 2 && (
          <AmazonProductCard product={clusterProduct} />
        )}

        {/* FAQs Accordion */}
        {article.faqs && article.faqs.length > 0 && (
          <section id="faqs" className="mt-10 scroll-mt-24">
            <h2 className="font-display text-2xl font-extrabold text-[#0f1b2b]">
              Frequently Asked Questions
            </h2>
            <div className="mt-4 space-y-3">
              {article.faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-2xl border border-[#d6dfe8] bg-white p-4 sm:p-5"
                >
                  <summary className="cursor-pointer list-none font-display text-sm font-bold text-[#0f1b2b] sm:text-base">
                    <span className="flex items-center justify-between gap-3">
                      <span>{faq.question}</span>
                      <span className="text-[#0284c7] transition-transform group-open:rotate-45">
                        +
                      </span>
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[#4b5e73]">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* E-E-A-T Editorial Author & Methodology Box */}
        <section className="mt-10 rounded-2xl border border-[#d6dfe8] bg-[#f8fafc] p-5">
          <p className="font-display text-xs font-extrabold uppercase tracking-wider text-[#0369a1]">
            Editorial Review &amp; Clearance Methodology
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-[#4b5e73]">
            Prepared by the <strong className="text-[#0f1b2b]">{SITE_NAME} Editorial Team</strong>{" "}
            using ITTF regulation table geometry (274 × 152.5 × 76 cm), verified 6-inch net post
            overhangs, folded storage profiles, and residential obstacle clearances.{" "}
            <Link href="/about/" className="font-semibold text-[#0369a1] underline">
              Read our full evaluation methodology
            </Link>
            .
          </p>
        </section>

        {/* Related Cluster Guides (Zero Orphan Interlinking) */}
        {relatedArticles.length > 0 && (
          <section className="mt-10 border-t border-[#d6dfe8] pt-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-xl font-extrabold text-[#0f1b2b]">
                Related {cluster?.shortName || "Room Fit"} Guides
              </h2>
              <Link
                href={`/category/${article.cluster}/`}
                className="text-xs font-bold text-[#0369a1] hover:underline"
              >
                View full {cluster?.shortName} hub →
              </Link>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/${rel.slug}/`}
                  className="card spot flex flex-col p-4"
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#0369a1]">
                    {rel.type === "transactional" ? "Buying Comparison" : "Measurement Guide"}
                  </span>
                  <h3 className="mt-1 font-display text-sm font-bold text-[#0f1b2b]">
                    {rel.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs text-[#4b5e73]">
                    {rel.metaDescription}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
