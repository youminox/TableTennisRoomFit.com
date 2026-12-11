#!/usr/bin/env node
/**
 * Persistent Stage 1 Pilot & Stage 2 Batch Producer for TableTennisRoomFit.com
 * - Reads pending items from data/seo-plan.json
 * - Writes natural, zero-cliché US English room-fit & equipment articles to src/content/articles/<slug>.json
 *   AND keeps src/content/articles-index.json in sync
 * - Enforces strict word count gates with natural anti-footprint variation:
 *     informational: 900–1,300 words (strict floor >= 850), ZERO images
 *     transactional: 1,200–1,800 words (strict floor >= 1,100)
 *       - ONLY the 20 items with requiresImage === true call generateImageForItem (< 100 KB .webp)
 *       - Remaining 980 transactional items have image: null & requiresImage: false
 * - Automatically prioritizes all pending requiresImage === true items first so Home photo gallery is 20/20 in Batch 1
 *
 * Usage:
 *   node scripts/produce-batch.mjs --pilot
 *   node scripts/produce-batch.mjs --limit 25
 *   node scripts/produce-batch.mjs --all --batch-size 25
 */
import fs from "node:fs";
import path from "node:path";
import {
  generateImageForItem,
  loadUsedPrompts,
  saveUsedPrompts,
} from "./generate-image.mjs";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const INDEX_PATH = path.join(ROOT, "src", "content", "articles-index.json");
fs.mkdirSync(ARTICLES_DIR, { recursive: true });

const PUBLISHED_DATE = "2026-12-10";

function loadPlan() {
  return JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
}

function savePlan(items) {
  const lines = [
    "[",
    ...items.map((it, i) => `  ${JSON.stringify(it)}${i < items.length - 1 ? "," : ""}`),
    "]",
  ];
  fs.writeFileSync(PLAN_PATH, lines.join("\n") + "\n", "utf8");
}

function hashSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function pick(arr, seed, offset = 0) {
  return arr[(seed + offset) % arr.length];
}

function countWords(str) {
  if (!str) return 0;
  return String(str).trim().split(/\s+/).filter(Boolean).length;
}

function countArticleWords(article) {
  let total = 0;
  total += countWords(article.title);
  total += countWords(article.directAnswer);
  if (article.comparisonTable) {
    for (const h of article.comparisonTable.headers || []) total += countWords(h);
    for (const r of article.comparisonTable.rows || []) {
      for (const c of r) total += countWords(c);
    }
  }
  for (const p of article.products || []) {
    total += countWords(p.name) + countWords(p.bestFor) + countWords(p.analysis);
    for (const s of p.keySpecs || []) total += countWords(s);
    for (const pr of p.pros || []) total += countWords(pr);
    for (const co of p.cons || []) total += countWords(co);
  }
  for (const sec of article.sections || []) {
    total += countWords(sec.heading);
    for (const p of sec.paragraphs || []) total += countWords(p);
    for (const b of sec.bullets || []) total += countWords(b);
    if (sec.callout) total += countWords(sec.callout.label) + countWords(sec.callout.text);
    if (sec.table) {
      for (const h of sec.table.headers || []) total += countWords(h);
      for (const r of sec.table.rows || []) {
        for (const c of r) total += countWords(c);
      }
    }
  }
  if (article.buyersGuide) {
    total += countWords(article.buyersGuide.heading);
    for (const p of article.buyersGuide.paragraphs || []) total += countWords(p);
  }
  for (const f of article.faqs || []) {
    total += countWords(f.question) + countWords(f.answer);
  }
  return total;
}

