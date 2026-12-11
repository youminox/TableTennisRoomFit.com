import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-24 text-center">
      <span className="eyebrow">404 · Page Not Found</span>
      <h1 className="mt-3 font-display text-4xl font-extrabold text-[#0f1b2b]">
        That Room Blueprint Doesn&apos;t Exist
      </h1>
      <p className="mx-auto mt-3 max-w-lg text-sm text-[#4b5e73]">
        Return to our interactive ping-pong room sizing planner or browse all 10 room-clearance
        categories.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-primary shine text-sm">
          Go to Home &amp; Room Planner
        </Link>
        <Link href="/guides/" className="btn btn-ghost text-sm">
          Browse All 2,500 Guides
        </Link>
      </div>
    </div>
  );
}
