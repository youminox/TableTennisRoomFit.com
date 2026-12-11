import { type AmazonProductRecommendation } from "@/lib/amazon";
import AmazonButton from "@/components/AmazonButton";

export default function AmazonProductCard({
  product,
  compact = false,
}: {
  product: AmazonProductRecommendation;
  compact?: boolean;
}) {
  return (
    <div className="card spot my-6 overflow-hidden border-[#cbd5e1] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[#e0f2fe] px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-[#0369a1]">
            {product.badge}
          </span>
          <span className="rounded-full bg-[#d1fae5] px-2.5 py-1 text-[11px] font-semibold text-[#065f46]">
            {product.fitTier}
          </span>
        </div>
        <span className="font-mono text-xs font-bold text-[#0f1b2b]">{product.priceRange}</span>
      </div>

      <h3 className="mt-3 font-display text-lg font-extrabold text-[#0f1b2b] sm:text-xl">
        {product.title}
      </h3>
      <p className="mt-1.5 text-sm text-[#4b5e73]">{product.subtitle}</p>

      <div className="mt-3 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] px-3.5 py-2 font-mono text-xs font-semibold text-[#0369a1]">
        Room Fit Spec: {product.roomSummary}
      </div>

      {!compact && (
        <ul className="mt-3.5 space-y-1.5 text-xs leading-relaxed text-[#334155] sm:text-sm">
          {product.features.map((f) => (
            <li key={f} className="flex items-start gap-2">
              <span className="mt-0.5 font-bold text-[#10b981]" aria-hidden="true">
                ✓
              </span>
              <span>{f}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#e2e8f0] pt-4">
        <AmazonButton
          queryUS={product.queryUS}
          queryES={product.queryES}
          asinUS={product.asinUS}
          asinES={product.asinES}
          label={product.ctaLabel}
          showRegionHint
        />
        <span className="text-[11px] text-[#64748b]">
          Auto-routed Amazon US / ES affiliate link · No extra cost to you
        </span>
      </div>
    </div>
  );
}