// =========================================================================
// CLUSTER ENGINEERING PROFILES (Real Table Dimensions, Clearances & Amazon Picks)
// =========================================================================
const CLUSTER_SPECS = {
  "regulation-indoor-folding-tables": {
    targetRoom: "Family Rec Rooms & Dedicated Game Rooms",
    minRoomSize: "16' × 11' Family · 19' × 12' Club",
    tableFootprint: "9'0\" × 5'0\" (+6\" net overhangs = 6'0\" wide)",
    clearanceNote: "Reserve 3.5'–5' behind each baseline for family play and 6'+ for deep topspin loops.",
    physicsNote:
      "ITTF regulation tops measure 274 × 152.5 cm (108 × 60 in) at 76 cm (30 in) height. Upgrading from 15mm to 19mm or 25mm high-density MDF increases ball rebound consistency across corners and dampens hollow frame drumming.",
    obstacleTip:
      "Always verify upright folded height (61\"–66\") against basement ductwork and ceiling fans before flipping halves into solo playback mode.",
    products: [
      {
        name: "JOOLA Inside 15mm Professional MDF Indoor Folding Table",
        badge: "Best Overall Family 2-Piece",
        fitTier: "Regulation 9x5 Fit",
        bestFor: "16' × 11'+ family rec rooms needing compact wall nesting",
        minRoomDims: "16' × 11' (4.9 × 3.4 m)",
        priceRange: "$449 – $529",
        keySpecs: ["15mm multi-coat MDF", "2 independent nesting halves", "3\" locking casters", "24\" nested storage depth"],
        pros: ["Separate halves navigate 32\" doors and L-turn stairs easily", "10-minute bolt-on setup out of the box", "Anti-tilting safety locks on both halves"],
        cons: ["15mm bounce is slightly softer than 22mm–25mm club tops", "Requires 63\" vertical clearance when folded"],
        queryUS: "JOOLA Inside 15mm indoor folding table tennis table",
        queryES: "JOOLA Inside 15mm mesa ping pong plegable interior",
      },
      {
        name: "STIGA Advantage Pro 19mm Competition-Ready Table",
        badge: "Best 19mm Quick-Play Bounce",
        fitTier: "Regulation 9x5 Fit",
        bestFor: "17' × 11.5'+ game rooms wanting crisp club-style rebound",
        minRoomDims: "17' × 11.5' (5.2 × 3.5 m)",
        priceRange: "$649 – $749",
        keySpecs: ["19mm competition-thickness top", "2\" welded steel apron", "95% pre-assembled", "72\" tensioned clamp net"],
        pros: ["Near-tournament ball response without 25mm shipping weight", "Heavy 2-inch apron resists seasonal humidity bowing", "Independent rollaway halves nest neatly under 23\" deep"],
        cons: ["Heavier halves (~220 lbs total) require two adults on stairs", "Needs firm floor lock on smooth concrete"],
        queryUS: "STIGA Advantage Pro 19mm indoor table tennis table",
        queryES: "STIGA Advantage Pro 19mm mesa tenis de mesa interior",
      },
      {
        name: "Butterfly Easifold 19mm Indoor Rollaway Table",
        badge: "Best Premium Matte Finish",
        fitTier: "Regulation 9x5 Fit",
        bestFor: "Serious home rallies under overhead LED fixtures",
        minRoomDims: "18' × 12' (5.5 × 3.7 m)",
        priceRange: "$799 – $949",
        keySpecs: ["19mm low-glare match surface", "4\" rubberized wheels", "Integrated leg levelers", "5-year table warranty"],
        pros: ["Ultra-consistent matte sheen cuts ceiling glare sharply", "Built-in foot levelers compensate for sloped floors", "Zero center seam sag thanks to reinforced undercarriage"],
        cons: ["Higher upfront cost than 15mm entry folding tables", "Wider wheel carriage adds ~2 inches to folded footprint"],
        queryUS: "Butterfly Easifold 19mm indoor table tennis table",
        queryES: "Butterfly Easifold 19mm mesa ping pong plegable",
      },
      {
        name: "JOOLA Inside 25mm Tournament-Grade Indoor Table",
        badge: "Best 25mm Club Rebound",
        fitTier: "Regulation 9x5 Fit",
        bestFor: "19' × 12'+ dedicated game rooms and league training",
        minRoomDims: "19' × 12' (5.8 × 3.7 m)",
        priceRange: "$899 – $1,099",
        keySpecs: ["25mm ITTF tournament MDF", "50mm steel frame apron", "4\" heavy-duty locking casters", "Solo playback capable"],
        pros: ["Authentic tournament bounce with zero dead spots near edges", "Rock-solid frame stability during aggressive forehand loops", "Two separate wheeled halves still fit residential hallways"],
        cons: ["Heavy ~265 lb total weight demands careful stair planning", "Overkill for rooms under 16 feet long"],
        queryUS: "JOOLA Inside 25mm tournament table tennis table",
        queryES: "JOOLA Inside 25mm mesa ping pong torneo",
      },
      {
        name: "STIGA Space Saver Compact-Fold 15mm Indoor Table",
        badge: "Best Tight-Wall Nesting",
        fitTier: "Regulation 9x5 Fit",
        bestFor: "Multi-purpose family rooms needing slim upright stowage",
        minRoomDims: "16' × 11' (4.9 × 3.4 m)",
        priceRange: "$499 – $599",
        keySpecs: ["15mm silk-screened top", "Single-motion slim fold", "Self-opening leg braces", "22\" stored depth"],
        pros: ["Rolls out and locks flat in under 45 seconds by one adult", "Compact upright profile clears tight closet or rec-room walls", "Includes regulation clamp-on cotton net"],
        cons: ["1-piece carriage is harder to haul down tight 90-degree stairs", "Thinner top than 19mm club models"],
        queryUS: "STIGA Space Saver indoor table tennis table",
        queryES: "STIGA Space Saver mesa ping pong plegable",
      },
    ],
  },

  "compact-midsize-mini-tables": {
    targetRoom: "Apartments, Condos & Spare Bedrooms (10'×12' to 14'×10')",
    minRoomSize: "11' × 8.5' (6ft) · 13' × 9.5' (7ft)",
    tableFootprint: "6'0\" × 3'0\" or 7'0\" × 3'6\" (Folds to 3\"–4\" flat)",
    clearanceNote: "Stepping down from 9'×5' to a 6'×3' or 7'×3.5' top restores 2 to 3 extra feet of forehand swing room.",
    physicsNote:
      "Compact 6ft (183 × 91.5 cm) and 7ft (213 × 107 cm) tables preserve standard 30-inch (76 cm) playing height so posture stays natural while shortening ball travel time by roughly 22%.",
    obstacleTip:
      "Check flat-fold dimensions (36\" × 36\" × 4\" on 6ft models) against under-bed rail clearance or coat-closet depth before ordering.",
    products: [
      {
        name: "JOOLA Midsize Compact Foldable Table (72\" × 36\")",
        badge: "Best 6ft Apartment Pick",
        fitTier: "Compact / Space-Saver Fit",
        bestFor: "11' × 9' spare rooms, condos, and closet/under-bed storage",
        minRoomDims: "11' × 8.5' (3.4 × 2.6 m)",
        priceRange: "$179 – $229",
        keySpecs: ["72\" × 36\" × 30\" open", "2 separate folding halves", "36\" × 36\" × 4\" stored", "100% pre-assembled"],
        pros: ["Slides cleanly under a standard queen bed frame or behind a sofa", "Doubles as two matching card or craft tables when net is removed", "Zero assembly tools required—unfolds in 30 seconds"],
        cons: ["Shorter length rewards touch control over power looping", "12mm MDF top is lighter than full-size 19mm frames"],
        queryUS: "JOOLA Midsize Compact Table Tennis Table 72 x 36",
        queryES: "JOOLA mesa ping pong compacta plegable 183 cm",
      },
      {
        name: "GoSports 6ft Mid-Size Aluminum Suitcase Ping-Pong Table",
        badge: "Best Ultra-Light Carry Frame",
        fitTier: "Compact / Space-Saver Fit",
        bestFor: "Upstairs apartments, balconies, and quick living-room setup",
        minRoomDims: "11' × 8.5' (3.4 × 2.6 m)",
        priceRange: "$149 – $189",
        keySpecs: ["72\" × 36\" aluminum frame", "36\" × 36\" suitcase fold", "Built-in carry handles", "Includes net, 2 paddles & balls"],
        pros: ["Weighs under 45 lbs so one person carries it up stairs effortlessly", "Rust-resistant aluminum legs handle occasional covered-balcony play", "Zero tool assembly with locking leg struts"],
        cons: ["Lightweight frame can shift slightly on slick hardwood without pads", "Thinner playing deck has a faster, hollower acoustic tap"],
        queryUS: "GoSports 6ft Mid-Size Table Tennis Game Set aluminum",
        queryES: "mesa ping pong plegable aluminio 180 cm maletin",
      },
      {
        name: "MD Sports 7-Foot Midsize Foldable Indoor Ping-Pong Table",
        badge: "Best 7ft Family Compromise",
        fitTier: "Compact / Space-Saver Fit",
        bestFor: "13' × 9.5' bonus rooms where 9x5 clips walls but 6ft feels small",
        minRoomDims: "13' × 9.5' (4.0 × 2.9 m)",
        priceRange: "$239 – $299",
        keySpecs: ["84\" × 42\" × 30\" open", "15mm MDF playing surface", "Fold-in steel legs", "Corner cap protectors"],
        pros: ["Extra 12 inches over 6ft tables allows realistic topspin rallies", "15mm MDF delivers noticeably truer bounce than 12mm mini decks", "Folds flat against a bedroom or office wall cleanly"],
        cons: ["Requires 42\" × 42\" closet or behind-couch space when folded", "Heavier to lift solo (~78 lbs) than aluminum 6ft tables"],
        queryUS: "MD Sports 7 foot foldable ping pong table midsize",
        queryES: "mesa ping pong plegable mediana 7 pies 213 cm",
      },
      {
        name: "EastPoint Sports 6ft Indoor Fold-Up Table Tennis Table",
        badge: "Best Budget Kids & Family",
        fitTier: "Compact / Space-Saver Fit",
        bestFor: "Kids bedrooms, playrooms, and casual apartment matches",
        minRoomDims: "11' × 8.5' (3.4 × 2.6 m)",
        priceRange: "$129 – $169",
        keySpecs: ["72\" × 36\" compact surface", "Steel apron reinforcement", "Pre-assembled folding legs", "Includes clamp net & paddles"],
        pros: ["Lowest cost entry into real 30-inch-tall table tennis play", "Folds to 3.5 inches thick for tight apartment hallway closets", "Rounded corner pads reduce bump bruises in narrow rooms"],
        cons: ["Starter paddles benefit from upgrading to control rubber", "Best limited to dry indoor rooms"],
        queryUS: "EastPoint Sports 6ft fold up table tennis table",
        queryES: "EastPoint mesa ping pong compacta plegable",
      },
    ],
  },

  "garage-ping-pong-tables-storage": {
    targetRoom: "1-Car (12'×20') & 2-Car (20'×22') Residential Garages",
    minRoomSize: "12' × 18' Single Bay · 18' × 20' Two-Car",
    tableFootprint: "9'0\" × 5'0\" open · 18\"–26\" nested wall depth",
    clearanceNote: "Pull one vehicle outside in a 20'×22' two-car garage to gain a full 12'×20' unobstructed play bay.",
    physicsNote:
      "Unheated garages swing between 35% and 80% relative humidity across seasons. Sealed 6mm aluminum-composite (ACP) or melamine resin tops eliminate the core swelling that ruins untreated 15mm MDF over concrete slabs.",
    obstacleTip:
      "Measure the vertical clearance below your open overhead garage door tracks (typically 84\"–92\") before rolling upright folded halves beneath them.",
    products: [
      {
        name: "JOOLA Nova Pro Plus 6mm Aluminum-Composite Garage/Outdoor Table",
        badge: "Best Humidity-Proof Garage Table",
        fitTier: "Regulation 9x5 Fit",
        bestFor: "Unheated, humid, or coastal garages needing warp-free 9x5 play",
        minRoomDims: "16' × 11' (Single cleared bay)",
        priceRange: "$649 – $799",
        keySpecs: ["6mm warp-proof ACP surface", "2 independent nesting halves", "3\" locking double casters", "Adjustable concrete leg levelers"],
        pros: ["Zero swelling or bubbling from wet tires or winter garage humidity", "Leg levelers easily flatten typical 1/4-inch-per-foot garage floor slope", "Nests tightly under 24 inches deep along a garage side wall"],
        cons: ["Slightly firmer acoustic sound than indoor 19mm MDF", "Costs more than dry-climate indoor MDF models"],
        queryUS: "JOOLA Nova Pro Plus outdoor garage aluminum table tennis table",
        queryES: "JOOLA Nova Pro Plus mesa ping pong garaje aluminio",
      },
      {
        name: "STIGA Advantage Pro 19mm 2-Piece Garage Rollaway Table",
        badge: "Best Climate-Controlled Garage",
        fitTier: "Regulation 9x5 Fit",
        bestFor: "Insulated or dry-climate garages prioritizing indoor tournament bounce",
        minRoomDims: "17' × 11.5' (5.2 × 3.5 m)",
        priceRange: "$649 – $749",
        keySpecs: ["19mm indoor MDF", "2\" steel apron support", "2 separate rolling halves", "22\" nested storage footprint"],
        pros: ["True club-style bounce for serious family rallies", "Independent halves glide easily around parked SUVs and shelving", "Pre-assembled 95% for quick 10-minute setup"],
        cons: ["Must use a breathable cover and dehumidifier in damp garages", "No built-in rain resistance if rolled onto wet driveways"],
        queryUS: "STIGA Advantage Pro 19mm rollaway ping pong table",
        queryES: "STIGA Advantage Pro mesa ping pong plegable ruedas",
      },
      {
        name: "Cornilleau 300X Outdoor/Garage 5mm Resin Rollaway Table",
        badge: "Best Oversized Concrete Casters",
        fitTier: "Regulation 9x5 Fit",
        bestFor: "Garages with rough concrete seams, expansion joints, or driveway roll-outs",
        minRoomDims: "16' × 11' (4.9 × 3.4 m)",
        priceRange: "$899 – $1,049",
        keySpecs: ["5mm MatteTop resin laminate", "Oversized 8\" double wheels", "16-point DSI safety lock", "10-year outdoor top warranty"],
        pros: ["Huge 8-inch notched wheels roll effortlessly over garage concrete joints", "One-handed central lock bar makes daily folding effortless", "Built-in side paddle and ball storage keeps garage clutter off floors"],
        cons: ["1-piece center-fold footprint is ~29 inches wide stored", "Premium pricing compared to 15mm entry rollaways"],
        queryUS: "Cornilleau 300X outdoor garage table tennis table",
        queryES: "Cornilleau 300X mesa ping pong exterior garaje",
      },
      {
        name: "JOOLA Inside 15mm Slim-Nesting Garage Table",
        badge: "Best Budget Dry-Garage Fit",
        fitTier: "Regulation 9x5 Fit",
        bestFor: "Dry 1-car or 2-car garages wanting fast setup under $550",
        minRoomDims: "16' × 11' (4.9 × 3.4 m)",
        priceRange: "$449 – $529",
        keySpecs: ["15mm MDF playing top", "2 independent wheeled halves", "Dual anti-tilt safety locks", "Solo playback fold"],
        pros: ["Ultra-slim nested halves leave maximum width for parking two vehicles", "Playback mode lets one player practice inside a 1-car bay", "Reliable locking brakes hold firm on mild concrete slopes"],
        cons: ["3-inch casters prefer smooth sealed concrete over pitted cracks", "Needs waterproof cover if garage doors stay open in rain"],
        queryUS: "JOOLA Inside 15mm ping pong table garage storage",
        queryES: "JOOLA Inside 15mm mesa ping pong plegable",
      },
    ],
  },

  "basement-column-low-ceiling-fit": {
    targetRoom: "Finished & Unfinished Basements (Columns, Stairs & 7.5'–8' Ceilings)",
    minRoomSize: "15' × 11' (Clear of Lally Posts & Stairs)",
    tableFootprint: "2 independent 54\" × 60\" halves for 32\" basement doors",
    clearanceNote: "Shift the table off-center so basement support posts sit outside the forehand swing zone of right-handed players.",
    physicsNote:
      "Most residential basement stairwells feature a 34\"–36\" width with an L-turn landing at the bottom. Single-piece center-fold shipping cartons (64\" × 58\" × 7\", 220 lbs) frequently jam on landings, whereas 2-piece independent halves split carry weight in half.",
    obstacleTip:
      "Check both playing ceiling height (7'6\" minimum for flat drives, 8'0\"+ for soft lobs) and folded upright height (62\"–66\") under HVAC soffits.",
    products: [
      {
        name: "Butterfly Easifold 19mm 2-Piece Basement Rollaway Table",
        badge: "Best Stair-Friendly 2-Piece",
        fitTier: "Regulation 9x5 Fit",
        bestFor: "Finished basements with narrow L-turn stairs and Lally posts",
        minRoomDims: "16' × 11' clear span",
        priceRange: "$799 – $949",
        keySpecs: ["2 separate wheeled halves", "19mm low-glare matte top", "4\" soft wheels + foot levelers", "62.5\" upright folded height"],
        pros: ["Each half maneuvers down tight basement stairs and around structural posts", "Built-in foot levelers compensate for basement floor drains automatically", "Low-glare finish reduces harsh reflections from low recessed cans"],
        cons: ["Must check 63\" upright height below low basement HVAC bulkheads", "Higher price than 15mm starter tables"],
        queryUS: "Butterfly Easifold 19mm 2 piece basement ping pong table",
        queryES: "Butterfly Easifold 19mm mesa ping pong sotano",
      },
      {
        name: "JOOLA Inside 15mm Independent-Halves Indoor Table",
        badge: "Best Value Basement Delivery",
        fitTier: "Regulation 9x5 Fit",
        bestFor: "30\"–32\" basement doorways and multi-use basement rec rooms",
        minRoomDims: "16' × 11' clear span",
        priceRange: "$449 – $529",
        keySpecs: ["15mm MDF in 2 separate halves", "62\" folded height", "10-minute setup", "24\" nested depth"],
        pros: ["Slim 54\" × 60\" separate tops carry cleanly around tight basement stair turns", "Stores nested behind a basement column when hosting movie nights", "Quiet muted bounce over low-pile basement carpet"],
        cons: ["Requires dehumidifier if unfinished basement RH exceeds 60%", "No leg-leveler screws on entry caster brackets"],
        queryUS: "JOOLA Inside 15mm 2 piece indoor table tennis table",
        queryES: "JOOLA Inside 15mm mesa tenis de mesa dos piezas",
      },
      {
        name: "JOOLA Nova DX 6mm Moisture-Proof Basement Table",
        badge: "Best Damp Unfinished Basement",
        fitTier: "Regulation 9x5 Fit",
        bestFor: "Unfinished concrete basements with seasonal dampness or sump pumps",
        minRoomDims: "16' × 11' clear span",
        priceRange: "$549 – $669",
        keySpecs: ["6mm aluminum-composite top", "Rust-resistant powder frame", "Independent adjustable leg levelers", "2 separate rollaway halves"],
        pros: ["Immune to basement dampness and concrete slab moisture vapor", "Leg levelers correct pitched floor drains in seconds", "Two separate halves pass through narrow cellar doors effortlessly"],
        cons: ["Crisper bounce pitch on bare concrete—pair with interlocking floor mats", "Less wood-like warmth than 22mm indoor MDF"],
        queryUS: "JOOLA Nova DX aluminum composite basement ping pong table",
        queryES: "JOOLA Nova DX mesa ping pong antihumedad aluminio",
      },
      {
        name: "MD Sports 7ft Midsize Low-Clearance Basement Table",
        badge: "Best Tight Column-Split Basement",
        fitTier: "Compact / Space-Saver Fit",
        bestFor: "Basements where support columns split open spans under 14' × 10'",
        minRoomDims: "13' × 9.5' between posts",
        priceRange: "$239 – $299",
        keySpecs: ["7'0\" × 3'6\" open footprint", "15mm MDF deck", "42\" flat-fold carry size", "Zero overhead fold conflict"],
        pros: ["Fits cleanly between closely spaced basement Lally posts", "Folds flat to 4 inches so low 7-foot soffits never block storage", "Carries down any narrow cellar staircase with ease"],
        cons: ["Shorter rallies than regulation 9x5", "No wheeled rollaway carriage"],
        queryUS: "MD Sports 7ft midsize ping pong table basement",
        queryES: "mesa ping pong plegable 7 pies sotano",
      },
    ],
  },

  "conversion-tops-multi-game-tables": {
    targetRoom: "Billiard Rooms & Multi-Use Dining Spaces",
    minRoomSize: "Existing 7ft/8ft Pool or Dining Room (15' × 11'+)",
    tableFootprint: "9'0\" × 5'0\" atop existing billiard or dining base",
    clearanceNote: "A pool room sized for 58\" billiard cues (17'×13' on an 8ft table) already exceeds casual ping-pong clearances.",
    physicsNote:
      "Full-size conversion tops measure 9'×5' and weigh 75–135 lbs across 2 or 4 pieces. Continuous high-density EVA foam backing distributes pressure evenly across pool rails so neither wood lacquer nor slate felt suffers indentation.",
    obstacleTip:
      "Verify playing height: most 8ft pool tables stand 31\"–32\" tall, placing a 15mm conversion top ~1.5\"–2\" higher than ITTF 30\" regulation height.",
    products: [
      {
        name: "JOOLA 15mm Foam-Backed 2-Piece Pool Table Conversion Top",
        badge: "Best 8ft Pool Table Topper",
        fitTier: "Compact / Space-Saver Fit",
        bestFor: "7ft and 8ft billiard tables needing scratch-free 9x5 play",
        minRoomDims: "16' × 11' billiard room",
        priceRange: "$269 – $349",
        keySpecs: ["15mm charcoal MDF", "Full EVA foam underside pads", "2 lightweight halves (54\" × 60\")", "Includes clamp net set"],
        pros: ["Dense foam strips protect hardwood pool rails from micro-scratches", "15mm thickness offers genuine regulation bounce across the center seam", "Two halves slide neatly behind a bar or into a rolling topper caddy"],
        cons: ["Requires two people to lift halves smoothly without bumping overhead pool lamps", "Raises playing height ~1.75\" above standard 30\" tables"],
        queryUS: "JOOLA 15mm ping pong conversion top for pool table foam",
        queryES: "JOOLA tablero ping pong convertible mesa billar espuma",
      },
      {
        name: "Martin Kilpatrick 19mm Heavy-Duty Conversion Top",
        badge: "Best Tournament-Bounce Topper",
        fitTier: "Compact / Space-Saver Fit",
        bestFor: "8ft and 9ft pool tables wanting club-level ball rebound",
        minRoomDims: "17' × 11.5' billiard room",
        priceRange: "$399 – $489",
        keySpecs: ["19mm competition MDF", "Continuous protective foam backing", "Heavy non-slip deadweight", "Includes European clamp net"],
        pros: ["19mm mass stays completely motionless during fast slams", "Best rebound consistency of any residential conversion top", "Fits 7ft, 8ft, and 9ft pool frames cleanly"],
        cons: ["Heavier (~135 lbs combined) when lifting on and off solo", "Needs dedicated wall cleat or wheeled caddy for storage"],
        queryUS: "Martin Kilpatrick 19mm ping pong conversion top pool table",
        queryES: "tablero ping pong convertible 19mm mesa billar",
      },
      {
        name: "JOOLA 4-Piece Hinged Folding Conversion Topper (12mm)",
        badge: "Best Dining Table & Closet Stow",
        fitTier: "Compact / Space-Saver Fit",
        bestFor: "Dining rooms and condos needing compact 30\" × 54\" closet storage",
        minRoomDims: "15' × 10.5' dining room",
        priceRange: "$219 – $279",
        keySpecs: ["4-piece hinged folding halves", "12mm padded underside", "Folds to 54\" × 30\" × 3\"", "Quick solo carry weight"],
        pros: ["Folds half as wide as 2-piece toppers—fits standard coat closets", "Full foam underside protects oak and walnut dining finishes", "Light enough for one adult to set up before family dinners"],
        cons: ["Extra hinge seam requires careful centering on narrow dining tables", "12mm deck has slightly livelier, thinner acoustic feel than 19mm"],
        queryUS: "JOOLA 4 piece hinged ping pong conversion top dining table",
        queryES: "tablero ping pong plegable 4 piezas mesa comedor",
      },
      {
        name: "Hathaway / EastPoint Conversion Top Rolling Storage Caddy",
        badge: "Best Topper Storage Solution",
        fitTier: "Room & Court Accessory",
        bestFor: "Storing 2-piece or 4-piece conversion tops vertically without warping",
        minRoomDims: "Needs just 12\" × 34\" floor strip",
        priceRange: "$89 – $129",
        keySpecs: ["Powder-coated steel cradle", "Foam-lined vertical slots", "4 locking swivel casters", "Holds up to 150 lbs"],
        pros: ["Prevents conversion halves from tipping or bowing against drywall", "Rolls smoothly into a closet or garage corner in 10 seconds", "Keeps paddles and net clips stored on integrated hooks"],
        cons: ["Sold separately from most conversion tops", "Requires 61\" doorway height to roll upright between rooms"],
        queryUS: "ping pong conversion top rolling storage caddy",
        queryES: "carro soporte almacenamiento tablero ping pong",
      },
    ],
  },

  "outdoor-weatherproof-patio-tables": {
    targetRoom: "Covered Patios, Decks, Carports & Backyard Slabs",
    minRoomSize: "16' × 11' Clear Slab · 18' × 12' Ideal",
    tableFootprint: "9'0\" × 5'0\" + uneven paver leg levelers",
    clearanceNote: "Orient the table north-south when possible so low afternoon sun does not blind either baseline player.",
    physicsNote:
      "True outdoor tables use 5mm–7mm melamine resin laminate or 6mm aluminum-plastic composite (ACP) bonded to galvanized steel frames. Both resist UV chalking, rain, and freeze-thaw cycles that destroy indoor MDF in a single season.",
    obstacleTip:
      "Always zip a vented 600D Oxford cover over folded outdoor tables and engage wheel locks + wind straps in gusty backyards.",
    products: [
      {
        name: "JOOLA Nova Pro Plus Outdoor 6mm Aluminum-Composite Table",
        badge: "Best All-Weather Value",
        fitTier: "Regulation 9x5 Fit",
        bestFor: "Covered patios, backyard slabs, and carports year-round",
        minRoomDims: "16' × 11' patio slab",
        priceRange: "$649 – $799",
        keySpecs: ["6mm weatherproof ACP top", "Rustproof powder-coated frame", "Adjustable leg levelers", "Weatherproof net included"],
        pros: ["True consistent bounce without sun-warping or delamination", "Leveler feet flatten pitched patio drainage slopes effortlessly", "Two separate nesting halves roll cleanly into a carport"],
        cons: ["Should still be covered during hail or heavy winter snow loads", "3-inch casters prefer smooth concrete over wide gravel joints"],
        queryUS: "JOOLA Nova Pro Plus outdoor weatherproof ping pong table",
        queryES: "JOOLA Nova Pro Plus mesa ping pong exterior impermeable",
      },
      {
        name: "Cornilleau 300X / 500X Outdoor MatteTop Resin Table",
        badge: "Best Anti-Glare Sun Patio",
        fitTier: "Regulation 9x5 Fit",
        bestFor: "Full-sun stone patios and sloped pavers",
        minRoomDims: "17' × 11.5' patio",
        priceRange: "$899 – $1,249",
        keySpecs: ["5mm–6mm MatteTop resin", "10x glare reduction coating", "Oversized 8\" double wheels", "10-year outdoor top warranty"],
        pros: ["MatteTop surface cuts harsh midday sun reflections dramatically", "Oversized wheels cross brick pavers, lawn edges, and deck seams", "Ultra-safe 16-point central folding lock resists wind tipping"],
        cons: ["Premium European price tier", "Wider center-fold storage footprint than 2-piece frames"],
        queryUS: "Cornilleau 300X outdoor matte ping pong table",
        queryES: "Cornilleau 300X mesa ping pong exterior antirreflejos",
      },
      {
        name: "Kettler Eden / Halo Outdoor Weatherproof Table",
        badge: "Best Heavy Wind-Stable Frame",
        fitTier: "Regulation 9x5 Fit",
        bestFor: "Windy yards, poolside lanais, and four-season patios",
        minRoomDims: "16' × 11' slab",
        priceRange: "$749 – $949",
        keySpecs: ["Sealed aluminum-composite top", "Anti-glare UV finish", "Heavy galvanized undercarriage", "Integrated ball dispensers"],
        pros: ["Heavy frame geometry resists shifting in breezy backyard rallies", "Permanent tensioned weatherproof net stays installed when folding", "Corrosion-resistant hardware handles poolside splash"],
        cons: ["Assembly takes 45–60 minutes with two adults", "Needs flat pad or shims on steep yard slopes"],
        queryUS: "Kettler outdoor weatherproof aluminum table tennis table",
        queryES: "Kettler mesa ping pong exterior aluminio",
      },
      {
        name: "JOOLA / STIGA 600D Heavy-Duty Waterproof Table Cover",
        badge: "Best Upright & Flat Protection",
        fitTier: "Room & Court Accessory",
        bestFor: "Protecting folded outdoor or carport tables from UV, pollen, and storm gusts",
        minRoomDims: "Fits any standard 9x5 upright or flat",
        priceRange: "$39 – $59",
        keySpecs: ["600D waterproof Oxford fabric", "Side zipper + buckle wind straps", "Vented moisture flaps", "Fits upright or flat"],
        pros: ["Dual-use zippers convert cleanly from folded storage to flat coverage", "Buckle straps stop gusts from ballooning the cover off the frame", "Blocks UV fade and bird droppings between weekend matches"],
        cons: ["Allow wet tabletops to dry briefly before zipping closed in humid summers", "Avoid dragging bottom hem over rough broom-finish concrete"],
        queryUS: "JOOLA heavy duty waterproof ping pong table cover folded flat",
        queryES: "funda impermeable mesa ping pong plegada exterior 600D",
      },
    ],
  },

  "nets-posts-retractable-clamp-kits": {
    targetRoom: "Regulation 9×5 Tables, Thick Aprons & Dining Islands",
    minRoomSize: "Adds +6\" (15.25 cm) overhang per side = 6'0\" net span",
    tableFootprint: "72\" total net width · 6.0\" (15.25 cm) official height",
    clearanceNote: "Every regulation clamp net adds 12 total inches to table width—account for this in 10'-to-11'-wide rooms.",
    physicsNote:
      "Official ITTF net height is 6.0 inches (15.25 cm) with posts projecting 6.0 inches past each sideline. Screw-clamp steel posts hold tension far better than cheap spring clips and include rubber pads that prevent wood bruising.",
    obstacleTip:
      "Measure total tabletop + steel apron lip thickness (often 1.5\"–2.25\") before ordering screw-clamp posts or retractable spring nets.",
    products: [
      {
        name: "JOOLA WM ITTF Heavy-Duty Metal Screw-Clamp Net & Post Set",
        badge: "Best Regulation Screw-Clamp",
        fitTier: "Room & Court Accessory",
        bestFor: "15mm–25mm indoor and outdoor tables needing zero-sag tournament tension",
        minRoomDims: "Fits tables up to 1.75\" thick",
        priceRange: "$39 – $54",
        keySpecs: ["Heavy-gauge steel posts", "Rubber-lined screw clamps", "Micro height-adjustment dial", "Cotton-blend mesh + chain"],
        pros: ["Precision height screw dials exact 6.0\" clearance effortlessly", "Ball-chain tensioner keeps top white tape taut all match", "Rubber jaw inserts protect matte blue finishes from clamp marks"],
        cons: ["Slightly slower to attach/remove than instant spring clips", "Check clearance on tables with flush 2\" outer aprons"],
        queryUS: "JOOLA WM ITTF table tennis net and post set metal screw clamp",
        queryES: "JOOLA WM red ping pong profesional postes metalicos",
      },
      {
        name: "Butterfly Europa / National League Clip-On Net Set",
        badge: "Best Thick-Apron Tournament Net",
        fitTier: "Room & Court Accessory",
        bestFor: "Club-grade 19mm–25mm tables and frequent daily setup",
        minRoomDims: "Fits tops up to 1.8\" thick",
        priceRange: "$55 – $79",
        keySpecs: ["Heavy metal screw brackets", "Tension ring + height gauge", "High-density cotton mesh", "ITTF approved geometry"],
        pros: ["Zero slippage even when a player brushes the post during wide flicks", "Includes height calibration tool in most bundles", "Replacement nets thread quickly onto permanent steel posts"],
        cons: ["Higher cost than recreational spring nets", "Heavier posts require removal before tightly nesting some 2-piece tables"],
        queryUS: "Butterfly Europa ITTF table tennis net and post set",
        queryES: "Butterfly Europa red tenis de mesa homologada ITTF",
      },
      {
        name: "STIGA Anywhere Retractable Portable Ping-Pong Net",
        badge: "Best Dining & Kitchen Island Net",
        fitTier: "Room & Court Accessory",
        bestFor: "Instant play on dining tables, conference tables, and apartments",
        minRoomDims: "Expands up to 72\" wide · 2\" edge",
        priceRange: "$24 – $34",
        keySpecs: ["Spring-loaded retractable spool", "Up to 2.0\" clamp jaw opening", "Non-marking rubber grips", "Sets up in 10 seconds"],
        pros: ["Turns virtually any 5–6 foot wide dining table into a ping-pong court", "Zero overhang beyond the clamps saves precious inches in narrow rooms", "Stores inside a kitchen drawer in seconds"],
        cons: ["Net tension softens slightly past 65 inches of stretch", "Not intended for ITTF tournament play"],
        queryUS: "STIGA Anywhere retractable ping pong net dining table",
        queryES: "red ping pong retractil portatil mesa comedor",
      },
      {
        name: "JOOLA Spring Quick-Clip Replacement Net & Post Set",
        badge: "Best Fast-Fold Family Net",
        fitTier: "Room & Court Accessory",
        bestFor: "Families folding and unfolding garage or rec-room tables daily",
        minRoomDims: "Fits tops up to 1.5\" thick",
        priceRange: "$19 – $29",
        keySpecs: ["One-squeeze spring clamp", "Protective felt/rubber pads", "72\" regulation cotton blend", "Quick cord tension loop"],
        pros: ["Clamps on and off in 5 seconds when clearing garage space for cars", "Affordable durable upgrade over flimsy starter box nets", "Compact profile stores neatly inside a paddle pouch"],
        cons: ["Less clamping torque than threaded screw posts", "Max 1.5\" opening won't clear oversized 2.25\" rustic dining edges"],
        queryUS: "JOOLA Spring clip table tennis net and post set",
        queryES: "JOOLA Spring red ping pong pinza rapida",
      },
    ],
  },

  "paddles-balls-family-player-kits": {
    targetRoom: "Family Game Rooms, Tight 14'–16' Spaces & Patios",
    minRoomSize: "Control blades tame overshoot in tight 14'–16' rooms",
    tableFootprint: "4-player kits + wall/apron organizers",
    clearanceNote: "In rooms under 17 feet long, switching from ultra-fast carbon rackets to 5-ply wood control paddles doubles rally length.",
    physicsNote:
      "Modern ITTF 40+ ABS seamless/seamed 3-star balls weigh 2.7 g and measure 40 mm in diameter. Pairing them with 1.5mm–1.8mm all-round inverted rubber delivers crisp spin feel without launching routine blocks off the back edge.",
    obstacleTip:
      "Store wood/rubber paddles indoors rather than inside freezing or 100°F garages so rubber topsheets keep their grip for years.",
    products: [
      {
        name: "STIGA 4-Player Family Table Tennis Racket & 3-Star Ball Set",
        badge: "Best 4-Player Family Bundle",
        fitTier: "Room & Court Accessory",
        bestFor: "Doubles family matches in basements, garages, and rec rooms",
        minRoomDims: "Any 6ft, 7ft, or 9x5 table",
        priceRange: "$45 – $65",
        keySpecs: ["4 flared 5-ply wood paddles", "1.5mm control inverted rubber", "6–12 40+ ABS balls", "Balanced beginner/intermediate feel"],
        pros: ["Predictable control rebound keeps family rallies going inside tight rooms", "Comfortable flared handles suit both kids and adult palms", "Far better spin grip than hard-pip sandpaper starter rackets"],
        cons: ["Advanced club players will want thicker 2.0mm sponge blades", "Does not include a hard zip carry case on base packs"],
        queryUS: "STIGA 4 player table tennis paddle set 3 star balls",
        queryES: "STIGA set 4 palas ping pong familia pelotas",
      },
      {
        name: "Butterfly 401 / 601 All-Round Control Table Tennis Paddle",
        badge: "Best Tight-Room Control Blade",
        fitTier: "Room & Court Accessory",
        bestFor: "Players in 14'–16' rooms wanting crisp spin with zero wall overshoot",
        minRoomDims: "Ideal for short-baseline spaces",
        priceRange: "$39 – $59",
        keySpecs: ["5-ply all-wood blade", "Yuki / Pan Asia ITTF rubber", "Flared comfort handle", "Zippered protective case included"],
        pros: ["High dwell time lets you drop short pushes and controlled loops cleanly", "Included case shields rubber from garage dust and oxidation", "Consistent quality control across matched pairs"],
        cons: ["Sold individually—buy two for singles play", "Slightly slower top-end smash speed than carbon blades"],
        queryUS: "Butterfly 401 table tennis racket control case",
        queryES: "Butterfly 401 pala tenis de mesa control funda",
      },
      {
        name: "JOOLA Mega 4-Player Outdoor/Indoor Family Kit",
        badge: "Best Garage & Patio Durability",
        fitTier: "Room & Court Accessory",
        bestFor: "Unheated garages, outdoor patios, and heavy kid use",
        minRoomDims: "Any indoor or outdoor table",
        priceRange: "$38 – $55",
        keySpecs: ["4 durable family rackets", "10+ white & orange 40+ balls", "Zippered storage pouch", "Edge-protected blades"],
        pros: ["Includes both white and high-visibility orange balls for dim basements", "Storage bag hangs neatly from table apron hooks", "Built to survive occasional wall taps in compact rooms"],
        cons: ["Moderate rubber tackiness compared to club-tier Butterfly rackets", "Best kept dry between patio sessions"],
        queryUS: "JOOLA 4 player table tennis paddle set balls case",
        queryES: "JOOLA set 4 palas ping pong funda pelotas",
      },
      {
        name: "Nittaku / Butterfly 40+ ABS 3-Star Seamless Tournament Balls (12–24 Pack)",
        badge: "Best True-Round 40+ Balls",
        fitTier: "Room & Court Accessory",
        bestFor: "Consistent bounce on 15mm–25mm indoor and ACP outdoor tables",
        minRoomDims: "All table sizes",
        priceRange: "$18 – $34",
        keySpecs: ["ITTF 40+ ABS construction", "3-star roundness sorting", "Consistent 23cm drop bounce", "White or high-vis orange"],
        pros: ["True-round walls stop wobbly flight paths during fast rallies", "ABS resin resists cracking far better than old celluloid balls", "High-vis orange stands out clearly against white basement drywall"],
        cons: ["Costs more per ball than 1-star robot multi-ball buckets", "Still crack if stepped on over concrete"],
        queryUS: "Butterfly 3 star 40+ ABS table tennis balls 12 pack",
        queryES: "Butterfly pelotas ping pong 3 estrellas 40+ ABS",
      },
    ],
  },

  "robots-barriers-flooring-lighting": {
    targetRoom: "Short Solo-Practice Rooms, Garages & Concrete Basements",
    minRoomSize: "Robots cut room length needed by 4'–6' on one end",
    tableFootprint: "Robot + wrap-around catch net + interlocking floor tiles",
    clearanceNote: "Placing a ball robot and catch net at one baseline lets you slide that table end within 18\" of a wall—unlocking full 6'+ runback on your hitting side inside a 16' room.",
    physicsNote:
      "Concrete garage and basement slabs have zero vertical shock absorption and turn slick with fine dust. Adding 6mm–12mm interlocking PVC or rubber sports tiles protects knees and prevents caster skids, while 5000K diffused LEDs at 500–750 lux eliminate dark ball trails.",
    obstacleTip:
      "Position overhead LED panels parallel to the table sidelines rather than directly centered above the net to stop mirror glare off matte tops.",
    products: [
      {
        name: "iPong V300 Table Tennis Training Robot",
        badge: "Best Short-Room Solo Robot",
        fitTier: "Room & Court Accessory",
        bestFor: "Solo practice in 14'–16' rooms by pushing the robot end near a wall",
        minRoomDims: "Needs just 18\" behind robot end",
        priceRange: "$159 – $199",
        keySpecs: ["Holds 110+ 40mm balls", "Topspin, backspin & oscillation", "Wireless remote control", "Fits any standard table"],
        pros: ["Eliminates needing a second player's baseline clearance in tight rooms", "Consistent cadence improves footwork and stroke consistency fast", "Sets up in under 2 minutes with zero permanent mounting"],
        cons: ["Pair with a ball catch net so you aren't chasing 100 balls around furniture", "Requires 40+ ABS balls (sold separately)"],
        queryUS: "iPong V300 table tennis training robot wireless remote",
        queryES: "iPong V300 robot lanzapelotas ping pong",
      },
      {
        name: "JOOLA iPong Wrap-Around Table Tennis Ball Catch Net",
        badge: "Best Garage Ball-Saving Net",
        fitTier: "Room & Court Accessory",
        bestFor: "Stopping balls rolling under parked cars, shelves, or couches",
        minRoomDims: "Clamps directly to table end (adds ~6\" depth)",
        priceRange: "$59 – $79",
        keySpecs: ["Side-wing netting + carbon frame", "Velcro bottom funnel slot", "Universal clamp mounting", "Fits 9x5 regulation tables"],
        pros: ["Captures 90%+ of returns and funnels them straight into a bucket", "Protects drywall and garage windows behind the far baseline", "Detaches in 60 seconds when switching to two-player matches"],
        cons: ["Side wings widen the far end by ~10 inches per side", "Requires standard 60\" table width"],
        queryUS: "JOOLA iPong table tennis ball catch net",
        queryES: "JOOLA red recogepelotas mesa ping pong",
      },
      {
        name: "IncStores / Rubber-Cal Interlocking Sports Court Floor Mats",
        badge: "Best Concrete Basement Flooring",
        fitTier: "Room & Court Accessory",
        bestFor: "Cushioning concrete garage/basement slabs for safe lateral lunges",
        minRoomDims: "Modular 2'×2' tiles cover any 16'×11'+ zone",
        priceRange: "$89 – $199",
        keySpecs: ["8mm–12mm high-density rubber/PVC", "Anti-slip textured court grip", "Beveled perimeter edges", "Supports rolling table casters"],
        pros: ["Prevents ankle slips on dusty garage concrete during quick side steps", "Absorbs foot impact and dampens bounce echo in basements", "Modular interlocking tiles trim easily around basement Lally columns"],
        cons: ["Avoid ultra-soft 1/2\" spongy EVA under heavy 250-lb table casters—pick firm PVC or rubber", "Order 10% extra tiles for cutting around door frames"],
        queryUS: "interlocking rubber sports flooring tiles home gym ping pong",
        queryES: "losetas suelo deportivo caucho antideslizante gimnasio",
      },
      {
        name: "JOOLA Surround Table Tennis Court Barriers (Set of 4–6)",
        badge: "Best Garage & Open-Basement Containment",
        fitTier: "Room & Court Accessory",
        bestFor: "Open basements and 2-car garages where stray balls roll far away",
        minRoomDims: "Place 4'–6' behind baseline",
        priceRange: "$119 – $179",
        keySpecs: ["76\" W × 28\" H folding panels", "Tubular steel frame + nylon cover", "Folds flat for wall storage", "Dark blue ball-contrast backdrop"],
        pros: ["Stops rallies from ending in 2-minute ball hunts under parked vehicles", "Dark matte fabric improves white 40+ ball contrast dramatically", "Folds flat against the garage wall alongside a nested table"],
        cons: ["Needs at least 18' room length to sit comfortably behind baselines", "Lightweight frames can tip outdoors in strong wind"],
        queryUS: "JOOLA table tennis surround court barriers",
        queryES: "vallas separadoras pista tenis de mesa plegables",
      },
    ],
  },

  "room-dimensions-measurement-layout-guides": {
    targetRoom: "Every Residential Room Footprint (10'×14' to 24'×28')",
    minRoomSize: "Verify exact wall-to-wall, door swing & column offsets",
    tableFootprint: "Blue painter's tape mockup + laser distance check",
    clearanceNote: "Always measure wall-to-wall at 30\" table height—baseboards, radiators, and wall trim shave 2\"–6\" off bare framing dimensions.",
    physicsNote:
      "Subtracting 9'0\" length and 6'0\" net-inclusive width from your clear room rectangle gives your exact shared runback and lateral swing budgets before a single shipping box arrives.",
    obstacleTip:
      "Tape a 9'×5' rectangle plus two 6\" net extensions on the floor, open every interior door fully, and take full forehand swings at all four corners.",
    products: [
      {
        name: "Bosch Blaze GLM165-25G Compact Laser Distance Measurer",
        badge: "Best Precision Room Measurer",
        fitTier: "Room & Court Accessory",
        bestFor: "Measuring garages, basement columns, stair turns, and ceiling heights",
        minRoomDims: "Measures up to 165 ft (±1/16 in)",
        priceRange: "$49 – $69",
        keySpecs: ["±1/16\" laser precision", "Ft/in & metric toggle", "Real-time continuous tracking", "Backlit dark-basement display"],
        pros: ["Eliminates sagging tape measures across 18–24 ft garages", "Instant ceiling-height readouts verify lob and folded-table clearance", "Continuous mode measures exact column-to-wall swing clearance fast"],
        cons: ["Requires flat target surface—hold a clipboard at curved Lally posts", "Uses AAA batteries (included)"],
        queryUS: "Bosch Blaze laser distance measure room planning",
        queryES: "Bosch medidor laser distancias habitaciones",
      },
      {
        name: "MyGift / JOOLA Solid Wood Wall-Mounted Paddle & Ball Rack",
        badge: "Best Zero-Floor-Space Storage",
        fitTier: "Room & Court Accessory",
        bestFor: "Keeping 4–6 paddles and 12+ balls neatly off tight game-room floors",
        minRoomDims: "Mounts flat on any 16\"–24\" wall strip",
        priceRange: "$29 – $44",
        keySpecs: ["Holds 4–6 rackets + 12+ balls", "Solid wood or steel frame", "Recessed ball groove tray", "Drywall anchor kit included"],
        pros: ["Eliminates bulky storage bins inside tight 11'-wide rooms", "Protects rubber edges from getting crushed inside junk drawers", "Clean architectural display elevates basement or rec-room look"],
        cons: ["Keep rack mounted outside direct paddle swing paths", "Mount into studs or heavy anchors on drywall"],
        queryUS: "wall mounted ping pong paddle and ball storage rack wood",
        queryES: "soporte pared palas y pelotas ping pong madera",
      },
      {
        name: "3M ScotchBlue Multi-Surface Painter's Tape (Room Mockup Pack)",
        badge: "Best Floor-Plan Mockup Tool",
        fitTier: "Room & Court Accessory",
        bestFor: "Testing 9×5 vs 7ft table outlines and door arcs on hardwood or carpet",
        minRoomDims: "180 ft roll maps multiple layouts",
        priceRange: "$12 – $18",
        keySpecs: ["14-day clean removal", "Safe on oak, tile & epoxy", "High-contrast blue visibility", "Zero adhesive residue"],
        pros: ["Lets the whole family physically walk and swing around a 9x5 outline before buying", "Reveals door-swing conflicts and column blind spots immediately", "Peels cleanly off finished hardwood and garage epoxy"],
        cons: ["Less tacky on high-pile plush basement carpet—use weighted markers there", "One-time layout consumable"],
        queryUS: "3M ScotchBlue painters tape 1.5 inch floor layout",
        queryES: "cinta pintor azul suelo planificacion 3M",
      },
      {
        name: "JOOLA Inside 15mm Reference Home Folding Table",
        badge: "Top All-Round Fit Match",
        fitTier: "Regulation 9x5 Fit",
        bestFor: "Rooms passing the 16' × 11' floor-tape verification test",
        minRoomDims: "16' × 11' (4.9 × 3.4 m)",
        priceRange: "$449 – $529",
        keySpecs: ["9'0\" × 5'0\" ITTF footprint", "2 independent rollaway halves", "24\" nested storage depth", "Solo playback capable"],
        pros: ["Fits most standard 2-car garages and finished basements cleanly", "2-piece delivery clears narrow doors and stair turns", "Nests tightly against one wall when room is used for other activities"],
        cons: ["Switch to a 7ft midsize table if clear width drops under 10 feet", "Requires indoor climate control"],
        queryUS: "JOOLA Inside 15mm folding table tennis table",
        queryES: "JOOLA Inside 15mm mesa ping pong plegable",
      },
    ],
  },
};

