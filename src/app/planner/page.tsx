import type { Metadata } from "next";
import Link from "next/link";
import RoomFitPlanner from "@/components/RoomFitPlanner";
import AmazonProductCard from "@/components/AmazonProductCard";
import { TABLE_TENNIS_CATALOG } from "@/lib/amazon";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Interactive Ping-Pong Room Size & Obstacle Planner",
  description:
    "Draw your garage, basement, or game room in feet or meters, drop in doors, support columns, and furniture, and check exact behind-baseline and side clearances.",
  alternates: { canonical: `${SITE_URL}/planner/` },
};

export default function PlannerPage() {
  return (
    <div className="wrap py-12">
      <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-[#4b5e73]">
        <Link href="/" className="hover:text-[#0284c7]">
          Home
        </Link>
        <span>/</span>
        <span className="font-semibold text-[#0f1b2b]">Interactive Room Fit Planner</span>
      </nav>

      <header className="mb-8 max-w-3xl">
        <span className="eyebrow">Blueprint Room Fit Calculator</span>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-[#0f1b2b] sm:text-4xl">
          Draw Your Room, Place Obstacles &amp; Verify Ping-Pong Clearances
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#4b5e73] sm:text-base">
          Test whether a regulation 9&apos;×5&apos; folding table, 7&apos;×3.5&apos; midsize table,
          6&apos;×3&apos; apartment model, or pool-table conversion top fits around your inward
          doors, basement Lally columns, parked cars, and shelving.
        </p>
      </header>

      <RoomFitPlanner />

      <section className="mt-12 grid gap-6 lg:grid-cols-2">
        <AmazonProductCard product={TABLE_TENNIS_CATALOG.JOOLA_INSIDE_15} />
        <AmazonProductCard product={TABLE_TENNIS_CATALOG.BOSCH_LASER_ROOM_KIT} />
      </section>
    </div>
  );
}
