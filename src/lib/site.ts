export const SITE_DOMAIN = "TableTennisRoomFit.com";
export const SITE_NAME = "TableTennisRoomFit";
export const SITE_URL = "https://tabletennisroomfit.com";
export const SITE_TAGLINE = "Ping-Pong Room Size Calculator, Obstacle Planner & Table Buying Guides";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";

/**
 * 250 articles per cluster / 50 per static hub page = 5 pages ([1]..[5]).
 * Direct numbered links on Page 1 keep 100% of all 2,500 URLs <= 3 clicks from Home.
 */
export const HUB_PAGE_SIZE = 50;
export const GUIDES_PER_PAGE = 60;

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  address: "Lima, Peru",
  email: "info@charlielingan.com",
};

export interface ClusterDef {
  id: string;
  name: string;
  shortName: string;
  badge: string;
  description: string;
  typicalRoomSpec: string;
  tableFootprint: string;
  buyingFocus: string;
}

export const CLUSTERS: ClusterDef[] = [
  {
    id: "regulation-indoor-folding-tables",
    name: "ITTF Regulation 9x5 Indoor Folding Tables",
    shortName: "Regulation 9x5",
    badge: "15mm–25mm Indoor",
    description:
      "Full-size 9-foot by 5-foot (274 x 152.5 cm) indoor folding table tennis tables compared by tabletop thickness, 1-piece vs 2-piece nesting fold, playback mode, and room clearance.",
    typicalRoomSpec: "Min 16' x 11' (Family) · 19' x 12' (Club)",
    tableFootprint: "9'0\" x 5'0\" (+6\" net post overhang each side)",
    buyingFocus: "MDF thickness (15mm–25mm), safety locks, playback fold & true bounce",
  },
  {
    id: "compact-midsize-mini-tables",
    name: "Compact, Midsize (6ft–7ft) & Apartment Tables",
    shortName: "Compact & Midsize",
    badge: "Small Rooms",
    description:
      "Space-saving 6-foot, 7-foot, and 8-foot foldable ping-pong tables engineered for tight spare rooms, condos, and apartments where a regulation 9x5 leaves insufficient swing space.",
    typicalRoomSpec: "Fits 11' x 8' to 14' x 10' rooms cleanly",
    tableFootprint: "6'0\" x 3'0\" to 7'0\" x 3'6\" (Folded < 4\" flat)",
    buyingFocus: "Suitcase fold frames, aluminum weight, stability & realistic rally speed",
  },
  {
    id: "garage-ping-pong-tables-storage",
    name: "Garage Ping-Pong Tables, Casters & Slim Storage",
    shortName: "Garage & Storage",
    badge: "Rollaway Fit",
    description:
      "Heavy-duty rollaway tables, oversized locking casters for concrete expansion joints, humidity-resistant tops for unheated garages, and slim wall-hugging storage layouts.",
    typicalRoomSpec: "1-Car (12' x 20') & 2-Car (20' x 22') Bays",
    tableFootprint: "9'0\" x 5'0\" open · 18\"–28\" nested depth folded",
    buyingFocus: "Caster wheel size, brake security, warp defense & slim nested depth",
  },
  {
    id: "basement-column-low-ceiling-fit",
    name: "Basement Layouts, Support Columns & Low Ceilings",
    shortName: "Basement Fit",
    badge: "Posts & Stairs",
    description:
      "Navigate basement Lally columns, tight 90-degree stair turns with 2-piece separate-half tables, 7-to-8-foot ceiling lob limits, and glare-free recessed lighting clearances.",
    typicalRoomSpec: "14'–22' spans with structural column offsets",
    tableFootprint: "2 independent halves (54\" x 60\" each for stairs)",
    buyingFocus: "2-piece delivery fit, moisture-sealed tops, column offset & ceiling height",
  },
  {
    id: "conversion-tops-multi-game-tables",
    name: "Pool-Table Conversion Tops & Dining Toppers",
    shortName: "Conversion Tops",
    badge: "Dual-Use Space",
    description:
      "Foam-backed 9x5 table tennis conversion tops sized for 7-foot, 8-foot, and 9-foot billiard tables plus tri-fold dining table toppers and vertical storage caddies.",
    typicalRoomSpec: "Reuses existing billiard or dining room footprint",
    tableFootprint: "9'0\" x 5'0\" (2-piece or 4-piece hinged)",
    buyingFocus: "Full-coverage EVA foam rails, overhang stability & rail-safe clamps",
  },
  {
    id: "outdoor-weatherproof-patio-tables",
    name: "Weatherproof Outdoor, ACP & Covered Patio Tables",
    shortName: "Outdoor & Patio",
    badge: "All-Weather",
    description:
      "Aluminum-composite (ACP) and melamine resin weatherproof ping-pong tables, sloped patio leg levelers, wind stability, UV matte finishes, and fitted waterproof covers.",
    typicalRoomSpec: "Covered patios, carports, decks & backyard pads",
    tableFootprint: "9'0\" x 5'0\" + uneven paver leveler feet",
    buyingFocus: "6mm ACP vs 5mm–7mm resin tops, rustproof hardware & storm covers",
  },
  {
    id: "nets-posts-retractable-clamp-kits",
    name: "ITTF Clamp-On Nets, Posts & Retractable Kits",
    shortName: "Nets & Posts",
    badge: "6\" Net Math",
    description:
      "Regulation 6-inch high screw-clamp and spring-clip net assemblies, thick-apron table jaw compatibility, tension gauges, and portable retractable nets for kitchen islands.",
    typicalRoomSpec: "Adds 6\" (15.25 cm) lateral overhang per side",
    tableFootprint: "72\" (6'0\") total net span across 60\" table",
    buyingFocus: "Clamp jaw opening (up to 2.25\"), steel posts, cotton mesh & tension chain",
  },
  {
    id: "paddles-balls-family-player-kits",
    name: "Family 4-Player Kits, Control Paddles & Balls",
    shortName: "Paddles & Balls",
    badge: "Short-Room Gear",
    description:
      "Control-oriented 5-ply wood paddles that prevent overshoot in tight 14'–16' rooms, 4-player family sets, weatherproof outdoor rackets, and ITTF 40+ ABS 3-star balls.",
    typicalRoomSpec: "Tuned for short-room control & family durability",
    tableFootprint: "Wall racks & under-table paddle storage sleeves",
    buyingFocus: "All-round control rubber, flared comfort handles & true-bounce 40+ ABS",
  },
  {
    id: "robots-barriers-flooring-lighting",
    name: "Training Robots, Catch Nets, Flooring & Lighting",
    shortName: "Robots & Court",
    badge: "Solo & Safety",
    description:
      "Tabletop ball robots with catch nets that eliminate rear runback on one end of short rooms, surround ball barriers for garages, cushioned sports mats, and 500-lux LED fixtures.",
    typicalRoomSpec: "Cuts solo-play length needed by 4'–6' on one end",
    tableFootprint: "Robot clamp + wrap-around net + 4–10 surround barriers",
    buyingFocus: "Catch-net recovery, anti-slip concrete cushioning & anti-glare lumens",
  },
  {
    id: "room-dimensions-measurement-layout-guides",
    name: "Room Size Matrix, Obstacle Math & Space Planning",
    shortName: "Room Size Guides",
    badge: "Exact Blueprints",
    description:
      "Exact room-by-room clearance breakdowns from 11x14 to 20x26, door swing arc formulas, laser measuring workflows, floor-tape mockups, soundproofing, and wall protection.",
    typicalRoomSpec: "Every residential footprint from 11'x14' to 20'x26'",
    tableFootprint: "Exact rear baseline + side swing + door swing budgets",
    buyingFocus: "Laser distance meters, floor-tape layout kits & wall-mount racks",
  },
];

export function getClusterById(id: string): ClusterDef | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