function extractRoomDimsFromSlug(slug) {
  const m = slug.match(/(\d{1,2})x(\d{1,2})/i);
  if (!m) return null;
  const a = Number(m[1]);
  const b = Number(m[2]);
  if (a < 8 || b < 8 || a > 40 || b > 40) return null;
  const widthFt = Math.min(a, b);
  const lengthFt = Math.max(a, b);
  return { widthFt, lengthFt, label: `${widthFt}' × ${lengthFt}'` };
}

function buildRoomClearanceRows(dims, isCompactCluster) {
  const w = dims ? dims.widthFt : isCompactCluster ? 12 : 16;
  const l = dims ? dims.lengthFt : isCompactCluster ? 14 : 20;
  const calc = (tL, tW, netExtra) => {
    const endEach = Math.max(0, (l - tL) / 2);
    const sideEach = Math.max(0, (w - (tW + netExtra * 2)) / 2);
    const tier =
      endEach >= 5.5 && sideEach >= 3.8
        ? "Club & Loop Ready"
        : endEach >= 3.5 && sideEach >= 2.8
        ? "Comfortable Family Play"
        : endEach >= 2.2 && sideEach >= 2.0
        ? "Tight Short-Stroke"
        : "Too Tight — Size Down";
    return [
      `${endEach.toFixed(1)}' (${Math.round(endEach * 30.48)} cm)`,
      `${sideEach.toFixed(1)}' (${Math.round(sideEach * 30.48)} cm)`,
      tier,
    ];
  };
  return [
    ["ITTF Regulation (9' × 5' + 6\" net/side)", "45.0 sq ft", ...calc(9, 5, 0.5)],
    ["Midsize Compact (7' × 3.5' + 3\" net/side)", "24.5 sq ft", ...calc(7, 3.5, 0.25)],
    ["Apartment Mini-Fold (6' × 3' + 2\" net/side)", "18.0 sq ft", ...calc(6, 3, 0.2)],
    ["Half-Fold Solo Playback (4.5' × 5')", "22.5 sq ft", ...calc(4.5, 5, 0.5)],
  ];
}

