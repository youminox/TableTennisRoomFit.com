import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_DOMAIN}, operated by ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <span className="eyebrow">Legal &amp; Data Protection</span>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#0f1b2b]">Privacy Policy</h1>
      <p className="mt-2 text-xs text-[#64748b]">Last updated: December 10, 2026</p>

      <div className="mt-6 space-y-5 rounded-3xl border border-[#d6dfe8] bg-white p-6 text-sm leading-relaxed text-[#334155] sm:p-8">
        <p>
          This Privacy Policy describes how <strong>{SITE_DOMAIN}</strong>, owned and operated by{" "}
          <strong>{LEGAL_OWNER.name}</strong>, domiciled in <strong>{LEGAL_OWNER.address}</strong>{" "}
          (contact:{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#0369a1] underline">
            {LEGAL_OWNER.email}
          </a>
          ), collects, uses, and safeguards information when you visit our website.
        </p>

        <h2 className="font-display text-xl font-bold text-[#0f1b2b]">1. Information Collected</h2>
        <p>
          <strong>Room Fit Planner Inputs:</strong> Dimensions and obstacle positions entered into
          our interactive room planner run locally in your browser.
        </p>
        <p>
          <strong>Online AI Chat:</strong> When you voluntarily use the {SITE_DOMAIN} AI Room Fit
          Chat widget, your chat messages, an anonymous browser-generated visitor token, and the
          referring page URL are transmitted to our backend to generate responses and improve answer
          accuracy. Please do not enter sensitive personal or financial information into the chat.
        </p>

        <h2 className="font-display text-xl font-bold text-[#0f1b2b]">
          2. Cookies, Advertising &amp; Affiliate Links
        </h2>
        <p>
          We participate in the Amazon Services LLC Associates Program (Amazon.com and Amazon.es)
          and display advertisements via Google AdSense. Third-party vendors, including Google and
          Amazon, may use cookies or local storage to serve relevant ads or track qualifying
          affiliate referrals according to their respective privacy policies. You can manage ad
          personalization via Google Ad Settings or disable cookies in your browser.
        </p>

        <h2 className="font-display text-xl font-bold text-[#0f1b2b]">3. Your Rights &amp; Contact</h2>
        <p>
          You may request access to or deletion of any inquiry data you submitted by contacting{" "}
          <strong>{LEGAL_OWNER.name}</strong> at{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#0369a1] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
