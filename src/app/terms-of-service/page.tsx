import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service governing the use of ${SITE_DOMAIN}, owned by ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/terms-of-service/` },
};

export default function TermsOfServicePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <span className="eyebrow">Legal Terms</span>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#0f1b2b]">Terms of Service</h1>
      <p className="mt-2 text-xs text-[#64748b]">Last updated: December 10, 2026</p>

      <div className="mt-6 space-y-5 rounded-3xl border border-[#d6dfe8] bg-white p-6 text-sm leading-relaxed text-[#334155] sm:p-8">
        <p>
          By accessing <strong>{SITE_DOMAIN}</strong> (owned and operated by{" "}
          <strong>{LEGAL_OWNER.name}</strong>, domiciled in <strong>{LEGAL_OWNER.address}</strong>,
          email{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#0369a1] underline">
            {LEGAL_OWNER.email}
          </a>
          ), you agree to these Terms of Service.
        </p>

        <h2 className="font-display text-xl font-bold text-[#0f1b2b]">
          1. Informational &amp; Planning Use
        </h2>
        <p>
          All room clearance calculations, obstacle diagrams, folded storage estimates, and product
          specifications on {SITE_DOMAIN} are provided for informational and home-planning purposes.
          Because actual shipping box dimensions, stair-turn radii, wall framing, and manufacturer
          specs vary by model year, always verify physical measurements on site before ordering or
          installing equipment.
        </p>

        <h2 className="font-display text-xl font-bold text-[#0f1b2b]">
          2. Third-Party Retailers &amp; Pricing
        </h2>
        <p>
          Product links route to third-party merchants such as Amazon.com and Amazon.es. Prices,
          availability, shipping fees, and warranties are controlled exclusively by those retailers
          and may change without notice.
        </p>

        <h2 className="font-display text-xl font-bold text-[#0f1b2b]">
          3. Intellectual Property &amp; Liability
        </h2>
        <p>
          All original articles, blueprint code, and visual assets published on {SITE_DOMAIN} belong
          to {LEGAL_OWNER.name}. The site is provided &ldquo;as is&rdquo; without warranties of any
          kind. {LEGAL_OWNER.name} is not liable for indirect or incidental damages resulting from
          purchasing decisions or room installations.
        </p>
      </div>
    </div>
  );
}
