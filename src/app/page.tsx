import Link from "next/link";
import RoomFitPlanner from "@/components/RoomFitPlanner";
import SpaceModeComparer from "@/components/SpaceModeComparer";
import SplitHeading from "@/components/SplitHeading";
import AmazonProductCard from "@/components/AmazonProductCard";
import { TABLE_TENNIS_CATALOG } from "@/lib/amazon";
import {
  getAllArticleIndex,
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

const TICKER_ROW_1 = [
  "ITTF Regulation Table · 9'0\" × 5'0\" (274 × 152.5 cm)",
  "Net Post Overhang · +6\" Each Side (6'0\" Total Span)",
  "Family Minimum Room · 16' × 11' (3.5'–4' Baseline Runback)",
  "Club Rally Clearance · 19' × 12' (5'–6' Behind Both Ends)",
  "Midsize Compact Fit · 7' × 3.5' Fits 13' × 9.5' Rooms",
  "Nested 2-Piece Storage · Folds Under 24\" Deep Against Wall",
  "Basement Stair Delivery · 2 Separate Halves Clear 32\" Doors",
  "Ceiling Lob Clearance · 8'0\" Min · 9'0\"+ Ideal",
];

const TICKER_ROW_2 = [
  "Interactive Door-Swing & Column Blueprint Drawer",
  "1-Car & 2-Car Garage Rollaway Clearance Math",
  "Finished Basement Lally Post Offset Planning",
  "Pool-Table & Dining Conversion Top Fit Guides",
  "15mm vs 19mm vs 25mm Indoor Tabletop Bounce",
  "Weatherproof 6mm ACP Outdoor Patio Tables",
  "Exact Rear Runback & Lateral Side-Swing Readouts",
];

const HOME_FAQS = [
  {
    q: "How much space does a regulation 9x5 ping-pong table actually need?",
    a: "An official ITTF regulation table measures 9 feet long by 5 feet wide (274 × 152.5 cm), plus 6 inches of net-post overhang on each side (6 feet total width at the net). For comfortable family play, target at least 3.5 to 4.5 feet behind each baseline and 3 feet on each side—putting your practical family room size at 16' × 11' to 18' × 12'. Club players who step back for topspin rallies need 19' × 12' to 24' × 14'.",
  },
  {
    q: "Should I buy a regulation 9ft, midsize 7ft, or 6ft compact ping-pong table?",
    a: "Choose a regulation 9' × 5' folding table whenever your clear floor rectangle (after subtracting door swings, support posts, and furniture) is at least 15' × 10'. If your room measures 12' × 9' to 14' × 10', stepping down to a 7' × 3.5' midsize or 6' × 3' compact table gives you real forehand and backhand swing room instead of hitting drywall on every rally.",
  },
  {
    q: "How do I fit a ping-pong table in a basement with support columns or narrow stairs?",
    a: "First, buy a two-piece table with independent wheel-mounted halves rather than a heavy single-piece center-fold frame—each 54\" × 60\" half turns cleanly through 32-inch basement doors and L-shaped stair landings. Second, use our interactive blueprint planner above to shift the table laterally off-center so any Lally support column sits outside your dominant forehand swing arc.",
  },
  {
    q: "Can a full-size ping-pong table fit inside a 1-car or 2-car garage alongside a car?",
    a: "Yes—in a typical 20' × 22' two-car garage, pulling one vehicle outside frees a 12' × 20' bay that comfortably hosts a 9' × 5' table. When finished playing, two-piece rollaway halves nest upright against the wall in 18 to 24 inches of depth so both cars park back inside cleanly.",
  },
];

export default function HomePage() {
  const allArticles = getAllArticleIndex();
  // STRICT RULE: ONLY transactional articles with verified local .webp < 100 KB images
  const photoComparisons = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfo = getFeaturedInformationalArticles(6);

  const clusterCounts = new Map<string, { trans: number; info: number }>();
  for (const a of allArticles) {
    const cur = clusterCounts.get(a.cluster) || { trans: 0, info: 0 };
    if (a.type === "transactional") cur.trans++;
    else cur.info++;
    clusterCounts.set(a.cluster, cur);
  }

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_DOMAIN,
    url: `${SITE_URL}/`,
    description:
      "Draw your garage, basement, or game room with doors, support columns, and furniture to see exact table tennis clearances and choose the right folding, compact, or regulation table.",
  };

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    email: LEGAL_OWNER.email,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* 1. HERO AURORA + INTERACTIVE ROOM DRAWING PLANNER (prunex1.com 60fps Engine) */}
      <section className="hero pb-16 pt-12 sm:pt-16">
        <div className="hero-aurora" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />

        <div className="wrap">
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold text-[#bae6fd]">
              <span className="h-2 w-2 rounded-full bg-[#10b981]" />
              Interactive Ping-Pong Room Size &amp; Obstacle Clearance Planner · Ft/In &amp; Metric
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              How Much Space Does a{" "}
              <span className="text-gradient">Ping-Pong Table Really Need?</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Draw your garage, basement, or game room—place doors, support columns, and
              furniture—to verify exact behind-baseline and side swing space before choosing a
              standard 9×5, compact 7ft, or folding table.
            </p>
          </div>

          <div className="mt-9">
            <RoomFitPlanner />
          </div>

          {/* Key Metrics Strip */}
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { stat: "1,000 Reviews", label: "Table, Net & Gear Comparisons" },
              { stat: "1,500 Guides", label: "Room Sizes & Obstacle Blueprints" },
              { stat: "9×5 & 7ft", label: "Regulation, Compact & Folded Math" },
              { stat: "10 Silos", label: "Garages, Basements, Patios & Storage" },
            ].map((m) => (
              <div
                key={m.label}
                data-reveal
                className="rounded-2xl border border-white/12 bg-white/8 p-4 text-center"
              >
                <div className="font-display text-2xl font-extrabold text-white">{m.stat}</div>
                <div className="mt-1 text-xs font-medium text-slate-300">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. DUAL COUNTER-SCROLLING MARQUEE RIBBON (Adapted directly from prunex1.com) */}
      <div className="border-b border-[#d6dfe8] bg-white py-5">
        <div className="marquee">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track font-display text-base font-bold text-[#0f1b2b]/85"
              aria-hidden={k === 1}
            >
              {TICKER_ROW_1.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-2.5 w-2.5 rotate-45 rounded-[2px] bg-gradient-to-br from-[#10b981] to-[#0284c7]" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="marquee reverse mt-3" aria-hidden="true">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track text-xs font-semibold uppercase tracking-[0.14em] text-[#0369a1]"
            >
              {TICKER_ROW_2.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#f59e0b]" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. MANDATORY HOME VISUAL SECTION: EXCLUSIVELY THE 20 TRANSACTIONAL ARTICLES WITH VERIFIED <100 KB WEBP PHOTOS */}
      {photoComparisons.length > 0 && (
        <section id="featured-comparisons" className="wrap py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow">Featured Room-Fit Buying Comparisons</span>
              <SplitHeading
                text="Top Ping-Pong Tables, Nets & Space Gear"
                accent={{ text: "Verified for Real Rooms", className: "text-[#0284c7]" }}
                className="mt-2 font-display text-3xl font-extrabold text-[#0f1b2b] sm:text-4xl"
              />
              <p className="mt-2 max-w-2xl text-sm text-[#4b5e73]">
                Our flagship visual comparisons across indoor folding tables, small-room compacts,
                garage rollaways, basement 2-piece models, pool conversion tops, and nets—each
                matched to exact floor clearance.
              </p>
            </div>
            <Link href="/guides/" data-magnetic className="btn btn-ghost text-xs">
              Browse All 1,000 Buying Guides →
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {photoComparisons.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.slug}/`}
                data-reveal
                className="card spot group flex flex-col overflow-hidden"
              >
                <div className="aspect-[3/2] w-full overflow-hidden bg-[#0b1624]">
                  <img
                    src={art.image!}
                    alt={art.imageAlt || art.title}
                    width={art.imageWidth || 840}
                    height={art.imageHeight || 560}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#059669]">
                    ✓ Room-Fit Verified Comparison
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-bold leading-snug text-[#0f1b2b] group-hover:text-[#0284c7]">
                    {art.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#4b5e73]">
                    {art.metaDescription}
                  </p>
                  <div className="mt-auto pt-3 text-xs font-bold text-[#0f1b2b] group-hover:text-[#0284c7]">
                    See specs &amp; room clearances →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 4. INTERACTIVE OPEN PLAY VS FOLDED STORAGE COMPARER (prunex1.com Retention Section) */}
      <SpaceModeComparer />

      {/* 5. 10 THEMATIC SEO SILOS (1-Click Hub Entry => 100% of 2,500 URLs <= 3 Clicks from Home) */}
      <section className="wrap py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="eyebrow">10 Complete Room-Fit &amp; Gear Silos</span>
            <SplitHeading
              text="Explore Every Space, Table Format &"
              accent={{ text: "Clearance Category", className: "text-[#0284c7]" }}
              className="mt-2 font-display text-3xl font-extrabold text-[#0f1b2b] sm:text-4xl"
            />
          </div>
          <Link href="/planner/" data-magnetic className="btn btn-primary shine text-xs">
            Open Full Room Blueprint Planner →
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {CLUSTERS.map((c, idx) => {
            const counts = clusterCounts.get(c.id) || { trans: 0, info: 0 };
            return (
              <Link
                key={c.id}
                href={`/category/${c.id}/`}
                data-reveal
                data-reveal-delay={String(idx % 4)}
                className="card spot flex flex-col p-5"
              >
                <span className="self-start rounded-full bg-[#e0f2fe] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0369a1]">
                  {c.badge}
                </span>
                <h3 className="mt-2.5 font-display text-base font-extrabold text-[#0f1b2b]">
                  {c.shortName}
                </h3>
                <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-[#4b5e73]">
                  {c.description}
                </p>
                <div className="mt-auto border-t border-[#e2e8f0] pt-3 text-[11px] font-semibold text-[#0369a1]">
                  {counts.trans + counts.info} guides ({counts.trans} reviews · {counts.info} how-to)
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 6. RECOMMENDED HIGH-CONVERSION TABLES FOR EVERY SPACE */}
      <section className="border-y border-[#d6dfe8] bg-white py-16">
        <div className="wrap">
          <span className="eyebrow">Editor&apos;s Room-Matched Picks</span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-[#0f1b2b]">
            Top Tables by Space Profile
          </h2>
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <AmazonProductCard product={TABLE_TENNIS_CATALOG.JOOLA_INSIDE_15} />
            <AmazonProductCard product={TABLE_TENNIS_CATALOG.JOOLA_MIDSIZE_COMPACT} />
          </div>
        </div>
      </section>

      {/* 7. LATEST MEASUREMENT & ROOM-SIZING GUIDES */}
      {featuredInfo.length > 0 && (
        <section className="wrap py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow">Step-by-Step Room Measurement Guides</span>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[#0f1b2b]">
                Measure Walls, Columns, Doors &amp; Storage Depth
              </h2>
            </div>
            <Link href="/guides/" className="text-xs font-bold text-[#0369a1] hover:underline">
              Explore all 1,500 measurement guides →
            </Link>
          </div>
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredInfo.map((art) => (
              <Link key={art.slug} href={`/${art.slug}/`} className="card spot flex flex-col p-5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#0369a1]">
                  Measurement &amp; Space Guide · {art.readTime}
                </span>
                <h3 className="mt-2 font-display text-base font-bold text-[#0f1b2b]">
                  {art.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#4b5e73]">
                  {art.metaDescription}
                </p>
                <div className="mt-auto pt-3 text-xs font-bold text-[#0369a1]">Read guide →</div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 8. HOME FAQs */}
      <section className="border-t border-[#d6dfe8] bg-white py-16">
        <div className="wrap max-w-4xl">
          <span className="eyebrow">Quick Clearance Answers</span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-[#0f1b2b]">
            Frequently Asked Questions About Ping-Pong Room Sizing
          </h2>
          <div className="mt-6 space-y-3">
            {HOME_FAQS.map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-[#d6dfe8] bg-[#f7f8fa] p-5"
              >
                <summary className="cursor-pointer list-none font-display text-base font-bold text-[#0f1b2b]">
                  <span className="flex items-center justify-between gap-3">
                    <span>{f.q}</span>
                    <span className="text-[#0284c7] transition-transform group-open:rotate-45">
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[#4b5e73]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
