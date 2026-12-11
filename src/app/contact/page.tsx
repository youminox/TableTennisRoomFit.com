import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Legal Notice & Contact",
  description: `Legal Notice, Publisher Details, and Contact Information for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/contact/` },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <span className="eyebrow">Publisher Identification</span>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#0f1b2b]">
        Legal Notice &amp; Contact
      </h1>

      <div className="mt-6 space-y-5 rounded-3xl border border-[#d6dfe8] bg-white p-6 text-sm leading-relaxed text-[#334155] sm:p-8">
        <h2 className="font-display text-xl font-bold text-[#0f1b2b]">Website Owner &amp; Publisher</h2>
        <ul className="space-y-2 rounded-2xl border border-[#e2e8f0] bg-[#f8fafc] p-4 font-mono text-xs text-[#0f1b2b]">
          <li>
            <strong>Website:</strong> {SITE_DOMAIN} ({SITE_URL})
          </li>
          <li>
            <strong>Owner / Legal Representative:</strong> {LEGAL_OWNER.name}
          </li>
          <li>
            <strong>Domicile:</strong> {LEGAL_OWNER.address}
          </li>
          <li>
            <strong>Official Contact Email:</strong>{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#0369a1] underline">
              {LEGAL_OWNER.email}
            </a>
          </li>
        </ul>

        <h2 className="font-display text-xl font-bold text-[#0f1b2b]">Get in Touch</h2>
        <p>
          Have a tricky room layout question, noticed a manufacturer specification update, or need to
          reach our editorial or legal team? Send an email directly to{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#0369a1] underline">
            {LEGAL_OWNER.email}
          </a>{" "}
          and include your room dimensions (width × length × ceiling height) or the article URL you
          are referencing.
        </p>
      </div>
    </div>
  );
}
