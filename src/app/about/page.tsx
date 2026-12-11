import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us & Editorial Methodology",
  description: `Learn how ${SITE_DOMAIN} measures table tennis room clearances, door swings, column offsets, and evaluates folding, compact, and outdoor ping-pong tables.`,
  alternates: { canonical: `${SITE_URL}/about/` },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <span className="eyebrow">E-E-A-T &amp; Evaluation Standards</span>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#0f1b2b] sm:text-4xl">
        About {SITE_DOMAIN}
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-[#334155] sm:text-base">
        <strong>{SITE_DOMAIN}</strong> is an independent home-planning and table-tennis equipment
        publication dedicated to solving one practical problem before you spend hundreds of dollars
        on a heavy shipping box: <em>how much space does a ping-pong table really need in your room?</em>
      </p>

      <section id="methodology" className="mt-8 rounded-3xl border border-[#d6dfe8] bg-white p-6 sm:p-8">
        <h2 className="font-display text-2xl font-extrabold text-[#0f1b2b]">
          How We Research, Measure Clearances &amp; Evaluate Products
        </h2>
        <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#334155]">
          <p>
            <strong>1. True Table + Net Geometry:</strong> Every room blueprint on {SITE_NAME} starts
            from official ITTF regulation specs (9&apos;0&quot; × 5&apos;0&quot; / 274 × 152.5 cm,
            30&quot; / 76 cm height) and explicitly adds the 6-inch (15.25 cm) net-post overhang on
            each side (6&apos;0&quot; total net width), which many room charts overlook.
          </p>
          <p>
            <strong>2. Real Residential Obstacles:</strong> Instead of assuming empty gymnasium
            floors, our interactive planner and guides subtract inward door-swing arcs (30&quot;–36&quot;),
            basement structural Lally columns, stair-turn diagonal constraints for 1-piece vs 2-piece
            table boxes, parked car bays, and ceiling heights for lob clearance.
          </p>
          <p>
            <strong>3. Tabletop Physics &amp; Storage Verification:</strong> When comparing tables
            and nets, we evaluate tabletop density and thickness (12mm–25mm indoor MDF, 4mm–7mm
            melamine resin, and 6mm aluminum-composite ACP), steel apron support against seasonal
            garage warping, locking caster size over concrete expansion joints, and folded nested
            storage depth.
          </p>
          <p>
            <strong>4. Editorial Independence:</strong> We never fabricate star ratings or synthetic
            user reviews. Affiliate commissions earned through Amazon Associates do not dictate which
            table format we recommend for tight rooms—when a 9×5 regulation table will leave your
            paddle scraping drywall, we tell you to choose a 7ft/6ft midsize table or conversion top.
          </p>
        </div>
      </section>

      <section className="mt-8 rounded-2xl border border-[#d6dfe8] bg-[#f8fafc] p-6 text-sm text-[#334155]">
        <h2 className="font-display text-lg font-extrabold text-[#0f1b2b]">Ownership &amp; Contact</h2>
        <p className="mt-2">
          {SITE_DOMAIN} is owned and operated by <strong>{LEGAL_OWNER.name}</strong>, domiciled in{" "}
          <strong>{LEGAL_OWNER.address}</strong>. For editorial inquiries, corrections, or technical
          questions, write to{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#0369a1] underline">
            {LEGAL_OWNER.email}
          </a>{" "}
          or visit our{" "}
          <Link href="/contact/" className="font-semibold text-[#0369a1] underline">
            Legal Notice &amp; Contact page
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