function generateTransactionalArticle(item, seed, imageMeta) {
  const spec = CLUSTER_SPECS[item.cluster] || CLUSTER_SPECS["regulation-indoor-folding-tables"];
  const dims = extractRoomDimsFromSlug(item.slug);
  const isCompact = item.cluster === "compact-midsize-mini-tables";
  const kw = item.primaryKeyword;
  const secKws = item.secondaryKeywords || [];

  const directVariants = [
    `Choosing among the ${kw} comes down to two numbers before brand marketing: your true unobstructed floor rectangle (after subtracting door swings, support columns, and shelving) and how much behind-baseline runback remains once the 9'×5' or compact footprint opens. Below we compare verified specs, folded storage depths, and realistic playability tiers.`,
    `To pinpoint the ${kw} without risking a costly freight return, verify three physical checks first: wall-to-wall clear width including 6-inch net overhangs, doorway and stair-turn clearance for the shipping halves, and upright folded storage depth. Every option evaluated below is matched to exact residential room dimensions.`,
    `Selecting the ${kw} depends on balancing tabletop rebound quality against real-world residential space limits—such as garage concrete slope, basement Lally columns, or narrow rec-room sidewalls. Use our clearance table and model-by-model evaluations below to pick the exact footprint and frame architecture your room supports.`,
  ];
  const directAnswer = pick(directVariants, seed, 0);

  // Build 4 product evaluations (~150-180 words each) so total lands squarely inside 1,250-1,750 words
  const pool = spec.products;
  const prodCount = Math.min(4, pool.length);
  const rotatedProducts = [];
  for (let i = 0; i < prodCount; i++) {
    const base = pool[(seed + i) % pool.length];
    const analysisTemplates = [
      `Built for buyers evaluating ${kw}, the ${base.name} delivers reliable geometry for ${base.minRoomDims}. Pairing ${base.keySpecs[0]} with ${base.keySpecs[1]}, it keeps rallies steady without taking over multi-purpose rooms. Daily setup stays fast thanks to ${base.keySpecs[2]} and ${base.keySpecs[3]}, limiting floor scuffing and keeping wall storage tidy. Homeowners tracking ${secKws[0] || "bounce consistency and storage depth"} will appreciate how flat the playing deck remains across standard residential floors—even when positioned near ${dims ? `a ${dims.label} perimeter` : "doors, shelving, or basement posts"}. If your goal is ${base.bestFor.toLowerCase()}, this model balances playability, build quality, and direct US/ES availability cleanly.`,
      `Among top contenders for ${kw}, the ${base.name} stands out by fitting realistic residential spaces (${base.minRoomDims}) rather than oversized club halls. Its ${base.keySpecs[0]} and ${base.keySpecs[1]} keep rebound predictable while ${base.keySpecs[2]} and ${base.keySpecs[3]} directly solve ${secKws[1] || "quick folding and wall clearance"}. Unlike flimsy starter frames that wobble during doubles rallies, this chassis holds seam alignment across repeated folds. Keep ${base.cons[0].toLowerCase()} in mind before ordering, verify doorway and stair turns, and match your stroke speed so ${base.bestFor.toLowerCase()} feels comfortable on every swing.`,
    ];
    rotatedProducts.push({
      ...base,
      analysis: pick(analysisTemplates, seed, i + 1),
    });
  }

  const comparisonTable = {
    caption: `Quick Room-Fit & Spec Comparison for ${item.title}`,
    headers: ["Model", "Fit Category", "Min Room Size", "Key Highlight", "Price Tier"],
    rows: rotatedProducts.map((p) => [
      p.name,
      p.fitTier,
      p.minRoomDims,
      p.keySpecs[0],
      p.priceRange || "$199 – $699",
    ]),
  };

  const h2Sets = [
    [
      "Room Clearance & Obstacle Verification Before Buying",
      "How Tabletop Thickness, Frame Architecture & Storage Depth Compare",
    ],
    [
      "Exact Behind-Baseline & Lateral Swing Math for Your Floor Plan",
      "Delivery Path, Folded Footprint & Long-Term Durability Checks",
    ],
    [
      "Space-Fit Breakdown: Regulation 9x5 vs Compact & Folded Modes",
      "Real-World Setup, Leveling & Equipment Care Tips",
    ],
  ];
  const [h2A, h2B] = pick(h2Sets, seed, 2);

  const sections = [
    {
      id: "room-clearance-verification",
      heading: h2A,
      paragraphs: [
        `Before clicking buy on any option in our ${kw} lineup, measure your actual usable rectangle at 30 inches above the floor—not bare blueprint drywall dimensions. Baseboards, wall-mounted shelving, HVAC ducts, and inward-swinging entry doors routinely subtract 18 to 36 inches from a room's listed size. ${spec.physicsNote}`,
        `Just as important is lateral clearance past the net posts. An official 5-foot-wide playing surface expands to 6 feet (72 inches) once standard clamp-on posts extend 6 inches beyond each sideline. Failing to account for that extra foot is the #1 reason players clip elbows or paddles on basement columns and garage tool chests during wide angled returns. ${spec.clearanceNote}`,
      ],
      table: {
        caption: `Clearance Matrix (${dims ? dims.label + " Room" : isCompact ? "12' × 14' Compact Room" : "16' × 20' Typical Room"})`,
        headers: ["Table Format", "Table Area", "End Runback (Each)", "Side Swing (Each)", "Playability Verdict"],
        rows: buildRoomClearanceRows(dims, isCompact),
      },
      callout: {
        label: "Field Measuring Rule",
        text: `${spec.obstacleTip} Always lay blue painter's tape on the floor to simulate the open tabletop and swing a paddle at full arm extension before accepting freight delivery.`,
      },
    },
    {
      id: "setup-storage-durability",
      heading: h2B,
      paragraphs: [
        `Equipment longevity in home environments depends far more on climate stability and folding mechanics than brochure graphics. When comparing ${secKws[0] || kw} and ${secKws[2] || "folded storage depth"}, inspect whether the chassis uses two independent wheeled halves or a single center-fold undercarriage. Two separate halves roll effortlessly through 32-inch interior doors and tight 90-degree basement stair turns while nesting tightly nose-to-nose against a single wall in 20 to 24 inches of depth.`,
        `Floor interaction also shapes daily enjoyment. Over bare garage concrete or unfinished basement slabs, pair locking swivel casters with firm interlocking sports mats or dedicated leg levelers to absorb concrete drainage pitch and keep ankles safe during quick lateral recovery steps. Finally, keep paddles and 40+ ABS balls stored in a wall rack out of direct humidity swings so rubber sheets stay grippy across seasons.`,
      ],
      bullets: [
        `Verify clear floor dimensions at 30" height including inward door arcs (30"–36" radius) and radiator or shelving protrusions.`,
        `Check shipping carton dimensions and weight—2-piece separate halves halve carry bulk on narrow basement staircases.`,
        `Confirm folded upright height (61"–66") clears overhead garage door opener rails, recessed ceiling fixtures, and basement soffits.`,
        `Match tabletop material to room humidity: 15mm–25mm MDF for climate-controlled rooms, or 6mm aluminum-composite / resin for unheated garages and patios.`,
      ],
    },
  ];

  const buyersGuide = {
    heading: `Buying Checklist: Choosing the Right Option for ${item.amazonProductFocus}`,
    paragraphs: [
      `Start your selection by verifying your room's tightest physical boundary. If clear floor length drops under 15 feet or width falls below 10 feet after subtracting columns and door swings, a 7-foot midsize table, 6-foot apartment folder, or foam-backed conversion top delivers much better swing freedom than forcing a 9×5 frame into tight drywall. Whenever your clear rectangle reaches 16' × 11' or larger, a full-size 9×5 folding table provides lasting family playability.`,
      `Next, match tabletop thickness and folding style to your space: 15mm MDF or 6mm aluminum-composite suits family rooms and garages, whereas 19mm–25mm tops with 2-inch aprons reward competitive bounce. Two-piece separate halves navigate tight basement stairs and nest under 24 inches deep against a wall. All Amazon links above route automatically to Amazon.com (US) or Amazon.es (Spain/Europe) with live pricing and delivery specs.`,
    ],
  };

  const faqs = [
    {
      question: `What is the minimum room size needed for ${kw}?`,
      answer: `${spec.minRoomSize} is the practical sweet spot for this category. Standard 9×5 regulation tables require at least 16' × 11' for comfortable family swings (or 14' × 9' for tight close-to-table rallies), while 7ft and 6ft compact tables fit cleanly inside 13' × 9.5' and 11' × 8.5' rooms.`,
    },
    {
      question: `Should I pick a 1-piece center-fold or 2-piece separate-halves frame?`,
      answer: `Choose 2-piece independent halves if you must carry cartons down narrow basement stairs, maneuver around a Lally column, or nest the table under 24 inches deep along a garage wall. One-piece center-fold models are fastest to roll straight out across flat, wide floors with zero stair turns.`,
    },
    {
      question: `How do I verify ceiling height and door clearance before ordering?`,
      answer: `Measure ceiling height above both the open court (8'0" minimum for comfortable lobs, 7'6" for flat drives) and the upright storage zone (most folded 9×5 tables stand 61"–66" tall). Open every nearby interior door to 90 degrees and ensure its swing arc stays clear of both baseline ends.`,
    },
  ];

  const article = {
    slug: item.slug,
    type: "transactional",
    cluster: item.cluster,
    title: item.title,
    metaDescription: item.metaDescription,
    primaryKeyword: item.primaryKeyword,
    secondaryKeywords: item.secondaryKeywords,
    searchIntentSummary: item.searchIntentSummary,
    amazonProductFocus: item.amazonProductFocus,
    roomSpecBadge: {
      targetRoom: dims ? `${dims.label} Residential Space` : spec.targetRoom,
      minRoomSize: spec.minRoomSize,
      tableFootprint: spec.tableFootprint,
      clearanceNote: spec.clearanceNote,
    },
    publishedAt: PUBLISHED_DATE,
    updatedAt: PUBLISHED_DATE,
    readTime: "7 min read",
    wordCount: 0,
    requiresImage: Boolean(item.requiresImage && imageMeta),
    image: imageMeta ? imageMeta.imagePath : null,
    imageAlt: imageMeta ? `${item.title} — realistic room-fit setup showing clear playing space` : null,
    imageWidth: imageMeta ? imageMeta.width : null,
    imageHeight: imageMeta ? imageMeta.height : null,
    directAnswer,
    comparisonTable,
    products: rotatedProducts,
    sections,
    buyersGuide,
    faqs,
    relatedSlugs: item.relatedClusterSlugs,
  };

  article.wordCount = countArticleWords(article);
  // Natural read-time calibration
  article.readTime = `${Math.max(5, Math.round(article.wordCount / 220))} min read`;
  return article;
}

