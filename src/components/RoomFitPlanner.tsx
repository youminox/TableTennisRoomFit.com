"use client";

import { useMemo, useRef, useState } from "react";
import AmazonButton from "@/components/AmazonButton";
import { TABLE_TENNIS_CATALOG } from "@/lib/amazon";
import { openChat } from "@/lib/chat-constants";

type UnitMode = "ft" | "m";
type TableTypeId = "regulation" | "midsize7" | "compact6" | "conversion" | "folded";
type ObstacleKind = "door" | "column" | "furniture";

interface Obstacle {
  id: string;
  kind: ObstacleKind;
  label: string;
  x: number; // feet from left wall
  y: number; // feet from top wall
  w: number; // width in feet
  h: number; // height in feet
}

interface TableSpec {
  id: TableTypeId;
  name: string;
  shortLabel: string;
  lengthFt: number; // along Y (length of court)
  widthFt: number;  // along X (width of court)
  netOverhangFt: number; // 0.5 ft (6 in) per side on regulation
  foldedNote: string;
}

const TABLE_SPECS: Record<TableTypeId, TableSpec> = {
  regulation: {
    id: "regulation",
    name: "ITTF Standard Regulation (9' × 5')",
    shortLabel: "Regulation 9'×5'",
    lengthFt: 9.0,
    widthFt: 5.0,
    netOverhangFt: 0.5,
    foldedNote: "Folds to ~62\" W × 24\" D × 64\" H",
  },
  midsize7: {
    id: "midsize7",
    name: "Midsize Compact (7' × 3.5')",
    shortLabel: "Midsize 7'×3.5'",
    lengthFt: 7.0,
    widthFt: 3.5,
    netOverhangFt: 0.25,
    foldedNote: "Folds flat to 42\" × 42\" × 4\"",
  },
  compact6: {
    id: "compact6",
    name: "Apartment Mini-Fold (6' × 3')",
    shortLabel: "Compact 6'×3'",
    lengthFt: 6.0,
    widthFt: 3.0,
    netOverhangFt: 0.2,
    foldedNote: "Slides under bed or into hall closet",
  },
  conversion: {
    id: "conversion",
    name: "Pool-Table Conversion Top (9' × 5')",
    shortLabel: "Conversion Top",
    lengthFt: 9.0,
    widthFt: 5.0,
    netOverhangFt: 0.5,
    foldedNote: "2 halves stow flat at 54\" × 60\" × 2\"",
  },
  folded: {
    id: "folded",
    name: "Folded Upright Storage (5.2' × 2.0')",
    shortLabel: "Folded Storage",
    lengthFt: 2.0,
    widthFt: 5.2,
    netOverhangFt: 0,
    foldedNote: "Wall-hugging nested 2-piece storage",
  },
};

interface RoomPreset {
  id: string;
  label: string;
  widthFt: number;
  lengthFt: number;
  ceilingFt: number;
  tableType: TableTypeId;
  obstacles: Obstacle[];
}

const PRESETS: RoomPreset[] = [
  {
    id: "basement-column",
    label: "Basement + Column (14.5'×20')",
    widthFt: 14.5,
    lengthFt: 20,
    ceilingFt: 7.8,
    tableType: "regulation",
    obstacles: [
      { id: "col-1", kind: "column", label: "Lally Post", x: 1.8, y: 9.5, w: 0.7, h: 0.7 },
      { id: "door-1", kind: "door", label: "Entry Door", x: 0, y: 1.0, w: 2.8, h: 2.8 },
    ],
  },
  {
    id: "garage-2car",
    label: "2-Car Garage (20'×22')",
    widthFt: 20,
    lengthFt: 22,
    ceilingFt: 9.0,
    tableType: "regulation",
    obstacles: [
      { id: "car-1", kind: "furniture", label: "Parked Car Bay", x: 11.8, y: 2.5, w: 7.2, h: 16.5 },
      { id: "shelf-1", kind: "furniture", label: "Storage Rack", x: 0.2, y: 0.3, w: 6.5, h: 1.8 },
    ],
  },
  {
    id: "garage-1car",
    label: "1-Car Garage (12'×20')",
    widthFt: 12,
    lengthFt: 20,
    ceilingFt: 8.5,
    tableType: "regulation",
    obstacles: [
      { id: "door-2", kind: "door", label: "House Door", x: 9.2, y: 0.4, w: 2.8, h: 2.8 },
      { id: "rack-2", kind: "furniture", label: "Tool Bench", x: 0.2, y: 18.0, w: 5.0, h: 1.8 },
    ],
  },
  {
    id: "apartment-rec",
    label: "Apartment Spare Room (11'×15')",
    widthFt: 11,
    lengthFt: 15,
    ceilingFt: 8.0,
    tableType: "midsize7",
    obstacles: [
      { id: "door-3", kind: "door", label: "Hall Door", x: 0, y: 0.5, w: 2.7, h: 2.7 },
      { id: "sofa-1", kind: "furniture", label: "Sofa / Credenza", x: 8.3, y: 4.5, w: 2.5, h: 6.0 },
    ],
  },
  {
    id: "patio-covered",
    label: "Covered Patio (15'×21')",
    widthFt: 15,
    lengthFt: 21,
    ceilingFt: 9.5,
    tableType: "regulation",
    obstacles: [
      { id: "post-2", kind: "column", label: "Patio Pillar", x: 13.8, y: 10.0, w: 0.8, h: 0.8 },
    ],
  },
];

