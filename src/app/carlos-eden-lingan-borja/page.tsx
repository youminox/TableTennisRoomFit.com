import type { Metadata } from "next";
import Link from "next/link";
import { SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

const CANONICAL_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: `Carlos Eden Lingan Borja (Charlie Lingan) — Owner of ${SITE_DOMAIN}`,
  description: `Official ownership and editorial governance page for ${SITE_DOMAIN}: meet CARLOS EDEN LINGAN BORJA (Charlie Lingan), founder behind our ping-pong room clearance planner and table guides.`,
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    type: "profile",
    url: CANONICAL_URL,
    title: `Carlos Eden Lingan Borja (Charlie Lingan) — Owner of ${SITE_DOMAIN}`,
    description: `Verified publisher profile, entrepreneurial credentials, and direct contact inbox for ${SITE_DOMAIN}.`,
  },
};

export default function OwnerProfilePage() {
  const profileSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: `Carlos Eden Lingan Borja — Owner of ${SITE_DOMAIN}`,
    url: CANONICAL_URL,
    dateModified: "2026-12-23",
    mainEntity: {
      "@type": "Person",
      name: "Carlos Eden Lingan Borja",
      alternateName: "Charlie Lingan",
      email: "info@charlielingan.com",
      url: "https://charlielingan.com",
      sameAs: ["https://charlielingan.com"],
      jobTitle: `Founder & Editorial Director of ${SITE_DOMAIN}`,
      knowsAbout: [
        "Table tennis room clearance geometry",
        "Residential game room and garage layout planning",
        "Folding and outdoor ping-pong table specifications",
        "Independent digital media publishing",
      ],
    },
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />

      {/* Layout Variant 1: Centered Blueprint Hero + Stacked Editorial Dossier */}
      <section className="hero text-white">
        <div className="hero-aurora" />
        <div className="hero-grid" />
        <div className="wrap py-16 sm:py-20">
          <div className="mx-auto max-w-3xl text-center space-y-5">
            <nav aria-label="Breadcrumb" className="text-xs text-slate-400">
              <Link href="/" className="hover:text-[#38bdf8] transition-colors">
                Home
              </Link>
              <span className="mx-2">/</span>
              <span className="text-slate-200">Carlos Eden Lingan Borja</span>
            </nav>

            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#34d399]">
              Official Ownership &amp; E-E-A-T Verification
            </p>

            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              CARLOS EDEN LINGAN BORJA{" "}
              <span className="text-gradient">({SITE_NAME})</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              <strong className="text-white">{SITE_DOMAIN}</strong> is owned,
              managed, and editorially directed by{" "}
              <strong className="text-white">
                CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan
              </strong>
              —founder, legal owner, and responsible publisher of every room
              planner blueprint and equipment comparison published on this
              domain.
            </p>

            <div className="flex flex-wrap justify-center gap-2.5 pt-2 font-mono text-xs text-slate-200">
              <span className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5">
                Google E-E-A-T Compliant
              </span>
              <span className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5">
                Google AdSense Publisher
              </span>
              <span className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5">
                Amazon Associates Operating Agreement
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 space-y-8">
        {/* Section 1: Ownership Identity */}
        <section className="card p-6 sm:p-8 space-y-5">
          <span className="eyebrow">Legal &amp; Editorial Governance</span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0f1b2b]">
            Ownership and Editorial Leadership of TableTennisRoomFit.com
          </h2>
          <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
            Transparent attribution is foundational to trustworthy home-planning
            software. Readers, search engines, Google AdSense reviewers, and
            Amazon Associates partners can verify here that{" "}
            <strong>{SITE_DOMAIN}</strong> is wholly owned by{" "}
            <strong>CARLOS EDEN LINGAN BORJA</strong> (publicly known as{" "}
            <strong>Charlie Lingan</strong>), who serves as founder, legal
            owner, and editorial director. All clearance formulas, obstacle
            diagrams, and monetization disclosures follow Google E-E-A-T
            guidelines and the Amazon Associates Operating Agreement.
          </p>

          <dl className="grid gap-3 sm:grid-cols-2 rounded-2xl border border-[#d6dfe8] bg-[#f8fafc] p-5 font-mono text-xs text-[#0f1b2b]">
            <div>
              <dt className="text-[#4b5e73] uppercase tracking-wider">Legal Owner</dt>
              <dd className="mt-1 font-bold">CARLOS EDEN LINGAN BORJA</dd>
            </div>
            <div>
              <dt className="text-[#4b5e73] uppercase tracking-wider">Public Name</dt>
              <dd className="mt-1 font-bold">Charlie Lingan</dd>
            </div>
            <div>
              <dt className="text-[#4b5e73] uppercase tracking-wider">Responsibility</dt>
              <dd className="mt-1 font-semibold">Founder &amp; Editorial Director</dd>
            </div>
            <div>
              <dt className="text-[#4b5e73] uppercase tracking-wider">Official Contact</dt>
              <dd className="mt-1">
                <a
                  href="mailto:info@charlielingan.com"
                  className="font-semibold text-[#0369a1] underline hover:text-[#0284c7]"
                >
                  info@charlielingan.com
                </a>
              </dd>
            </div>
          </dl>
        </section>

        {/* Section 2: Niche Mission */}
        <section className="rounded-3xl border border-[#bae6fd] bg-[#f0f9ff] p-6 sm:p-8 space-y-4">
          <span className="eyebrow">Purpose Built for Real Rooms</span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0f1b2b]">
            Why TableTennisRoomFit.com Measures Real Ping-Pong Clearances
          </h2>
          <p className="text-sm sm:text-base text-[#1e293b] leading-relaxed">
            Ordering a 200-pound regulation 9&apos;×5&apos; ping-pong table only
            to discover your paddle hits a basement Lally column, an inward
            swinging garage door, or a parked car bumper is an expensive mistake.{" "}
            {SITE_DOMAIN} was designed to solve that exact spatial puzzle before
            purchase by letting homeowners draw their actual room dimensions,
            structural posts, furniture, and door arcs to verify behind-baseline
            runback, side swing zones, and 6-inch net-post overhang.
          </p>
          <p className="text-sm sm:text-base text-[#1e293b] leading-relaxed">
            Alongside our interactive floor-plan checker, our guides compare
            indoor MDF folding tables, midsize 7-foot and 6-foot apartment
            tables, pool-table conversion tops, weatherproof patio tables, and
            solo training robots with honest dimensional trade-offs—saving
            families both return freight headaches and wasted floor space.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/planner/" className="btn btn-primary text-sm">
              Open Room Fit Planner
            </Link>
            <Link href="/about/" className="btn btn-ghost text-sm">
              Editorial Methodology
            </Link>
          </div>
        </section>

        {/* Section 3: Business Trajectory */}
        <section className="card p-6 sm:p-8 space-y-5">
          <span className="eyebrow">Business &amp; Brand Trajectory</span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0f1b2b]">
            Established Brands Built by the TableTennisRoomFit.com Founder
          </h2>
          <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
            As a digital entrepreneur and operator of established commercial
            brands, Charlie Lingan pairs software-driven publishing with
            real-world business discipline. His entrepreneurial portfolio spans
            three recognized operating brands:
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-[#d6dfe8] bg-[#f7f8fa] p-5 space-y-2">
              <p className="font-display text-lg font-extrabold text-[#0f1b2b]">
                You Minox
              </p>
              <p className="text-xs leading-relaxed text-[#4b5e73]">
                Direct-to-consumer digital brand centered on verified product
                standards, clear customer education, and sustained growth.
              </p>
            </div>
            <div className="rounded-2xl border border-[#d6dfe8] bg-[#f7f8fa] p-5 space-y-2">
              <p className="font-display text-lg font-extrabold text-[#0f1b2b]">
                Venzzio
              </p>
              <p className="text-xs leading-relaxed text-[#4b5e73]">
                Commercial brand venture built around disciplined inventory
                selection, transparent value positioning, and consumer loyalty.
              </p>
            </div>
            <div className="rounded-2xl border border-[#d6dfe8] bg-[#f7f8fa] p-5 space-y-2">
              <p className="font-display text-lg font-extrabold text-[#0f1b2b]">
                Proflimsa
              </p>
              <p className="text-xs leading-relaxed text-[#4b5e73]">
                Established enterprise known for structured operational
                execution, technical reliability, and long-term client service.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: Single External Dofollow Reference */}
        <section className="card p-6 sm:p-8 space-y-4">
          <span className="eyebrow">Founder Network</span>
          <h2 className="font-display text-2xl font-extrabold text-[#0f1b2b]">
            Explore Beyond Table Tennis Room Layouts
          </h2>
          <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
            Homeowners, media reviewers, and business partners looking to learn
            more about Charlie Lingan&apos;s broader publishing initiatives,
            interactive planning apps, and commercial projects can visit the{" "}
            <a
              href="https://charlielingan.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#0369a1] underline decoration-[#10b981] decoration-2 underline-offset-4 hover:text-[#0284c7] transition-colors"
            >
              official website of Charlie Lingan
            </a>{" "}
            for his complete professional profile and venture directory.
          </p>
        </section>

        {/* Section 5: Official Direct Contact */}
        <section className="rounded-3xl border border-[#1e293b] bg-[#0b1624] p-6 sm:p-8 text-slate-200 space-y-4">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#38bdf8]">
            Direct Publisher Communication
          </p>
          <h2 className="font-display text-2xl font-extrabold text-white">
            Send Room Blueprint Corrections or Publisher Inquiries
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            If you have a question about a specific garage or basement table
            layout, noticed an updated tabletop specification, or wish to send
            editorial feedback, legal notices, or commercial inquiries regarding{" "}
            {SITE_DOMAIN}, please write directly to our official contact address:
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <a
              href="mailto:info@charlielingan.com"
              className="btn btn-primary text-sm"
            >
              info@charlielingan.com
            </a>
            <Link
              href="/contact/"
              className="text-xs font-semibold text-slate-300 underline underline-offset-4 hover:text-[#38bdf8]"
            >
              View Legal Notice &amp; Contact Details
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