function generateInformationalArticle(item, seed) {
  const spec = CLUSTER_SPECS[item.cluster] || CLUSTER_SPECS["room-dimensions-measurement-layout-guides"];
  const dims = extractRoomDimsFromSlug(item.slug);
  const isCompact = item.cluster === "compact-midsize-mini-tables";
  const kw = item.primaryKeyword;
  const secKws = item.secondaryKeywords || [];

  const directVariants = [
    `To answer ${kw} accurately, start with the exact open table dimensions (9'0" × 5'0" for ITTF regulation plus 6" net overhangs per side = 6'0" total width, or 7'×3.5' / 6'×3' for compact tables) and subtract them from your clear obstacle-free floor rectangle. ${spec.minRoomSize} delivers comfortable family rallies without wall collisions.`,
    `When planning around ${kw}, measure your true unobstructed rectangle at 30 inches above the floor—subtracting inward door arcs, structural columns, and wall shelving. ${spec.clearanceNote} Use the clearance table and step-by-step measurement workflow below to verify whether a regulation, folding, or compact format fits cleanly.`,
    `Getting ${kw} right prevents buying a table that traps players against drywall or blocks garage parking. Every regulation table occupies 45 square feet open (plus 12 inches of net overhang width), while folded nested halves drop to ~10 square feet against one wall. Here is the exact math and layout method.`,
  ];
  const directAnswer = pick(directVariants, seed, 0);

  const headingVariants = [
    [
      "Exact Table Footprint, Net Overhang & Clearance Breakdown",
      "Step-by-Step Room Measurement Workflow (Walls, Doors & Columns)",
      "Comparing Regulation 9x5, Midsize 7ft & Solo Playback Layouts",
      "Equipment Storage, Floor Protection & Lighting Adjustments",
    ],
    [
      "Space Budget Math: Behind-Baseline Runback vs Lateral Swing",
      "Mapping Doors, Support Posts & Furniture Before Moving Anything",
      "When to Shift Off-Center or Step Down to a Compact Table",
      "Keeping Balls Contained & Storing Folded Halves Cleanly",
    ],
    [
      "True Open & Folded Dimensions You Must Account For",
      "How to Tape-Test Your Floor Plan in 10 Minutes",
      "Ceiling Height, Stairway Turns & Delivery Path Verification",
      "Practical Room Upgrades That Expand Usable Playability",
    ],
  ];
  const [h1, h2, h3, h4] = pick(headingVariants, seed, 1);

  const sections = [
    {
      id: "clearance-breakdown",
      heading: h1,
      paragraphs: [
        `Most sizing mistakes around ${kw} happen because homeowners measure only the 9-foot by 5-foot tabletop and forget human stride length plus the 6-inch net post projection on both sides. A player holding a standard 10-inch paddle needs roughly 3.5 to 4.5 feet behind each end line for comfortable family strokes, expanding to 6 feet or more once players begin stepping back to counter topspin loops.`,
        `${spec.physicsNote} In ${dims ? `a ${dims.label} room` : "typical residential garages, basements, and spare rooms"}, calculating both end runback and side-to-side swing space immediately shows whether players can execute natural forehands without scraping knuckles against drywall, brick, or parked vehicle mirrors.`,
      ],
      table: {
        caption: `Clearance Breakdown for ${dims ? dims.label + " Space" : spec.targetRoom}`,
        headers: ["Table Configuration", "Table Area", "Rear Runback (Each End)", "Side Swing (Each Side)", "Fit Rating"],
        rows: buildRoomClearanceRows(dims, isCompact),
      },
    },
    {
      id: "measurement-workflow",
      heading: h2,
      paragraphs: [
        `Before finalizing your plan for ${kw}, measure your room at 30 inches above the floor—the exact plane of a regulation playing surface—using a digital laser distance meter or rigid steel tape. Wall trim, baseboards, basement sump enclosures, radiators, and garage storage racks frequently reduce usable width by 6 to 24 inches compared to raw framing blueprints.`,
        `Next, map every dynamic obstacle that intrudes into the perimeter during active use. Open interior doors fully to trace their 30-to-36-inch swing radius; mark structural basement Lally columns with tape; and note overhead ceiling soffits, garage door tracks, or hanging pendant fixtures. Focusing closely on ${secKws[0] || "door and column clearances"} and ${secKws[1] || "baseline runback"} ensures zero surprises on delivery day.`,
      ],
      bullets: [
        `Measure clear length wall-to-wall at 30" height, subtracting furniture, stair landings, or parked car bumpers.`,
        `Measure clear width at the center net line and subtract 6'0" (5'0" table + two 6" net clamps) to find exact lateral swing space.`,
        `Check vertical ceiling clearance directly over both baselines (8'0" comfortable for lobs) and where upright folded halves will rest (62"–66").`,
        `Verify delivery doorways (minimum 30"–32") and 90-degree stair turns—2-piece separate halves solve 95% of tight basement landings.`,
      ],
      callout: {
        label: "Pro Floor-Tape Test",
        text: `${spec.obstacleTip} Lay blue painter's tape along the exact table outline and have two family members shadow-swing forehands and backhands at every corner.`,
      },
    },
    {
      id: "layout-options-comparison",
      heading: h3,
      paragraphs: [
        `When your floor-tape check around ${kw} reveals less than 3 feet behind one baseline or under 2.5 feet on one sideline, you still have three reliable engineering fixes before giving up on home table tennis. First, shift the table 6 to 12 inches laterally off-center so a basement column or credenza sits on the backhand side rather than obstructing wide forehand swings.`,
        `Second, consider stepping down from an ITTF 9'×5' deck to a 7'×3.5' midsize or 6'×3' apartment compact table. Keeping the regulation 30-inch height while trimming 24 to 36 inches of length immediately restores full arm extension and turns a frustrating wall-bumping room into a lively rally space. Third, for solo practice in short rooms, pushing one end of a 9×5 table within 18 inches of a rear wall and clamping a ball-feeding robot with a catch net unlocks 6+ feet of hitting depth on your active side.`,
      ],
    },
    {
      id: "storage-lighting-care",
      heading: h4,
      paragraphs: [
        `Long-term satisfaction with ${kw} depends heavily on how smoothly your room transitions back to everyday life—whether parking a vehicle in a two-car garage or hosting guests in a finished basement. Independent two-piece rollaway halves nest flush against one wall in 18 to 24 inches of floor depth, whereas flat-folding 6ft compact tables and foam-backed conversion tops tuck behind sofas, under beds, or inside 36-inch hallway closets.`,
        `Pair your layout with three low-cost comfort upgrades: swap harsh bare bulbs for diffused 5000K LED fixtures aligned parallel to the sidelines to eliminate glare; lay firm interlocking PVC or rubber court tiles over slick concrete to protect knees and caster grip; and mount a compact wooden wall rack for paddles and 40+ ABS balls so equipment never clutters tight perimeter walkways.`,
      ],
    },
  ];

  // Add a compact 5th section on odd seeds for natural word-count & structure variation (950–1,260 words)
  if (seed % 2 === 1) {
    sections.push({
      id: "common-layout-mistakes",
      heading: "Common Room-Sizing Mistakes & Quick Fixes",
      paragraphs: [
        `The single most frequent error homeowners make when planning ${kw} is confusing bare storage fit with playable swing clearance. A 9'×5' table physically fits through the door of a 12'×10' room, yet leaves barely 18 inches behind each baseline—forcing cramped wrist flicks instead of real strokes. Always budget human stance depth plus paddle reach before committing to table length.`,
        `A second overlooked detail is climate and acoustics. Unheated garages and damp basements warp untreated indoor MDF tops within two seasons; installing a 6mm aluminum-composite table or running a 50% RH dehumidifier safeguards flatness year-round. Adding dark surround barriers or heavy curtains behind bright windows also sharpens white 40+ ball visibility while stopping stray balls from rolling under shelving and parked vehicles.`,
      ],
    });
  }

  const faqs = [
    {
      question: `How much clearance behind the table do I need for ${kw}?`,
      answer: `Target at least 3.5 to 4.5 feet behind each baseline for relaxed family rallies and 6 to 8 feet for aggressive topspin loops. If one end has less than 3 feet due to a wall or door, switch to a 7ft midsize table or use control-rated 5-ply paddles to keep shots shorter.`,
    },
    {
      question: `Do standard ping-pong net posts affect room width calculations?`,
      answer: `Yes. Official ITTF clamp-on posts extend 6 inches (15.25 cm) past each sideline, increasing total mid-table width from 5'0" to 6'0". Subtract 6 full feet from your clear wall-to-wall width before dividing by two to find your true left and right lateral swing margins.`,
    },
    {
      question: `How much floor space does a folding table take when stored?`,
      answer: `Most two-piece nesting 9×5 indoor and garage tables fold down to roughly 60"–64" wide by 18"–26" deep and 61"–66" tall—taking roughly 10 square feet flush against one wall so cars or furniture fit right back into the room.`,
    },
  ];

  const article = {
    slug: item.slug,
    type: "informational",
    cluster: item.cluster,
    title: item.title,
    metaDescription: item.metaDescription,
    primaryKeyword: item.primaryKeyword,
    secondaryKeywords: item.secondaryKeywords,
    searchIntentSummary: item.searchIntentSummary,
    amazonProductFocus: item.amazonProductFocus,
    roomSpecBadge: {
      targetRoom: dims ? `${dims.label} Floor Plan` : spec.targetRoom,
      minRoomSize: spec.minRoomSize,
      tableFootprint: spec.tableFootprint,
      clearanceNote: spec.clearanceNote,
    },
    publishedAt: PUBLISHED_DATE,
    updatedAt: PUBLISHED_DATE,
    readTime: "5 min read",
    wordCount: 0,
    requiresImage: false,
    image: null,
    imageAlt: null,
    imageWidth: null,
    imageHeight: null,
    directAnswer,
    sections,
    faqs,
    relatedSlugs: item.relatedClusterSlugs,
  };

  article.wordCount = countArticleWords(article);
  article.readTime = `${Math.max(4, Math.round(article.wordCount / 220))} min read`;
  return article;
}

