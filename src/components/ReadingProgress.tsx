"use client";

import { useEffect, useState } from "react";

export default function ReadingProgress() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const total = Math.max(1, h.scrollHeight - h.clientHeight);
      setPct(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed left-0 top-0 z-50 h-1 w-full bg-transparent pointer-events-none"
    >
      <div
        className="h-full bg-gradient-to-r from-[#0284c7] via-[#10b981] to-[#f59e0b]"
        style={{
          width: "100%",
          transform: `scaleX(${pct / 100})`,
          transformOrigin: "left center",
          willChange: "transform",
        }}
      />
    </div>
  );
}
