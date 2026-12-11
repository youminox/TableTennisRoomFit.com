import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Amazon Affiliate Disclosure",
  description: `Official Amazon Associates affiliate disclosure for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/affiliate-disclosure/` },
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <span className="eyebrow">FTC &amp; Amazon Associates Compliance</span>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#0f1b2b]">
        Amazon Affiliate Disclosure
      </h1>

      <div className="mt-6 space-y-5 rounded-3xl border border-[#d6dfe8] bg-white p-6 text-sm leading-relaxed text-[#334155] sm:p-8">
        <p className="rounded-2xl border border-[#bae6fd] bg-[#f0f9ff] p-4 font-semibold text-[#0f1b2b]">
          As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases.
        </p>

        <p>
          <strong>{SITE_DOMAIN}</strong>, owned and operated by{" "}
          <strong>{LEGAL_OWNER.name}</strong> (domiciled in <strong>{LEGAL_OWNER.address}</strong>,{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#0369a1] underline">
            {LEGAL_OWNER.email}
          </a>
          ), participates in the Amazon Services LLC Associates Program and the Amazon EU Associates
          Programme—affiliate advertising programs designed to provide a means for sites to earn
          advertising fees by advertising and linking to <code>amazon.com</code> and{" "}
          <code>amazon.es</code>.
        </p>

        <p>
          When you click a product button or comparison link on {SITE_DOMAIN} and complete a
          qualifying purchase on Amazon, we may receive a small referral commission at{" "}
          <strong>zero extra cost to you</strong>. All outbound affiliate links are marked with{" "}
          <code>rel=&quot;nofollow sponsored&quot;</code> in strict compliance with Google Search
          Essentials and FTC endorsement guidelines.
        </p>

        <p>
          Product prices and stock availability are accurate only at the time displayed on Amazon
          itself; any price and availability information displayed on Amazon.com or Amazon.es at the
          time of purchase applies to your order.
        </p>
      </div>
    </div>
  );
}
