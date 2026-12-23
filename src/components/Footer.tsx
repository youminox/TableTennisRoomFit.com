import Link from "next/link";
import { CLUSTERS, SITE_DOMAIN, SITE_NAME } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-[#1e293b] bg-[#0b1624] text-slate-300">
      <div className="wrap py-14">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1.4fr_0.9fr]">
          <div>
            <Link href="/" className="font-display text-xl font-extrabold text-white">
              {SITE_NAME}
              <span className="text-[#38bdf8]">.com</span>
            </Link>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-slate-400">
              Independent ping-pong room sizing calculators, obstacle-aware floor-plan blueprints,
              and table buying comparisons built to answer one question accurately: how much space
              does a ping-pong table really need in your garage, basement, or game room?
            </p>
            <p className="mt-4 text-xs text-slate-400">
              <strong className="text-slate-200">Affiliate Disclosure:</strong> As an Amazon
              Associate, {SITE_DOMAIN} earns from qualifying purchases on Amazon.com and Amazon.es
              at no additional cost to you.
            </p>
          </div>

          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-white">
              Room Fit &amp; Table Silos
            </h3>
            <ul className="mt-3 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
              {CLUSTERS.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/category/${c.id}/`}
                    className="text-slate-400 transition-colors hover:text-[#38bdf8]"
                  >
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-white">
              Tools &amp; Policies
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link href="/planner/" className="text-slate-400 hover:text-[#38bdf8]">
                  Interactive Room Fit Planner
                </Link>
              </li>
              <li>
                <Link href="/guides/" className="text-slate-400 hover:text-[#38bdf8]">
                  All 2,500 Guides Directory
                </Link>
              </li>
              <li>
                <Link href="/about/" className="text-slate-400 hover:text-[#38bdf8]">
                  About Us &amp; Methodology
                </Link>
              </li>
              <li>
                <Link href="/affiliate-disclosure/" className="text-slate-400 hover:text-[#38bdf8]">
                  Amazon Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy/" className="text-slate-400 hover:text-[#38bdf8]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service/" className="text-slate-400 hover:text-[#38bdf8]">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="text-slate-400 hover:text-[#38bdf8]">
                  Legal Notice &amp; Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {SITE_DOMAIN}. This website is owned by{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-semibold text-slate-200 underline underline-offset-2 transition-colors hover:text-[#38bdf8]"
            >
              CARLOS EDEN LINGAN BORJA
            </Link>
            .
          </p>
          <p>ITTF 9&apos;×5&apos; Regulation &amp; Compact Clearance Blueprints</p>
        </div>
      </div>
    </footer>
  );
}
