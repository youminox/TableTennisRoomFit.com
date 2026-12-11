"use client";

import { useState } from "react";
import Link from "next/link";

const MODES = [
  {
    id: "open",
    label: "1. Open Family Match (9' × 5')",
    footprint: "9'0\" L × 6'0\" W (incl. net posts) · 45 sq ft table area",
    roomNeed: "Recommended 16' × 11' (Family) to 19' × 12' (Club)",
    highlight:
      "Leaves 3.5'–5' behind both baselines and 3'–3.5' on each side so players can step back for topspin returns without clipping walls or garage shelves.",
    tip: "Mark the 9'×5' outline with blue painter's tape and swing a paddle at full arm extension before ordering.",
    href: "/category/regulation-indoor-folding-tables/",
    cta: "Compare 9x5 Regulation Folding Tables",
  },
  {
    id: "playback",
    label: "2. Half-Fold Solo Playback (4.5' × 5')",
    footprint: "4'6\" L × 5'0\" W active side · Cuts length needed in half",
    roomNeed: "Works cleanly in 11' × 10' rooms or 1-car garage bays",
    highlight:
      "Folding one half upright turns any regulation table into a vertical rebound backboard—or pair one open half with a ball robot + catch net pushed 18\" from the rear wall.",
    tip: "Verify at least 64\"–68\" of ceiling clearance above the upright half so it never hits basement ducts or garage tracks.",
    href: "/category/robots-barriers-flooring-lighting/",
    cta: "Explore Solo Robots & Short-Room Drills",
  },
  {
    id: "stored",
    label: "3. Nested Wall Storage (5.2' × 2.0')",
    footprint: "60\"–64\" W × 18\"–28\" D × 62\"–72\" H upright",
    roomNeed: "Reclaims 85%+ of garage bay or multi-use rec room",
    highlight:
      "Two-piece independent folding halves nest tightly nose-to-nose against a side wall in under 24 inches—letting you park a full SUV right back inside a 2-car garage.",
    tip: "Always engage all 4 locking caster brakes on sloped garage concrete so nested halves never drift toward parked cars.",
    href: "/category/garage-ping-pong-tables-storage/",
    cta: "See Slim-Nesting Garage Tables",
  },
];

export default function SpaceModeComparer() {
  const [active, setActive] = useState(0);
  const current = MODES[active];

  return (
    <section className="relative isolate overflow-hidden bg-[#0b1624] py-20 text-white">
      <div className="hero-grid opacity-40" aria-hidden="true" />
      <div className="wrap relative">
        <div className="max-w-2xl">
          <span className="eyebrow !text-[#34d399]" data-reveal>
            Open Play vs Folded Storage
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl" data-reveal>
            How One Folding Table Transforms{" "}
            <span className="text-gradient">Your Garage or Basement</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base" data-reveal>
            Switching between full-court play, solo playback practice, and nested wall storage is
            what makes a regulation 9×5 table work in everyday multi-purpose rooms.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2.5">
          {MODES.map((m, idx) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setActive(idx)}
              className={`rounded-full px-4 py-2.5 font-display text-xs font-bold transition sm:text-sm ${
                active === idx
                  ? "bg-[#38bdf8] text-[#0b1624] shadow-lg"
                  : "border border-white/15 bg-white/5 text-slate-200 hover:bg-white/15"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-6 rounded-3xl border border-white/15 bg-white/5 p-6 backdrop-blur-md lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <div className="inline-flex rounded-full bg-[#10b981]/20 px-3 py-1 font-mono text-xs font-bold text-[#6ee7b7]">
              {current.footprint}
            </div>
            <h3 className="mt-4 font-display text-2xl font-extrabold text-white">
              {current.roomNeed}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-200">{current.highlight}</p>
            <div className="mt-4 rounded-2xl border border-[#f59e0b]/35 bg-[#f59e0b]/10 p-4 text-xs leading-relaxed text-[#fde68a]">
              <strong className="uppercase tracking-wider">Field Measuring Tip:</strong>{" "}
              {current.tip}
            </div>
            <div className="mt-6">
              <Link href={current.href} data-magnetic className="btn btn-amber shine text-xs sm:text-sm">
                {current.cta} →
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 self-center">
            {[
              {
                label: "ITTF Official Playing Surface",
                value: "9'0\" × 5'0\" × 30\" H (274 × 152.5 × 76 cm)",
              },
              {
                label: "Forgotten Lateral Factor",
                value: "+6\" (15.25 cm) net clamp overhang on BOTH sides = 6'0\" wide",
              },
              {
                label: "Stairway Delivery Check",
                value: "2-piece separate halves clear 32\" doors & L-turn basement stairs",
              },
              {
                label: "Ceiling Lob Clearance",
                value: "8'0\" minimum comfortable · 9'0\"+ ideal for defensive lobs",
              },
            ].map((row) => (
              <div
                key={row.label}
                className="rounded-2xl border border-white/10 bg-[#0b1624]/70 p-3.5"
              >
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#38bdf8]">
                  {row.label}
                </div>
                <div className="mt-1 font-mono text-xs font-semibold text-white">{row.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
