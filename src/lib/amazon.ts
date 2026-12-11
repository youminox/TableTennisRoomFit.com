export const AMAZON_TAG_US = "charlielingan-20";
export const AMAZON_TAG_ES = "charlielingan-21";

export type AmazonStoreRegion = "US" | "ES";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  fitTier: "Regulation 9x5 Fit" | "Compact / Space-Saver Fit" | "Room & Court Accessory";
  roomSummary: string;
  features: string[];
  queryUS: string;
  queryES: string;
  asinUS?: string;
  asinES?: string;
  ctaLabel: string;
  priceRange: string;
}

/**
 * Generates an official Amazon Affiliate link with automatic geolocation store support:
 * - Spain / Europe (ES): amazon.es with tag=charlielingan-21
 * - USA / Americas / Rest of World (US): amazon.com with tag=charlielingan-20
 */
export function buildAmazonUrl(
  input: { asinUS?: string; asinES?: string; queryUS: string; queryES: string },
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (input.asinES) {
      return `https://www.amazon.es/dp/${input.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    return `https://www.amazon.es/s?k=${encodeURIComponent(input.queryES)}&tag=${AMAZON_TAG_ES}`;
  }

  if (input.asinUS) {
    return `https://www.amazon.com/dp/${input.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  return `https://www.amazon.com/s?k=${encodeURIComponent(input.queryUS)}&tag=${AMAZON_TAG_US}`;
}

/**
 * Detects whether the visitor should route to Amazon.es (Spain/Europe) or Amazon.com (USA/Global).
 */
export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") return "US";
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      lang === "es-es" ||
      tz.startsWith("Europe/")
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export const TABLE_TENNIS_CATALOG: Record<string, AmazonProductRecommendation> = {
  JOOLA_INSIDE_15: {
    id: "joola-inside-15",
    badge: "Best Regulation Family Fold",
    title: "JOOLA Inside 15mm Professional MDF Indoor Table Tennis Table",
    subtitle: "Two independent nesting halves with 3-inch locking casters and solo playback fold—fits tight stair turns.",
    fitTier: "Regulation 9x5 Fit",
    roomSummary: "9'0\" x 5'0\" open · 24\" nested depth folded · Ideal for 16' x 11'+",
    features: [
      "Separate 2-piece halves roll through narrow 32\" basement doors and tight 90-degree stairs",
      "15mm charcoal-coated MDF playing surface with anti-tilting double locks and 10-minute setup",
      "Folded halves nest together cleanly against a garage or rec-room wall in ~24 inches of depth",
    ],
    queryUS: "JOOLA Inside 15mm Professional MDF Indoor Table Tennis Table",
    queryES: "JOOLA Inside 15mm mesa ping pong plegable interior",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$449 – $529",
  },
  STIGA_ADVANTAGE_PRO: {
    id: "stiga-advantage-pro",
    badge: "Best 19mm Quick-Play Garage Table",
    title: "STIGA Advantage Pro 19mm Competition-Ready Indoor Ping-Pong Table",
    subtitle: "Pre-assembled 95% out of the box with 19mm tournament-style bounce and heavy-duty steel apron.",
    fitTier: "Regulation 9x5 Fit",
    roomSummary: "9'0\" x 5'0\" open · 22\" nested storage · Ideal for 17' x 11.5'+",
    features: [
      "Two separate wheel-mounted halves simplify moving around parked garage vehicles",
      "19mm thick top with 2-inch welded steel apron resists bowing in seasonal rec rooms",
      "Includes 72-inch tensioned clamp-on net and post set with rapid height adjustment",
    ],
    queryUS: "STIGA Advantage Pro Indoor Table Tennis Table 19mm",
    queryES: "STIGA mesa tenis de mesa plegable interior 19mm",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$649 – $749",
  },
  JOOLA_MIDSIZE_COMPACT: {
    id: "joola-midsize-compact",
    badge: "Best 6ft–7ft Small-Room Table",
    title: "JOOLA Midsize Compact Foldable Ping-Pong Table (72\" x 36\")",
    subtitle: "Two-thirds regulation footprint that unlocks real rallies in 11' x 9' spare rooms and condos.",
    fitTier: "Compact / Space-Saver Fit",
    roomSummary: "6'0\" x 3'0\" open · 36\" x 36\" x 4\" folded flat · Ideal for 11' x 8.5'+",
    features: [
      "Saves 3 feet of length and 2 feet of width compared to a 9x5 table—adds full backswing space",
      "Separate foldable leg halves slide flat under a bed, behind a couch, or inside a hallway closet",
      "Arrives 100% pre-assembled with clamp-on net included—ready to play in under 60 seconds",
    ],
    queryUS: "JOOLA Midsize Compact Table Tennis Table 72 x 36 foldable",
    queryES: "JOOLA mesa ping pong compacta plegable apartamento",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$179 – $229",
  },
  BUTTERFLY_COMPACT_2Piece: {
    id: "butterfly-easifold-2piece",
    badge: "Best Basement Stair-Friendly 2-Piece",
    title: "Butterfly Easifold 19mm / 22mm 2-Piece Rollaway Table Tennis Table",
    subtitle: "Independent folding halves with 5-year warranty and ultra-consistent ITTF-style matte surface.",
    fitTier: "Regulation 9x5 Fit",
    roomSummary: "9'0\" x 5'0\" open · 21\" nested storage · Ideal for finished basements",
    features: [
      "Each half wheels independently around basement Lally columns and narrow stairwell landings",
      "19mm–22mm thick top delivers crisp bounce even under lower 8-foot recessed basement ceilings",
      "Built-in leg levelers compensate for sloped concrete basement drains automatically",
    ],
    queryUS: "Butterfly Easifold 19mm indoor table tennis table",
    queryES: "Butterfly mesa ping pong interior plegable 19mm",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$799 – $999",
  },
  MARTIN_KILPATRICK_CONVERSION: {
    id: "conversion-top-pool",
    badge: "Best 8ft Pool-Table Conversion Top",
    title: "JOOLA / Martin Kilpatrick 15mm Foam-Backed Pool Table Conversion Top",
    subtitle: "Full 9' x 5' regulation two-piece topper with full EVA rail foam to protect billiard felt and wood.",
    fitTier: "Compact / Space-Saver Fit",
    roomSummary: "9'0\" x 5'0\" atop 7ft/8ft pool table · Stores 54\" x 60\" x 2\" flat",
    features: [
      "Continuous closed-cell EVA foam underside guards mahogany pool rails from scratches",
      "Two lightweight halves lift on and off in 2 minutes and stow flat against a wall or in a caddy",
      "Includes low-profile clamp net engineered to clear pool table rails cleanly",
    ],
    queryUS: "JOOLA ping pong conversion top for 8 foot pool table foam backed",
    queryES: "tablero ping pong convertible para mesa de billar espuma",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$269 – $349",
  },
  JOOLA_NOVA_OUTDOOR: {
    id: "joola-nova-outdoor",
    badge: "Best All-Weather Garage & Patio Table",
    title: "JOOLA Nova DX / Pro Plus 6mm Aluminum-Composite Outdoor Table",
    subtitle: "Warp-proof 6mm ACP surface built for unheated humid garages, carports, and covered stone patios.",
    fitTier: "Regulation 9x5 Fit",
    roomSummary: "9'0\" x 5'0\" open · Rustproof frame · Sloped driveway levelers",
    features: [
      "6mm aluminum-plastic composite top never swells or warps in damp garages or summer heat",
      "Independent adjustable leg levelers flatten the playing surface on pitched concrete driveways",
      "Heavy-duty 3-inch locking casters roll smoothly over garage expansion joints and patio pavers",
    ],
    queryUS: "JOOLA Nova Pro Plus Outdoor Aluminum Table Tennis Table",
    queryES: "JOOLA Nova mesa ping pong exterior aluminio impermeable",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$649 – $799",
  },
  JOOLA_WM_NET_SET: {
    id: "joola-wm-net-set",
    badge: "Best ITTF Heavy-Duty Screw-Clamp Net",
    title: "JOOLA WM / Spring Heavy-Duty Metal Clamp-On Table Tennis Net & Post Set",
    subtitle: "Regulation 6-inch height with micro-tension chain, rubberized clamp jaws, and zero sag.",
    fitTier: "Room & Court Accessory",
    roomSummary: "72\" total span (adds 6\" overhang per side) · Fits tops up to 1.5\"–2\"",
    features: [
      "Solid metal screw-clamp posts with protective rubber pads fit standard and thick-apron tables",
      "Precision height-adjustment screw + ball-chain tensioner keeps net strictly at 6.0 inches",
      "Cotton-blend mesh prevents dead-net drops during fast family and club rallies",
    ],
    queryUS: "JOOLA WM ITTF table tennis net and post set metal screw clamp",
    queryES: "JOOLA red ping pong profesional postes metalicos rosca",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$34 – $49",
  },
  STIGA_FAMILY_PADDLE_KIT: {
    id: "stiga-family-paddle-kit",
    badge: "Best 4-Player Control Family Bundle",
    title: "STIGA Evolution / 4-Player Control Table Tennis Racket & 3-Star Ball Set",
    subtitle: "Balanced 5-ply wood control blades tuned to keep rallies on the table in tighter home rooms.",
    fitTier: "Room & Court Accessory",
    roomSummary: "4 flared paddles + 6–12 ITTF 40+ ABS 3-star balls",
    features: [
      "Control-biased sponge thickness stops beginners from launching balls into basement walls",
      "Comfortable flared ergonomic handles suit both kids and adult hands during long matches",
      "Includes true-round 40+ ABS 3-star balls for predictable bounce on 15mm–25mm indoor tops",
    ],
    queryUS: "STIGA 4 player table tennis paddle set 3 star balls",
    queryES: "STIGA set 4 palas ping pong familia pelotas 3 estrellas",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$45 – $69",
  },
  IPONG_ROBOT_CATCH_NET: {
    id: "ipong-robot-catch-net",
    badge: "Best Short-Room Solo Robot + Catch Net",
    title: "iPong V300 Table Tennis Training Robot + JOOLA Ball Catch Net Bundle",
    subtitle: "Eliminates rear runback on one end of the table while catching stray balls automatically.",
    fitTier: "Room & Court Accessory",
    roomSummary: "Cuts solo-play room length needed by 4–6 feet on the robot end",
    features: [
      "Lets you push one end of a 9x5 table within 18 inches of a wall for solo topspin/backspin drills",
      "Side-wing catch net funnels returned balls cleanly into a collection bucket—no chasing under cars",
      "Wireless remote adjusts frequency, oscillation, and spin without walking around the table",
    ],
    queryUS: "iPong V300 table tennis training robot with ball catch net",
    queryES: "robot ping pong lanzapelotas con red recogepelotas",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$179 – $239",
  },
  BOSCH_LASER_ROOM_KIT: {
    id: "bosch-laser-room-kit",
    badge: "Best Room-Clearance Measuring Tool",
    title: "Bosch Blaze 165ft Laser Distance Measurer + Wall Paddle Rack Bundle",
    subtitle: "Measure wall-to-wall spans, column offsets, door arcs, and ceiling heights to 1/16-inch accuracy.",
    fitTier: "Room & Court Accessory",
    roomSummary: "Instant ft/in & metric room verification before ordering a table",
    features: [
      "Backlit display reads basement ceiling height and column-to-wall distances in one click",
      "Real-time continuous tracking verifies stair-turn diagonal clearance for 2-piece table boxes",
      "Eliminates tape-measure sag errors across 18–24 foot garages and rec rooms",
    ],
    queryUS: "Bosch Blaze laser distance measure room planner",
    queryES: "Bosch medidor laser distancias habitaciones",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$49 – $69",
  },
};

export function getClusterAmazonProduct(clusterId: string): AmazonProductRecommendation {
  const map: Record<string, AmazonProductRecommendation> = {
    "regulation-indoor-folding-tables": TABLE_TENNIS_CATALOG.JOOLA_INSIDE_15,
    "compact-midsize-mini-tables": TABLE_TENNIS_CATALOG.JOOLA_MIDSIZE_COMPACT,
    "garage-ping-pong-tables-storage": TABLE_TENNIS_CATALOG.STIGA_ADVANTAGE_PRO,
    "basement-column-low-ceiling-fit": TABLE_TENNIS_CATALOG.BUTTERFLY_COMPACT_2Piece,
    "conversion-tops-multi-game-tables": TABLE_TENNIS_CATALOG.MARTIN_KILPATRICK_CONVERSION,
    "outdoor-weatherproof-patio-tables": TABLE_TENNIS_CATALOG.JOOLA_NOVA_OUTDOOR,
    "nets-posts-retractable-clamp-kits": TABLE_TENNIS_CATALOG.JOOLA_WM_NET_SET,
    "paddles-balls-family-player-kits": TABLE_TENNIS_CATALOG.STIGA_FAMILY_PADDLE_KIT,
    "robots-barriers-flooring-lighting": TABLE_TENNIS_CATALOG.IPONG_ROBOT_CATCH_NET,
    "room-dimensions-measurement-layout-guides": TABLE_TENNIS_CATALOG.BOSCH_LASER_ROOM_KIT,
  };
  return map[clusterId] || TABLE_TENNIS_CATALOG.JOOLA_INSIDE_15;
}