function fmtDim(ft: number, unit: UnitMode): string {
  const safe = Math.max(0, ft);
  if (unit === "m") {
    return `${(safe * 0.3048).toFixed(2)} m`;
  }
  const wholeFt = Math.floor(safe);
  const inches = Math.round((safe - wholeFt) * 12);
  if (inches === 12) return `${wholeFt + 1}'0"`;
  return `${wholeFt}'${inches}"`;
}

export default function RoomFitPlanner() {
  const [unit, setUnit] = useState<UnitMode>("ft");
  const [roomW, setRoomW] = useState<number>(14.5);
  const [roomL, setRoomL] = useState<number>(20);
  const [ceilingFt, setCeilingFt] = useState<number>(8.0);
  const [tableType, setTableType] = useState<TableTypeId>("regulation");
  const [rotated, setRotated] = useState<boolean>(false);
  const [tableOffsetX, setTableOffsetX] = useState<number>(0);
  const [tableOffsetY, setTableOffsetY] = useState<number>(0);
  const [obstacles, setObstacles] = useState<Obstacle[]>(PRESETS[0].obstacles);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const spec = TABLE_SPECS[tableType];
  const tW = rotated ? spec.lengthFt : spec.widthFt;
  const tL = rotated ? spec.widthFt : spec.lengthFt;
  const netExtraX = rotated ? 0 : spec.netOverhangFt;
  const netExtraY = rotated ? spec.netOverhangFt : 0;

  // Keep table center bounded inside room
  const maxShiftX = Math.max(0, (roomW - tW) / 2 - 0.25);
  const maxShiftY = Math.max(0, (roomL - tL) / 2 - 0.25);
  const clampedX = Math.max(-maxShiftX, Math.min(maxShiftX, tableOffsetX));
  const clampedY = Math.max(-maxShiftY, Math.min(maxShiftY, tableOffsetY));

  const tableLeft = (roomW - tW) / 2 + clampedX;
  const tableTop = (roomL - tL) / 2 + clampedY;
  const tableRight = tableLeft + tW;
  const tableBottom = tableTop + tL;

  // Compute wall clearances + obstacle-adjusted clearances
  const analysis = useMemo(() => {
    const rawTop = tableTop;
    const rawBottom = roomL - tableBottom;
    const rawLeft = tableLeft - netExtraX;
    const rawRight = roomW - (tableRight + netExtraX);

    // Account for obstacles in baseline / lateral zones
    let effTop = rawTop;
    let effBottom = rawBottom;
    let effLeft = rawLeft;
    let effRight = rawRight;
    const collisions: string[] = [];

    for (const ob of obstacles) {
      const obRight = ob.x + ob.w;
      const obBottom = ob.y + ob.h;

      const overlapsTableX = obRight > tableLeft - netExtraX && ob.x < tableRight + netExtraX;
      const overlapsTableY = obBottom > tableTop - netExtraY && ob.y < tableBottom + netExtraY;

      if (overlapsTableX && overlapsTableY) {
        collisions.push(`${ob.label} overlaps table or 6" net zone`);
        continue;
      }

      if (overlapsTableX) {
        if (obBottom <= tableTop) {
          effTop = Math.min(effTop, tableTop - obBottom);
        } else if (ob.y >= tableBottom) {
          effBottom = Math.min(effBottom, ob.y - tableBottom);
        }
      }
      if (overlapsTableY) {
        if (obRight <= tableLeft - netExtraX) {
          effLeft = Math.min(effLeft, tableLeft - netExtraX - obRight);
        } else if (ob.x >= tableRight + netExtraX) {
          effRight = Math.min(effRight, ob.x - (tableRight + netExtraX));
        }
      }
    }

    const minBaseline = rotated ? Math.min(effLeft, effRight) : Math.min(effTop, effBottom);
    const minSide = rotated ? Math.min(effTop, effBottom) : Math.min(effLeft, effRight);

    let verdict: {
      tier: string;
      tone: "emerald" | "sky" | "amber" | "rose";
      summary: string;
      recommendation: typeof TABLE_TENNIS_CATALOG.JOOLA_INSIDE_15;
    };

    if (tableType === "folded") {
      verdict = {
        tier: "Storage Footprint Verified",
        tone: "sky",
        summary: `Folded halves occupy just ${(tW * tL).toFixed(1)} sq ft (${fmtDim(tW, unit)} × ${fmtDim(tL, unit)}), leaving generous open garage or rec-room walkway space.`,
        recommendation: TABLE_TENNIS_CATALOG.JOOLA_INSIDE_15,
      };
    } else if (collisions.length > 0 || minBaseline < 2.2 || minSide < 1.8) {
      verdict = {
        tier: "Tight / Obstacle Conflict — Switch to Compact 6ft–7ft",
        tone: "rose",
        summary:
          collisions.length > 0
            ? `Blocked by obstacle: ${collisions[0]}. Drag the table or obstacle on the blueprint—or switch to a 7ft/6ft compact folding table.`
            : `Only ${fmtDim(minBaseline, unit)} behind your tightest baseline and ${fmtDim(minSide, unit)} laterally. A 7'×3.5' or 6'×3' compact table restores full forehand/backhand swing.`,
        recommendation: TABLE_TENNIS_CATALOG.JOOLA_MIDSIZE_COMPACT,
      };
    } else if (minBaseline >= 6.0 && minSide >= 4.0) {
      verdict = {
        tier: "Club & Competitive Rally Fit",
        tone: "emerald",
        summary: `Generous ${fmtDim(minBaseline, unit)} behind each baseline and ${fmtDim(minSide, unit)} laterally—plenty of room for deep loops, doubles footwork, and a 19mm–25mm regulation 9×5 table.`,
        recommendation: TABLE_TENNIS_CATALOG.STIGA_ADVANTAGE_PRO,
      };
    } else if (minBaseline >= 4.0 && minSide >= 3.0) {
      verdict = {
        tier: "Comfortable Family Rally Fit",
        tone: "sky",
        summary: `${fmtDim(minBaseline, unit)} behind the tightest baseline and ${fmtDim(minSide, unit)} side swing—ideal for everyday family games on a folding 9×5 table with control paddles.`,
        recommendation:
          tableType === "conversion"
            ? TABLE_TENNIS_CATALOG.MARTIN_KILPATRICK_CONVERSION
            : TABLE_TENNIS_CATALOG.JOOLA_INSIDE_15,
      };
    } else {
      verdict = {
        tier: "Short-Stroke Recreational Fit (Tight)",
        tone: "amber",
        summary: `${fmtDim(minBaseline, unit)} baseline runback and ${fmtDim(minSide, unit)} side clearance works for close-to-table casual rallies. Consider control paddles, a 7ft midsize table, or a robot + catch net on one end.`,
        recommendation: TABLE_TENNIS_CATALOG.JOOLA_MIDSIZE_COMPACT,
      };
    }

    const ceilingOk = ceilingFt >= 8.0;
    return {
      effTop,
      effBottom,
      effLeft,
      effRight,
      minBaseline,
      minSide,
      collisions,
      verdict,
      ceilingOk,
    };
  }, [obstacles, roomL, roomW, tableBottom, tableLeft, tableRight, tableTop, netExtraX, netExtraY, rotated, tableType, ceilingFt, tW, tL, unit]);

  // SVG scaling
  const PAD = 34;
  const VIEW_W = 540;
  const VIEW_H = 380;
  const scale = Math.min((VIEW_W - PAD * 2) / roomW, (VIEW_H - PAD * 2) / roomL);
  const drawW = roomW * scale;
  const drawH = roomL * scale;
  const originX = (VIEW_W - drawW) / 2;
  const originY = (VIEW_H - drawH) / 2;

  function applyPreset(p: RoomPreset) {
    setRoomW(p.widthFt);
    setRoomL(p.lengthFt);
    setCeilingFt(p.ceilingFt);
    setTableType(p.tableType);
    setRotated(false);
    setTableOffsetX(0);
    setTableOffsetY(0);
    setObstacles(p.obstacles.map((o) => ({ ...o })));
  }

  function addObstacle(kind: ObstacleKind) {
    const id = `${kind}-${Date.now().toString(36)}`;
    if (kind === "door") {
      setObstacles((prev) => [
        ...prev,
        { id, kind, label: "Swing Door", x: 0, y: Math.max(0.5, roomL - 3.2), w: 2.8, h: 2.8 },
      ]);
    } else if (kind === "column") {
      setObstacles((prev) => [
        ...prev,
        { id, kind, label: "Support Post", x: Math.min(roomW - 1.5, 2.2), y: roomL / 2 - 0.4, w: 0.8, h: 0.8 },
      ]);
    } else {
      setObstacles((prev) => [
        ...prev,
        { id, kind, label: "Furniture", x: Math.max(0.3, roomW - 3.0), y: 2.0, w: 2.5, h: 4.5 },
      ]);
    }
  }

  function removeObstacle(id: string) {
    setObstacles((prev) => prev.filter((o) => o.id !== id));
  }

  function handlePointerMove(e: React.PointerEvent<SVGSVGElement>) {
    if (!draggingId || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const sx = ((e.clientX - rect.left) / rect.width) * VIEW_W;
    const sy = ((e.clientY - rect.top) / rect.height) * VIEW_H;
    const roomX = (sx - originX) / scale;
    const roomY = (sy - originY) / scale;

    if (draggingId === "TABLE") {
      setTableOffsetX(roomX - roomW / 2);
      setTableOffsetY(roomY - roomL / 2);
      return;
    }

    setObstacles((prev) =>
      prev.map((o) => {
        if (o.id !== draggingId) return o;
        const nx = Math.max(0, Math.min(roomW - o.w, Number((roomX - o.w / 2).toFixed(1))));
        const ny = Math.max(0, Math.min(roomL - o.h, Number((roomY - o.h / 2).toFixed(1))));
        return { ...o, x: nx, y: ny };
      })
    );
  }

  const toneStyles = {
    emerald: "border-[#10b981]/40 bg-[#ecfdf5] text-[#065f46]",
    sky: "border-[#0284c7]/40 bg-[#f0f9ff] text-[#0c4a6e]",
    amber: "border-[#f59e0b]/45 bg-[#fffbeb] text-[#92400e]",
    rose: "border-[#f43f5e]/45 bg-[#fff1f2] text-[#9f1239]",
  }[analysis.verdict.tone];

  return (
    <div
      id="planner"
      className="rounded-3xl border border-white/15 bg-white p-4 text-[#0f1b2b] shadow-2xl sm:p-6"
    >
      {/* Top Presets & Unit Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e2e8f0] pb-4">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-[11px] font-bold uppercase tracking-wider text-[#4b5e73]">
            Quick Presets:
          </span>
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => applyPreset(p)}
              className="rounded-full border border-[#cbd5e1] bg-[#f8fafc] px-2.5 py-1 text-[11px] font-semibold text-[#0f1b2b] transition hover:border-[#0284c7] hover:bg-[#e0f2fe] hover:text-[#0369a1]"
            >
              {p.label}
            </button>
          ))}
        </div>
        <div className="inline-flex rounded-full border border-[#cbd5e1] bg-[#f1f5f9] p-0.5 text-xs font-bold">
          <button
            type="button"
            onClick={() => setUnit("ft")}
            className={`rounded-full px-3 py-1 transition ${
              unit === "ft" ? "bg-[#0b1624] text-white" : "text-[#4b5e73]"
            }`}
          >
            Feet / In
          </button>
          <button
            type="button"
            onClick={() => setUnit("m")}
            className={`rounded-full px-3 py-1 transition ${
              unit === "m" ? "bg-[#0b1624] text-white" : "text-[#4b5e73]"
            }`}
          >
            Meters
          </button>
        </div>
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-[0.95fr_1.25fr]">
        {/* Left Controls */}
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-2.5">
            <label className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-2.5">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-[#4b5e73]">
                Room Width ({unit})
              </span>
              <input
                type="number"
                step={unit === "ft" ? 0.5 : 0.1}
                min={unit === "ft" ? 8 : 2.5}
                max={unit === "ft" ? 32 : 10}
                value={unit === "ft" ? roomW : Number((roomW * 0.3048).toFixed(2))}
                onChange={(e) => {
                  const v = Number(e.target.value) || 10;
                  setRoomW(Math.max(8, Math.min(32, unit === "ft" ? v : v / 0.3048)));
                }}
                className="mt-1 w-full rounded-lg border border-[#cbd5e1] bg-white px-2 py-1 font-mono text-sm font-bold text-[#0f1b2b]"
              />
            </label>
            <label className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-2.5">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-[#4b5e73]">
                Room Length ({unit})
              </span>
              <input
                type="number"
                step={unit === "ft" ? 0.5 : 0.1}
                min={unit === "ft" ? 10 : 3}
                max={unit === "ft" ? 38 : 12}
                value={unit === "ft" ? roomL : Number((roomL * 0.3048).toFixed(2))}
                onChange={(e) => {
                  const v = Number(e.target.value) || 14;
                  setRoomL(Math.max(10, Math.min(38, unit === "ft" ? v : v / 0.3048)));
                }}
                className="mt-1 w-full rounded-lg border border-[#cbd5e1] bg-white px-2 py-1 font-mono text-sm font-bold text-[#0f1b2b]"
              />
            </label>
            <label className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-2.5">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-[#4b5e73]">
                Ceiling ({unit})
              </span>
              <input
                type="number"
                step={unit === "ft" ? 0.2 : 0.1}
                min={unit === "ft" ? 6.5 : 2.0}
                max={unit === "ft" ? 14 : 4.3}
                value={unit === "ft" ? ceilingFt : Number((ceilingFt * 0.3048).toFixed(2))}
                onChange={(e) => {
                  const v = Number(e.target.value) || 8;
                  setCeilingFt(Math.max(6.5, Math.min(14, unit === "ft" ? v : v / 0.3048)));
                }}
                className="mt-1 w-full rounded-lg border border-[#cbd5e1] bg-white px-2 py-1 font-mono text-sm font-bold text-[#0f1b2b]"
              />
            </label>
          </div>

          {/* Table Type Selector */}
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#4b5e73]">
                Table Format
              </span>
              <button
                type="button"
                onClick={() => setRotated((r) => !r)}
                className="text-[11px] font-bold text-[#0284c7] hover:underline"
              >
                ↻ Rotate Table 90°
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {(Object.values(TABLE_SPECS) as TableSpec[]).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTableType(t.id)}
                  className={`rounded-xl border px-2.5 py-2 text-left text-xs font-bold transition ${
                    tableType === t.id
                      ? "border-[#0284c7] bg-[#0b1624] text-white shadow-sm"
                      : "border-[#cbd5e1] bg-white text-[#0f1b2b] hover:border-[#0284c7]"
                  }`}
                >
                  <div>{t.shortLabel}</div>
                  <div
                    className={`mt-0.5 text-[10px] font-normal ${
                      tableType === t.id ? "text-slate-300" : "text-[#64748b]"
                    }`}
                  >
                    {t.lengthFt}&apos; × {t.widthFt}&apos;
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Obstacle Toolbar */}
          <div className="rounded-2xl border border-[#e2e8f0] bg-[#f8fafc] p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#4b5e73]">
                Add &amp; Drag Room Obstacles
              </span>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => addObstacle("door")}
                  className="rounded-lg border border-[#f59e0b]/40 bg-[#fef3c7] px-2.5 py-1 text-[11px] font-bold text-[#92400e] hover:bg-[#fde68a]"
                >
                  + Door Swing
                </button>
                <button
                  type="button"
                  onClick={() => addObstacle("column")}
                  className="rounded-lg border border-[#ef4444]/40 bg-[#fee2e2] px-2.5 py-1 text-[11px] font-bold text-[#991b1b] hover:bg-[#fecaca]"
                >
                  + Column / Post
                </button>
                <button
                  type="button"
                  onClick={() => addObstacle("furniture")}
                  className="rounded-lg border border-[#64748b]/40 bg-white px-2.5 py-1 text-[11px] font-bold text-[#334155] hover:bg-slate-100"
                >
                  + Furniture / Car
                </button>
              </div>
            </div>

            {obstacles.length > 0 ? (
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {obstacles.map((ob) => (
                  <span
                    key={ob.id}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#cbd5e1] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0f1b2b]"
                  >
                    <span>
                      {ob.kind === "door" ? "🚪" : ob.kind === "column" ? "⬛" : "🛋️"} {ob.label}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeObstacle(ob.id)}
                      aria-label={`Remove ${ob.label}`}
                      className="text-slate-400 hover:text-rose-600"
                    >
                      ✕
                    </button>
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-[11px] text-[#64748b]">
                Open room with zero obstacles. Add doors, basement columns, or parked cars above.
              </p>
            )}
          </div>

          {/* Verdict Box */}
          <div className={`rounded-2xl border p-4 ${toneStyles}`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-display text-sm font-extrabold">{analysis.verdict.tier}</span>
              <span className="font-mono text-[11px] font-bold">
                Ceiling: {fmtDim(ceilingFt, unit)} ({analysis.ceilingOk ? "Lob OK" : "Low Lob Risk"})
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed opacity-95">{analysis.verdict.summary}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <AmazonButton
                queryUS={analysis.verdict.recommendation.queryUS}
                queryES={analysis.verdict.recommendation.queryES}
                label={`See Matched Table (${analysis.verdict.recommendation.priceRange})`}
                className="btn btn-amber shine !px-4 !py-2 text-xs"
                showRegionHint
              />
              <button
                type="button"
                onClick={() =>
                  openChat(
                    `My room is ${fmtDim(roomW, unit)} wide by ${fmtDim(roomL, unit)} long with a ${fmtDim(ceilingFt, unit)} ceiling and ${obstacles.length} obstacle(s). Which ping-pong table fits best?`
                  )
                }
                className="rounded-full border border-current/25 bg-white/70 px-3 py-2 text-[11px] font-bold hover:bg-white"
              >
                Ask AI About This Layout
              </button>
            </div>
          </div>
        </div>

        {/* Right Interactive Blueprint Canvas + Live Clearance Metrics */}
        <div className="flex flex-col">
          <div className="relative overflow-hidden rounded-2xl border border-[#1e293b] bg-[#0b1624] p-2">
            <div className="mb-1 flex items-center justify-between px-2 text-[11px] text-slate-300">
              <span className="font-mono font-semibold text-[#38bdf8]">
                BLUEPRINT · Drag table or obstacles to test exact clearances
              </span>
              <span className="font-mono text-slate-400">
                {fmtDim(roomW, unit)} × {fmtDim(roomL, unit)}
              </span>
            </div>

            <svg
              ref={svgRef}
              viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
              onPointerMove={handlePointerMove}
              onPointerUp={() => setDraggingId(null)}
              onPointerLeave={() => setDraggingId(null)}
              className="h-auto w-full touch-none select-none rounded-xl bg-[#09121e]"
              role="img"
              aria-label="Interactive table tennis room floor plan blueprint"
            >
              {/* Subtle Architectural Grid */}
              <defs>
                <pattern id="roomGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path
                    d="M 20 0 L 0 0 0 20"
                    fill="none"
                    stroke="rgba(148,163,184,0.12)"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width={VIEW_W} height={VIEW_H} fill="url(#roomGrid)" />

              {/* Room Walls */}
              <rect
                x={originX}
                y={originY}
                width={drawW}
                height={drawH}
                fill="#112236"
                stroke="#38bdf8"
                strokeWidth="2.5"
                rx="4"
              />

              {/* Behind-Baseline Clearance Highlight Zones */}
              <rect
                x={originX + tableLeft * scale}
                y={originY}
                width={tW * scale}
                height={Math.max(0, tableTop * scale)}
                fill="rgba(16, 185, 129, 0.14)"
              />
              <rect
                x={originX + tableLeft * scale}
                y={originY + tableBottom * scale}
                width={tW * scale}
                height={Math.max(0, (roomL - tableBottom) * scale)}
                fill="rgba(16, 185, 129, 0.14)"
              />

              {/* Lateral Side Swing Highlight Zones */}
              <rect
                x={originX}
                y={originY + tableTop * scale}
                width={Math.max(0, tableLeft * scale)}
                height={tL * scale}
                fill="rgba(56, 189, 248, 0.11)"
              />
              <rect
                x={originX + tableRight * scale}
                y={originY + tableTop * scale}
                width={Math.max(0, (roomW - tableRight) * scale)}
                height={tL * scale}
                fill="rgba(56, 189, 248, 0.11)"
              />

              {/* Obstacles (Doors with Swing Arcs, Columns, Furniture) */}
              {obstacles.map((ob) => {
                const ox = originX + ob.x * scale;
                const oy = originY + ob.y * scale;
                const ow = ob.w * scale;
                const oh = ob.h * scale;
                return (
                  <g
                    key={ob.id}
                    onPointerDown={(e) => {
                      e.stopPropagation();
                      setDraggingId(ob.id);
                    }}
                    className="cursor-grab active:cursor-grabbing"
                  >
                    {ob.kind === "door" ? (
                      <>
                        <rect
                          x={ox}
                          y={oy}
                          width={ow}
                          height={oh}
                          fill="rgba(245, 158, 11, 0.18)"
                          stroke="#f59e0b"
                          strokeWidth="1.5"
                          strokeDasharray="4 3"
                          rx="4"
                        />
                        <path
                          d={`M ${ox} ${oy} L ${ox + ow} ${oy} A ${ow} ${oh} 0 0 1 ${ox} ${oy + oh} Z`}
                          fill="rgba(245, 158, 11, 0.25)"
                          stroke="#fbbf24"
                          strokeWidth="1.5"
                        />
                      </>
                    ) : ob.kind === "column" ? (
                      <rect
                        x={ox}
                        y={oy}
                        width={Math.max(14, ow)}
                        height={Math.max(14, oh)}
                        fill="#ef4444"
                        stroke="#fecaca"
                        strokeWidth="2"
                        rx="3"
                      />
                    ) : (
                      <rect
                        x={ox}
                        y={oy}
                        width={ow}
                        height={oh}
                        fill="rgba(148, 163, 184, 0.35)"
                        stroke="#cbd5e1"
                        strokeWidth="1.5"
                        rx="4"
                      />
                    )}
                    <text
                      x={ox + Math.max(14, ow) / 2}
                      y={oy + Math.max(14, oh) / 2 + 3}
                      textAnchor="middle"
                      fontSize="9.5"
                      fontWeight="700"
                      fill="#ffffff"
                    >
                      {ob.label}
                    </text>
                  </g>
                );
              })}

              {/* Table Tennis Table + 6-inch Net Overhangs */}
              <g
                onPointerDown={(e) => {
                  e.stopPropagation();
                  setDraggingId("TABLE");
                }}
                className="cursor-grab active:cursor-grabbing"
              >
                <rect
                  x={originX + tableLeft * scale}
                  y={originY + tableTop * scale}
                  width={tW * scale}
                  height={tL * scale}
                  fill={tableType === "folded" ? "#334155" : "#0284c7"}
                  stroke="#ffffff"
                  strokeWidth="2.2"
                  rx="2.5"
                />
                {tableType !== "folded" && (
                  <>
                    {/* Center white doubles line */}
                    {!rotated ? (
                      <>
                        <line
                          x1={originX + (tableLeft + tW / 2) * scale}
                          y1={originY + tableTop * scale}
                          x2={originX + (tableLeft + tW / 2) * scale}
                          y2={originY + tableBottom * scale}
                          stroke="rgba(255,255,255,0.65)"
                          strokeWidth="1.2"
                        />
                        {/* Net spanning 6" beyond each side */}
                        <line
                          x1={originX + (tableLeft - netExtraX) * scale}
                          y1={originY + (tableTop + tL / 2) * scale}
                          x2={originX + (tableRight + netExtraX) * scale}
                          y2={originY + (tableTop + tL / 2) * scale}
                          stroke="#fbbf24"
                          strokeWidth="3"
                        />
                      </>
                    ) : (
                      <>
                        <line
                          x1={originX + tableLeft * scale}
                          y1={originY + (tableTop + tL / 2) * scale}
                          x2={originX + tableRight * scale}
                          y2={originY + (tableTop + tL / 2) * scale}
                          stroke="rgba(255,255,255,0.65)"
                          strokeWidth="1.2"
                        />
                        <line
                          x1={originX + (tableLeft + tW / 2) * scale}
                          y1={originY + (tableTop - netExtraY) * scale}
                          x2={originX + (tableLeft + tW / 2) * scale}
                          y2={originY + (tableBottom + netExtraY) * scale}
                          stroke="#fbbf24"
                          strokeWidth="3"
                        />
                      </>
                    )}
                  </>
                )}
                <text
                  x={originX + (tableLeft + tW / 2) * scale}
                  y={originY + (tableTop + tL / 2) * scale - 6}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="800"
                  fill="#ffffff"
                >
                  {spec.shortLabel}
                </text>
              </g>

              {/* Clearance Dimension Labels */}
              <text
                x={originX + (tableLeft + tW / 2) * scale}
                y={originY + Math.max(12, (tableTop * scale) / 2)}
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="700"
                fill="#34d399"
              >
                Top: {fmtDim(analysis.effTop, unit)}
              </text>
              <text
                x={originX + (tableLeft + tW / 2) * scale}
                y={originY + tableBottom * scale + Math.max(14, ((roomL - tableBottom) * scale) / 2)}
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="700"
                fill="#34d399"
              >
                Bottom: {fmtDim(analysis.effBottom, unit)}
              </text>
              <text
                x={originX + Math.max(28, (tableLeft * scale) / 2)}
                y={originY + (tableTop + tL / 2) * scale + 4}
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill="#38bdf8"
              >
                L: {fmtDim(analysis.effLeft, unit)}
              </text>
              <text
                x={originX + tableRight * scale + Math.max(28, ((roomW - tableRight) * scale) / 2)}
                y={originY + (tableTop + tL / 2) * scale + 4}
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill="#38bdf8"
              >
                R: {fmtDim(analysis.effRight, unit)}
              </text>
            </svg>
          </div>

          {/* 4-Metric Clearance Summary Strip */}
          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-3">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#4b5e73]">
                Table + Net Span
              </div>
              <div className="mt-0.5 font-mono text-sm font-extrabold text-[#0f1b2b]">
                {fmtDim(spec.lengthFt, unit)} × {fmtDim(spec.widthFt + spec.netOverhangFt * 2, unit)}
              </div>
              <div className="text-[10px] text-[#64748b]">{spec.foldedNote}</div>
            </div>
            <div className="rounded-xl border border-[#d1fae5] bg-[#ecfdf5] p-3">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#065f46]">
                Tightest End Runback
              </div>
              <div className="mt-0.5 font-mono text-sm font-extrabold text-[#065f46]">
                {fmtDim(analysis.minBaseline, unit)}
              </div>
              <div className="text-[10px] text-[#047857]">Target: 4&apos;–5&apos; family / 6&apos;+ club</div>
            </div>
            <div className="rounded-xl border border-[#bae6fd] bg-[#f0f9ff] p-3">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#0369a1]">
                Tightest Side Swing
              </div>
              <div className="mt-0.5 font-mono text-sm font-extrabold text-[#0369a1]">
                {fmtDim(analysis.minSide, unit)}
              </div>
              <div className="text-[10px] text-[#0284c7]">After 6&quot; net overhangs</div>
            </div>
            <div className="rounded-xl border border-[#fde68a] bg-[#fffbeb] p-3">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#92400e]">
                Table Footprint
              </div>
              <div className="mt-0.5 font-mono text-sm font-extrabold text-[#92400e]">
                {(spec.lengthFt * spec.widthFt).toFixed(1)} sq ft
              </div>
              <div className="text-[10px] text-[#b45309]">
                {Math.round(((spec.lengthFt * spec.widthFt) / (roomW * roomL)) * 100)}% of room floor
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