function rebuildArticlesIndex(plan) {
  const index = [];
  for (const item of plan) {
    if (item.status !== "completed") continue;
    const artPath = path.join(ARTICLES_DIR, `${item.slug}.json`);
    if (!fs.existsSync(artPath)) continue;
    const art = JSON.parse(fs.readFileSync(artPath, "utf8"));
    index.push({
      slug: art.slug,
      type: art.type,
      cluster: art.cluster,
      title: art.title,
      metaDescription: art.metaDescription,
      primaryKeyword: art.primaryKeyword,
      wordCount: art.wordCount,
      requiresImage: Boolean(art.type === "transactional" && art.requiresImage && art.image),
      image: art.image || null,
      imageWidth: art.imageWidth || null,
      imageHeight: art.imageHeight || null,
      imageAlt: art.imageAlt || null,
      readTime: art.readTime,
      updatedAt: art.updatedAt,
    });
  }
  fs.writeFileSync(INDEX_PATH, JSON.stringify(index) + "\n", "utf8");
  return index.length;
}

async function processSelection(plan, indices) {
  const usedPrompts = loadUsedPrompts();
  let imagesGenerated = 0;

  for (const idx of indices) {
    const item = plan[idx];
    const seed = hashSeed(item.slug);
    let imageMeta = null;

    if (item.type === "transactional" && item.requiresImage === true) {
      imageMeta = await generateImageForItem(item, idx, usedPrompts);
      saveUsedPrompts(usedPrompts);
      if (!imageMeta.cached) imagesGenerated++;
      console.log(
        `  [IMG ${usedPrompts.length}/20] ${item.slug}.webp (${(imageMeta.bytes / 1024).toFixed(1)} KB, ${imageMeta.width}x${imageMeta.height}${imageMeta.cached ? ", cached" : ""})`
      );
    }

    const article =
      item.type === "transactional"
        ? generateTransactionalArticle(item, seed, imageMeta)
        : generateInformationalArticle(item, seed);

    const floor = item.type === "transactional" ? 1100 : 850;
    if (article.wordCount < floor) {
      throw new Error(`Word count gate failed on ${item.slug}: ${article.wordCount} < ${floor}`);
    }

    fs.writeFileSync(
      path.join(ARTICLES_DIR, `${item.slug}.json`),
      JSON.stringify(article) + "\n",
      "utf8"
    );
    plan[idx].status = "completed";
  }

  savePlan(plan);
  const indexed = rebuildArticlesIndex(plan);
  return { processed: indices.length, imagesGenerated, indexed };
}

