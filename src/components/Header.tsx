"use client";

import Link from "next/link";
import { useState } from "react";
import { SITE_NAME } from "@/lib/site";
import { openChat } from "@/lib/chat-constants";

const NAV_LINKS = [
  { href: "/planner/", label: "Room Planner" },
  { href: "/#featured-comparisons", label: "Top Tables" },
  { href: "/category/regulation-indoor-folding-tables/", label: "9x5 Indoor" },
  { href: "/category/compact-midsize-mini-tables/", label: "Compact 6ft–7ft" },
  { href: "/category/garage-ping-pong-tables-storage/", label: "Garage & Basement" },
  { href: "/guides/", label: "All 2,500 Guides" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0b1624]/95 text-white backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 font-display text-base font-extrabold tracking-tight sm:text-lg">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#0284c7] to-[#10b981] text-sm font-black text-white shadow-md">
            TT
          </span>
          <span>
            {SITE_NAME}
            <span className="text-[#38bdf8]">.com</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-5 text-xs font-semibold text-slate-200 lg:flex">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="transition-colors hover:text-[#38bdf8]"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openChat()}
            className="hidden rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-white/20 sm:inline-flex"
          >
            Ask Room AI
          </button>
          <Link
            href="/planner/"
            className="rounded-full bg-[#f59e0b] px-3.5 py-1.5 font-display text-xs font-extrabold text-[#0b1624] transition hover:bg-[#fbbf24]"
          >
            Draw Your Room
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="rounded-lg border border-white/15 px-2.5 py-1.5 text-xs font-bold lg:hidden"
          >
            {menuOpen ? "✕" : "Menu"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-[#0b1624] px-4 py-3 lg:hidden">
          <nav className="flex flex-col gap-2 text-sm font-semibold text-slate-200">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-2 py-1.5 hover:bg-white/10"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