function parseArgs() {
  const args = process.argv.slice(2);
  return {
    pilot: args.includes("--pilot"),
    all: args.includes("--all"),
    limit: args.includes("--limit") ? Number(args[args.indexOf("--limit") + 1]) || 25 : 25,
    batchSize: args.includes("--batch-size") ? Number(args[args.indexOf("--batch-size") + 1]) || 25 : 25,
  };
}

async function main() {
  const opts = parseArgs();
  const plan = loadPlan();

  if (opts.pilot) {
    const imgTransIdx = plan.findIndex(
      (i) => i.status === "pending" && i.type === "transactional" && i.requiresImage === true
    );
    const noImgTransIdx = plan.findIndex(
      (i) => i.status === "pending" && i.type === "transactional" && i.requiresImage === false
    );
    const infoIdx = plan.findIndex((i) => i.status === "pending" && i.type === "informational");
    const targets = [imgTransIdx, noImgTransIdx, infoIdx].filter((x) => x >= 0);
    if (targets.length === 0) {
      console.log("Pilot items already completed.");
      return;
    }
    const res = await processSelection(plan, targets);
    console.log(
      `STAGE 1 PILOT DONE: processed=${res.processed}, newImages=${res.imagesGenerated}, totalIndexed=${res.indexed}`
    );
    return;
  }

  const getNextBatchIndices = (size) => {
    // Priority 1: pending requiresImage === true transactional items (fills Home 20/20 gallery immediately in Batch 1)
    const pendingImg = [];
    const pendingRest = [];
    for (let i = 0; i < plan.length; i++) {
      if (plan[i].status !== "pending") continue;
      if (plan[i].type === "transactional" && plan[i].requiresImage === true) {
        pendingImg.push(i);
      } else {
        pendingRest.push(i);
      }
    }
    return [...pendingImg, ...pendingRest].slice(0, size);
  };

  if (opts.all) {
    let batchNum = 0;
    while (true) {
      const batch = getNextBatchIndices(opts.batchSize);
      if (batch.length === 0) break;
      batchNum++;
      const res = await processSelection(plan, batch);
      if (batchNum === 1 || batchNum % 10 === 0 || res.indexed === plan.length) {
        console.log(
          `Batch #${batchNum} saved: +${res.processed} articles (newImages=${res.imagesGenerated}) -> ${res.indexed}/${plan.length} completed`
        );
      }
    }
    console.log(`ALL BATCHES COMPLETE: ${plan.filter((i) => i.status === "completed").length}/${plan.length} completed.`);
    return;
  }

  const batch = getNextBatchIndices(opts.limit);
  if (batch.length === 0) {
    console.log("No pending items remaining in data/seo-plan.json.");
    return;
  }
  const res = await processSelection(plan, batch);
  console.log(
    `BATCH COMPLETE: +${res.processed} articles (newImages=${res.imagesGenerated}) -> ${res.indexed}/${plan.length} completed`
  );
}

main().catch((err) => {
  console.error("PRODUCE-BATCH ERROR:", err);
  process.exit(1);
});
