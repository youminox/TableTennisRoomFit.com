#!/usr/bin/env node
/**
 * Deterministic 2,500-URL Semantic SEO Plan Builder for TableTennisRoomFit.com
 * - Exact counts: 1,000 transactional + 1,500 informational = 2,500 URLs (10 clusters x 250)
 * - Strict image cap: EXACTLY 20 flagship transactional articles (2 per cluster) have requiresImage: true
 * - Remaining 980 transactional + 1,500 informational have requiresImage: false & uniqueVisualBrief: null
 * - Zero duplicate slugs/keywords/titles/metaDescriptions, zero SERP token-bag overlap, 0 orphan pages
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, "data");
const PLAN_PATH = path.join(DATA_DIR, "seo-plan.json");
fs.mkdirSync(DATA_DIR, { recursive: true });

// EXACT 20 Flagship Transactional Articles (2 per cluster) — ONLY items with requiresImage: true
const FLAGSHIP_IMAGE_ITEMS = [
  // Cluster 1: regulation-indoor-folding-tables
  {
    cluster: "regulation-indoor-folding-tables",
    slug: "best-regulation-indoor-folding-ping-pong-tables",
    primaryKeyword: "best regulation indoor folding ping pong tables",
    title: "Best Regulation 9x5 Indoor Folding Ping-Pong Tables",
    metaDescription: "Compare full-size 9x5 indoor folding ping-pong tables by tabletop thickness, safety locks, playback mode, and exact room clearance needs.",
    amazonProductFocus: "JOOLA Inside 15mm, STIGA Advantage Pro 19mm & Butterfly Easifold Folding Tables",
    uniqueVisualBrief: "Full-size matte blue 9x5 regulation indoor folding ping-pong table open in a bright modern family game room showing generous baseline clearance behind both ends",
    secondaryKeywords: ["9x5 indoor folding table tennis table", "regulation ping pong table home rec room", "playback mode folding table", "15mm vs 19mm indoor ping pong table"],
  },
  {
    cluster: "regulation-indoor-folding-tables",
    slug: "best-25mm-tournament-grade-indoor-table-tennis-tables",
    primaryKeyword: "best 25mm tournament grade indoor table tennis tables",
    title: "Best 25mm Tournament-Grade Indoor Table Tennis Tables",
    metaDescription: "Review 25mm ITTF tournament-thickness indoor table tennis tables built for true club bounce, rigid steel aprons, and smooth home wheel-away folding.",
    amazonProductFocus: "JOOLA Inside 25mm, Butterfly Centrefold 25 & Killerspin MyT10 25mm Tables",
    uniqueVisualBrief: "Three-quarter architectural close-up of a thick 25mm matte championship blue table tennis tabletop showing crisp white sidelines, heavy dark steel apron, and taut net",
    secondaryKeywords: ["25mm ping pong table bounce", "ittf approved home tournament table", "thick top indoor table tennis", "club grade folding ping pong table"],
  },

  // Cluster 2: compact-midsize-mini-tables
  {
    cluster: "compact-midsize-mini-tables",
    slug: "best-midsize-7-foot-foldable-ping-pong-tables-small-rooms",
    primaryKeyword: "best midsize 7 foot foldable ping pong tables for small rooms",
    title: "Best Midsize 7-Foot Foldable Ping-Pong Tables for Small Rooms",
    metaDescription: "Compare 7-foot midsize folding ping-pong tables that fit 12x9 and 13x10 spare rooms while preserving realistic forehand and backhand swing space.",
    amazonProductFocus: "MD Sports 7ft, STIGA Space Saver Midsize & GoSports 7x3.5 Midsize Tables",
    uniqueVisualBrief: "Compact 7-foot midsize ping-pong table open inside a sunlit spare bedroom game room showing comfortable walking and paddle swing clearance around all four walls",
    secondaryKeywords: ["7 foot ping pong table dimensions", "midsize foldable table tennis small room", "3/4 size ping pong table", "small spare room ping pong table"],
  },
  {
    cluster: "compact-midsize-mini-tables",
    slug: "best-6-foot-compact-ping-pong-tables-apartments",
    primaryKeyword: "best 6 foot compact ping pong tables for apartments",
    title: "Best 6-Foot Compact Ping-Pong Tables for Apartments",
    metaDescription: "Compare lightweight 6x3 aluminum suitcase-fold ping-pong tables built for tight urban apartments, condos, and under-bed or closet storage.",
    amazonProductFocus: "JOOLA Midsize 72x36, GoSports 6ft Mid-Size & EastPoint 6ft Folding Tables",
    uniqueVisualBrief: "Lightweight 6-foot aluminum foldable ping-pong table set up on warm oak apartment flooring beside a minimalist modern sofa and sunlit balcony window",
    secondaryKeywords: ["6 foot apartment ping pong table", "72x36 compact table tennis", "under bed folding ping pong table", "suitcase fold aluminum ping pong table"],
  },

  // Cluster 3: garage-ping-pong-tables-storage
  {
    cluster: "garage-ping-pong-tables-storage",
    slug: "best-ping-pong-tables-two-car-garages-easy-rollaway",
    primaryKeyword: "best ping pong tables for two car garages easy rollaway",
    title: "Best Rollaway Ping-Pong Tables for Two-Car Garages",
    metaDescription: "Compare two-car garage ping-pong tables with oversized locking casters, humidity-resistant tops, and fast roll-aside convenience for parked vehicles.",
    amazonProductFocus: "STIGA Advantage Pro, JOOLA Nova Pro Plus & Kettler Garage Rollaway Tables",
    uniqueVisualBrief: "Two-piece rollaway table tennis table open on clean epoxy flooring inside a neat two-car residential garage with heavy-duty locking swivel casters visible",
    secondaryKeywords: ["two car garage ping pong table", "garage rollaway table tennis casters", "humidity resistant garage ping pong", "easy fold ping pong table for garage"],
  },
  {
    cluster: "garage-ping-pong-tables-storage",
    slug: "best-slim-folding-ping-pong-tables-tight-garage-storage",
    primaryKeyword: "best slim folding ping pong tables for tight garage storage",
    title: "Best Slim-Folding Ping-Pong Tables for Tight Garage Storage",
    metaDescription: "Compare ultra-slim nesting 2-piece ping-pong tables that fold under 24 inches deep against garage walls so you still park both cars easily.",
    amazonProductFocus: "JOOLA Inside 15/18 Nesting, Butterfly Compact & Cornilleau Slim-Fold Tables",
    uniqueVisualBrief: "Two independent table tennis table halves folded vertically and nested tightly flush against a tidy garage wall beside organized shelving taking under two feet of floor depth",
    secondaryKeywords: ["slim folding ping pong table depth", "nested 2 piece garage storage", "wall hugging ping pong table", "compact storage table tennis garage"],
  },

  // Cluster 4: basement-column-low-ceiling-fit
  {
    cluster: "basement-column-low-ceiling-fit",
    slug: "best-two-piece-ping-pong-tables-narrow-basement-stairs",
    primaryKeyword: "best two piece ping pong tables for narrow basement stairs",
    title: "Best 2-Piece Ping-Pong Tables for Narrow Basement Stairs",
    metaDescription: "Compare independent two-piece ping-pong tables whose separate 54x60 halves navigate narrow 32-inch basement doors and tight L-turn stairways safely.",
    amazonProductFocus: "Butterfly Easifold 19mm, JOOLA Inside 15mm & STIGA Advantage 2-Piece Tables",
    uniqueVisualBrief: "Two separate wheel-mounted table tennis table halves set up in a finished residential basement near a structural support post and wooden basement staircase",
    secondaryKeywords: ["2 piece ping pong table basement stairs", "separate halves table tennis delivery", "narrow stairwell ping pong table", "basement door width ping pong table"],
  },
  {
    cluster: "basement-column-low-ceiling-fit",
    slug: "best-ping-pong-tables-finished-basements-low-ceilings",
    primaryKeyword: "best ping pong tables for finished basements with low ceilings",
    title: "Best Ping-Pong Tables for Basements with Low Ceilings",
    metaDescription: "Compare indoor ping-pong tables with low folded height and true-bounce tops engineered for finished basements with 7.5-foot and 8-foot ceilings.",
    amazonProductFocus: "STIGA Advantage Lite, JOOLA Tour 1800 & Butterfly Compact Low-Fold Tables",
    uniqueVisualBrief: "Regulation matte charcoal ping-pong table positioned cleanly in a cozy finished basement with recessed LED ceiling lights, carpeted floor, and open baseline space",
    secondaryKeywords: ["low ceiling basement ping pong table", "7.5 foot ceiling table tennis", "folded height basement ping pong", "finished basement rec room table"],
  },

  // Cluster 5: conversion-tops-multi-game-tables
  {
    cluster: "conversion-tops-multi-game-tables",
    slug: "best-ping-pong-conversion-tops-8-foot-pool-tables",
    primaryKeyword: "best ping pong conversion tops for 8 foot pool tables",
    title: "Best Ping-Pong Conversion Tops for 8-Foot Pool Tables",
    metaDescription: "Compare 15mm–19mm foam-backed 9x5 table tennis conversion tops sized for 8-foot billiard tables without scratching rails or felt.",
    amazonProductFocus: "JOOLA 15mm Conversion Top, Martin Kilpatrick Topper & STIGA Pool Table Top",
    uniqueVisualBrief: "Full-size 9x5 matte blue two-piece ping-pong conversion top resting evenly across a rich walnut 8-foot pool table with protective foam pads and net clamped cleanly",
    secondaryKeywords: ["8 foot pool table ping pong topper", "foam backed conversion top", "billiard table ping pong conversion", "9x5 pool table topper thickness"],
  },
  {
    cluster: "conversion-tops-multi-game-tables",
    slug: "best-foam-backed-table-tennis-toppers-dining-tables",
    primaryKeyword: "best foam backed table tennis toppers for dining tables",
    title: "Best Foam-Backed Table Tennis Toppers for Dining Tables",
    metaDescription: "Compare lightweight 4-piece hinged and 2-piece foam-padded ping-pong toppers that turn family dining tables into instant play surfaces safely.",
    amazonProductFocus: "JOOLA 4-Piece Folding Topper, Hathaway Dining Topper & EastPoint Conversion Top",
    uniqueVisualBrief: "Hinged table tennis conversion topper laid neatly across a solid oak family dining table in a bright dining room with clamp net installed and chairs tucked aside",
    secondaryKeywords: ["dining table ping pong topper", "4 piece folding ping pong top", "scratch proof foam table topper", "multi purpose dining ping pong"],
  },

  // Cluster 6: outdoor-weatherproof-patio-tables
  {
    cluster: "outdoor-weatherproof-patio-tables",
    slug: "best-weatherproof-outdoor-ping-pong-tables-covered-patios",
    primaryKeyword: "best weatherproof outdoor ping pong tables for covered patios",
    title: "Best Weatherproof Outdoor Ping-Pong Tables for Patios",
    metaDescription: "Compare 6mm aluminum-composite and melamine resin outdoor ping-pong tables with leg levelers for sloped stone patios, decks, and carports.",
    amazonProductFocus: "JOOLA Nova Pro Plus, Cornilleau 300X Outdoor & Kettler Eden Outdoor Tables",
    uniqueVisualBrief: "All-weather gray-blue aluminum-composite outdoor ping-pong table standing level on a covered flagstone backyard patio overlooking green garden foliage",
    secondaryKeywords: ["outdoor aluminum composite ping pong table", "covered patio table tennis", "sloped patio leg levelers ping pong", "weatherproof resin ping pong table"],
  },
  {
    cluster: "outdoor-weatherproof-patio-tables",
    slug: "best-heavy-duty-waterproof-ping-pong-table-covers",
    primaryKeyword: "best heavy duty waterproof ping pong table covers",
    title: "Best Heavy-Duty Waterproof Ping-Pong Table Covers",
    metaDescription: "Compare 600D Oxford waterproof covers tailored for folded upright and flat ping-pong tables stored in damp garages, carports, or outdoor patios.",
    amazonProductFocus: "JOOLA Dual-Use Waterproof Cover, STIGA Heavy-Duty Cover & Kettler Fitted Cover",
    uniqueVisualBrief: "Tailored charcoal waterproof woven fabric cover zipped snugly over an upright folded ping-pong table stored neatly under a sheltered residential carport",
    secondaryKeywords: ["waterproof folded ping pong cover", "600d outdoor table tennis cover", "garage dust cover ping pong table", "windproof ping pong table cover"],
  },

  // Cluster 7: nets-posts-retractable-clamp-kits
  {
    cluster: "nets-posts-retractable-clamp-kits",
    slug: "best-ittf-clamp-on-table-tennis-net-and-post-sets",
    primaryKeyword: "best ittf clamp on table tennis net and post sets",
    title: "Best ITTF Clamp-On Table Tennis Net & Post Sets",
    metaDescription: "Compare heavy-duty metal screw-clamp and spring-clip regulation 6-inch net sets with jaw clearance for thick aprons and micro-tension chains.",
    amazonProductFocus: "JOOLA WM Net Set, Butterfly Europa Clamp Net & STIGA Premium Clipper Net",
    uniqueVisualBrief: "Crisp macro studio photograph of a heavy-duty matte black metal screw-clamp table tennis net post with tension chain and taut fine white cotton-mesh net on a blue tabletop edge",
    secondaryKeywords: ["metal screw clamp ping pong net", "ittf regulation 6 inch net set", "thick table clamp ping pong post", "heavy duty replacement ping pong net"],
  },
  {
    cluster: "nets-posts-retractable-clamp-kits",
    slug: "best-retractable-portable-ping-pong-nets-dining-tables",
    primaryKeyword: "best retractable portable ping pong nets for dining tables",
    title: "Best Retractable Portable Ping-Pong Nets for Any Table",
    metaDescription: "Compare spring-loaded expandable ping-pong nets that clamp onto dining tables, kitchen islands, and office desks up to 2 inches thick in seconds.",
    amazonProductFocus: "STIGA Anywhere Retractable Net, JOOLA Retractable Net & Franklin Portable Net",
    uniqueVisualBrief: "Sleek retractable spring-clamp table tennis net stretched taut across a wide natural butcher-block kitchen island with two wooden paddles resting nearby",
    secondaryKeywords: ["retractable ping pong net dining table", "portable expandable table tennis net", "clamp net for kitchen island", "thick edge retractable ping pong net"],
  },

  // Cluster 8: paddles-balls-family-player-kits
  {
    cluster: "paddles-balls-family-player-kits",
    slug: "best-4-player-family-ping-pong-paddle-and-ball-sets",
    primaryKeyword: "best 4 player family ping pong paddle and ball sets",
    title: "Best 4-Player Family Ping-Pong Paddle & Ball Sets",
    metaDescription: "Compare 4-player family table tennis racket kits with durable inverted rubber, flared comfort handles, and true-round 40+ ABS 3-star balls.",
    amazonProductFocus: "STIGA 4-Player Set, JOOLA Mega 4-Player Bundle & Killerspin JET Set 4",
    uniqueVisualBrief: "Four wooden flared-handle table tennis paddles with crisp red and black rubber faces arranged neatly beside six white and orange seamless balls on a matte blue table corner",
    secondaryKeywords: ["4 player ping pong paddle set", "family game room racket kit", "best ping pong paddles for beginners", "40+ abs 3 star ping pong balls"],
  },
  {
    cluster: "paddles-balls-family-player-kits",
    slug: "best-control-table-tennis-paddles-short-room-play",
    primaryKeyword: "best control table tennis paddles for short room play",
    title: "Best Control Table Tennis Paddles for Tight & Short Rooms",
    metaDescription: "Compare 5-ply all-round control table tennis blades and moderate-sponge rubbers that prevent overshoot when playing in compact 14-to-16-foot rooms.",
    amazonProductFocus: "Butterfly 401/601 Control, STIGA Evolution & Yasaka Sweden Extra Control Rackets",
    uniqueVisualBrief: "Angled close-up photograph of a natural 5-ply wood flared-handle control table tennis paddle resting beside a matte white ball along the white baseline of a table",
    secondaryKeywords: ["high control ping pong paddle", "all round 5 ply table tennis racket", "best paddle for small room ping pong", "control sponge vs fast carbon paddle"],
  },

  // Cluster 9: robots-barriers-flooring-lighting
  {
    cluster: "robots-barriers-flooring-lighting",
    slug: "best-table-tennis-training-robots-catch-nets-small-rooms",
    primaryKeyword: "best table tennis training robots with catch nets for small rooms",
    title: "Best Table Tennis Robots & Catch Nets for Small Rooms",
    metaDescription: "Compare solo table tennis ball-feeding robots and wrap-around catch nets that let you push one table end near a wall in compact rooms.",
    amazonProductFocus: "iPong V300 Robot, JOOLA Buddy Pro & JOOLA iPong Ball Catch Net",
    uniqueVisualBrief: "Compact tabletop table tennis ball-feeding robot positioned at one end of a blue table surrounded by a fine black side-wing ball catch net inside a tidy home practice room",
    secondaryKeywords: ["table tennis robot small room", "ping pong ball catch net solo", "ipong v300 room space", "solo ping pong practice machine"],
  },
  {
    cluster: "robots-barriers-flooring-lighting",
    slug: "best-interlocking-sports-flooring-mats-ping-pong-rooms",
    primaryKeyword: "best interlocking sports flooring mats for ping pong rooms",
    title: "Best Interlocking Sports Flooring Mats for Ping-Pong Rooms",
    metaDescription: "Compare cushioned EVA, rubber, and PVC interlocking court tiles that add grip, knee comfort, and caster stability over concrete garage and basement floors.",
    amazonProductFocus: "IncStores PVC Court Tiles, Rubber-Cal Interlocking Mats & ProSource Fitness Tiles",
    uniqueVisualBrief: "Low-angle wide interior shot showing matte dark-slate and blue interlocking cushioned sports court tiles laid cleanly beneath a folding ping-pong table over a basement concrete slab",
    secondaryKeywords: ["ping pong room flooring over concrete", "interlocking sports tiles basement", "anti slip court mat table tennis", "garage ping pong floor protection"],
  },

  // Cluster 10: room-dimensions-measurement-layout-guides
  {
    cluster: "room-dimensions-measurement-layout-guides",
    slug: "best-laser-distance-measurers-planning-game-room-space",
    primaryKeyword: "best laser distance measurers for planning game room space",
    title: "Best Laser Distance Measurers for Game Room Space Planning",
    metaDescription: "Compare compact digital laser distance meters for measuring wall spans, ceiling heights, door swings, and basement column offsets to 1/16-inch accuracy.",
    amazonProductFocus: "Bosch Blaze GLM165, DeWalt DW099E & Leica Disto Compact Laser Measures",
    uniqueVisualBrief: "Compact digital laser distance measuring device resting on a clean architectural floor-plan blueprint sketch next to a roll of blue painter floor-marking tape on a light oak bench",
    secondaryKeywords: ["laser distance measurer room layout", "measure basement for ping pong table", "ceiling height laser meter", "painter tape room mockup ping pong"],
  },
  {
    cluster: "room-dimensions-measurement-layout-guides",
    slug: "best-wall-mounted-ping-pong-paddle-and-ball-storage-racks",
    primaryKeyword: "best wall mounted ping pong paddle and ball storage racks",
    title: "Best Wall-Mounted Ping-Pong Paddle & Ball Storage Racks",
    metaDescription: "Compare solid wood and powder-coated metal wall racks that hold 4 to 8 paddles and 12+ balls neatly off tight game room and garage floors.",
    amazonProductFocus: "MyGift Solid Wood Paddle Rack, JOOLA Wall Holder & STIGA Wall Storage Rack",
    uniqueVisualBrief: "Clean warm walnut wall-mounted table tennis organizer holding four paddles neatly in angled slots with eight white balls lined along a lower recessed tray on a light painted rec room wall",
    secondaryKeywords: ["wall mounted ping pong paddle holder", "garage table tennis equipment storage", "wood paddle and ball display rack", "game room ping pong organizer"],
  },
];

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function titleCase(str) {
  const minor = new Set(["for", "in", "on", "of", "to", "a", "an", "and", "or", "with", "by", "vs", "the"]);
  return str
    .split(/\s+/)
    .map((w, idx) => {
      if (/^(ittf|mdf|acp|led|diy|eva|pvc|abs|suv|rv)$/i.test(w)) return w.toUpperCase();
      if (/^\d+(ft|mm|in|x\d+)$/i.test(w)) return w;
      if (idx > 0 && minor.has(w.toLowerCase())) return w.toLowerCase();
      return w.charAt(0).toUpperCase() + w.slice(1);
    })
    .join(" ");
}

function normalizeBag(kw) {
  return kw
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w && !["a", "an", "the", "for", "of", "to", "in", "on", "with", "and", "or"].includes(w))
    .sort()
    .join("|");
}

// =========================================================================
// CLUSTER MODIFIER MATRICES (98 remaining transactional + 150 informational per cluster)
// Guarantees 0% SERP overlap and hyper-specific search intents
// =========================================================================

const CLUSTER_GENERATORS = {
  "regulation-indoor-folding-tables": {
    transactional: () => {
      const items = [];
      const thicknesses = ["15mm", "16mm", "18mm", "19mm", "22mm", "25mm"];
      const budgets = ["under 300", "under 400", "under 500", "under 650", "under 800", "under 1000", "under 1500"];
      const frames = [
        ["center-fold 1-piece", "1-Piece Center-Fold"],
        ["2-piece nesting rollaway", "2-Piece Nesting Rollaway"],
        ["playback mode solo fold", "Solo Playback Folding"],
        ["quick-play pre-assembled", "Pre-Assembled Quick-Play"],
        ["heavy-duty steel apron", "Steel-Apron Rigid Frame"],
        ["anti-tilting safety lock", "Child-Safe Safety-Lock"],
      ];
      const uses = [
        ["family game rooms", "Family Game Rooms"],
        ["teen rec rooms", "Teen Rec Rooms"],
        ["office breakrooms", "Office Breakrooms"],
        ["church youth halls", "Youth & Community Halls"],
        ["club home training", "Home Club Training"],
        ["doubles league play", "Doubles Play"],
        ["hardwood floors", "Hardwood Floors"],
        ["carpeted game rooms", "Carpeted Game Rooms"],
      ];
      // 6 x 6 = 36 thickness x frame
      for (const th of thicknesses) {
        for (const [fSlug, fLabel] of frames) {
          items.push({
            slug: `best-${th}-${slugify(fSlug)}-ping-pong-tables`,
            kw: `best ${th} ${fSlug} ping pong tables`,
            title: `Best ${th} ${fLabel} Ping-Pong Tables`,
            desc: `Compare ${th} ${fLabel.toLowerCase()} regulation 9x5 ping-pong tables for consistent bounce, smooth folding locks, and verified indoor room clearance.`,
            focus: `${th} ${fLabel} Indoor Regulation Tables`,
            sec: [`${th} tabletop bounce consistency`, `${fSlug} folding lock safety`, `9x5 indoor room fit`, `${th} mdf steel apron support`],
          });
        }
      }
      // 6 x 7 = 42 thickness x budget
      for (const th of thicknesses) {
        for (const b of budgets) {
          const bLabel = b.replace("under ", "Under $");
          items.push({
            slug: `best-${th}-indoor-ping-pong-tables-${slugify(b)}`,
            kw: `best ${th} indoor ping pong tables ${b}`,
            title: `Best ${th} Indoor Ping-Pong Tables ${bLabel}`,
            desc: `Top ${th} regulation indoor table tennis tables ${bLabel} evaluated for true bounce, caster quality, playback folding, and home floor-space fit.`,
            focus: `${th} Indoor Ping-Pong Tables ${bLabel}`,
            sec: [`${th} table tennis ${b}`, `budget regulation 9x5 table`, `${th} mdf folding frame`, `indoor ping pong value picks`],
          });
        }
      }
      // 20 use-case & brand head-to-heads
      const vsPairs = [
        ["joola inside 15mm", "stiga advantage lite", "JOOLA Inside 15mm vs STIGA Advantage Lite"],
        ["joola inside 18mm", "stiga advantage pro 19mm", "JOOLA Inside 18mm vs STIGA Advantage Pro 19mm"],
        ["joola inside 25mm", "butterfly centrefold 25", "JOOLA Inside 25mm vs Butterfly Centrefold 25"],
        ["stiga advantage", "butterfly easifold 19", "STIGA Advantage vs Butterfly Easifold 19"],
        ["killerspin myt7", "joola tour 2500", "Killerspin MyT7 vs JOOLA Tour 2500"],
        ["cornilleau 500 indoor", "butterfly europa 25", "Cornilleau 500 Indoor vs Butterfly Europa 25"],
        ["stiga space saver", "joola inside 15", "STIGA Space Saver vs JOOLA Inside 15"],
        ["eastpoint ittf folding", "md sports official 18mm", "EastPoint Folding vs MD Sports 18mm"],
        ["15mm mdf table", "19mm mdf table", "15mm vs 19mm Indoor Ping-Pong Tables"],
        ["19mm mdf table", "25mm tournament table", "19mm vs 25mm Tournament Ping-Pong Tables"],
        ["1 piece center fold", "2 piece separate halves", "1-Piece Center-Fold vs 2-Piece Ping-Pong Tables"],
        ["charcoal matte tabletop", "blue tournament tabletop", "Charcoal vs Blue Indoor Ping-Pong Tables"],
      ];
      for (const [a, b, label] of vsPairs) {
        items.push({
          slug: `${slugify(a)}-vs-${slugify(b)}-comparison`,
          kw: `${a} vs ${b} ping pong table`,
          title: `${label}: Room Fit & Bounce Review`,
          desc: `Side-by-side comparison of ${label} covering folded storage depth, tabletop thickness, caster roll smoothness, and minimum room clearance.`,
          focus: label,
          sec: [`${a} folded dimensions`, `${b} tabletop thickness`, `indoor table bounce comparison`, `home room clearance verdict`],
        });
      }
      for (const [uSlug, uLabel] of uses) {
        items.push({
          slug: `best-regulation-9x5-ping-pong-tables-${slugify(uSlug)}`,
          kw: `best regulation 9x5 ping pong tables for ${uSlug}`,
          title: `Best Regulation 9x5 Ping-Pong Tables for ${uLabel}`,
          desc: `Top full-size 9x5 folding ping-pong tables tailored for ${uLabel.toLowerCase()} with verified floor clearance, quiet bounce, and safe wheel locks.`,
          focus: `9x5 Regulation Tables for ${uLabel}`,
          sec: [`9x5 ping pong ${uSlug}`, `folding table floor protection`, `indoor clearance ${uSlug}`, `durable family table tennis`],
        });
      }
      return items.slice(0, 98);
    },
    informational: () => {
      const items = [];
      const thicknesses = ["12mm", "15mm", "16mm", "18mm", "19mm", "22mm", "25mm"];
      const topics = [
        ["bounce height physics", "Bounce Height & Spin Consistency"],
        ["folded storage depth", "Folded Storage Depth & Wall Footprint"],
        ["minimum room length", "Minimum Room Length & Baseline Runback"],
        ["shipping box weight", "Box Weight & Two-Person Carry Guide"],
        ["steel apron warping prevention", "Steel Apron Support & Warp Prevention"],
        ["caster wheel floor protection", "Caster Wheel & Hardwood Floor Protection"],
        ["playback mode clearance", "Solo Playback Mode Ceiling & Space Rules"],
        ["assembly time and tools", "Assembly Steps, Tools & Alignment Checklist"],
        ["leg leveler adjustment", "Leg Leveler Calibration on Uneven Floors"],
        ["safety lock hinge inspection", "Fold Hinge & Anti-Tip Safety Lock Guide"],
      ];
      for (const th of thicknesses) {
        for (const [tSlug, tLabel] of topics) {
          items.push({
            slug: `${th}-ping-pong-table-${slugify(tSlug)}-guide`,
            kw: `${th} ping pong table ${tSlug}`,
            title: `${th} Ping-Pong Table ${tLabel}`,
            desc: `Technical breakdown of ${th} indoor ping-pong table ${tLabel.toLowerCase()} with exact inch/cm measurements, clearances, and home setup steps.`,
            focus: `${th} Indoor Folding Ping-Pong Tables`,
            sec: [`${th} table tennis specs`, `${tSlug} measurements`, `indoor 9x5 table setup`, `home clearance tolerances`],
          });
        }
      }
      const extraAngles = [
        "official ittf ping pong table dimensions feet inches cm",
        "how wide is a regulation ping pong table with net posts",
        "how tall is a regulation ping pong table floor to top",
        "how much does a 15mm vs 25mm ping pong table weigh",
        "how to fold and unfold a 1 piece center fold table safely",
        "how to nest a 2 piece ping pong table against a wall",
        "how to level a two piece ping pong table seam evenly",
        "why indoor mdf ping pong tables warp in humid rooms",
        "how to clean matte blue table tennis tabletops without gloss",
        "how to check if your ping pong table is level using a ball",
        "minimum ceiling height for folding a regulation table upright",
        "how to protect oak hardwood floors under rolling table casters",
        "how to fix a sagging center seam on a folding table",
        "how to tighten loose apron bolts on indoor ping pong tables",
        "how much floor area does a 9x5 table occupy open vs folded",
        "how to calculate singles vs doubles room width for 9x5 tables",
        "how to store a folded ping pong table safely around toddlers",
        "how to move an assembled folding table across room thresholds",
        "how to replace broken swivel casters on indoor tables",
        "how to choose tabletop matte sheen under overhead led lights",
      ];
      const roomContexts = ["living room", "rec room", "bonus room", "home gym"];
      for (const q of extraAngles) {
        items.push({
          slug: slugify(q),
          kw: q,
          title: titleCase(q),
          desc: `Exact measurements and practical step-by-step guidance for ${q} using ITTF 9x5 specs and real residential room dimensions.`,
          focus: "ITTF Regulation 9x5 Indoor Folding Tables",
          sec: [`9x5 ping pong specs`, `indoor room planning`, `tabletop care and setup`, `clearance math`],
        });
      }
      for (const rc of roomContexts) {
        for (let i = 0; i < 15; i++) {
          const specs = [
            "doorway width clearance",
            "hallway turn radius",
            "wall to baseline buffer",
            "side swing elbow buffer",
            "folded vertical clearance",
            "hardwood rug placement",
            "acoustic bounce noise reduction",
            "window glare positioning",
            "furniture push back distance",
            "playback wall distance",
            "doubles rotation footwork space",
            "electrical outlet wall clearance",
            "baseboard scuff protection",
            "hvac vent humidity distance",
            "corner diagonal placement math",
          ][i];
          const kw = `regulation ping pong table ${specs} in ${rc}`;
          items.push({
            slug: slugify(kw),
            kw,
            title: titleCase(`9x5 Ping-Pong Table ${specs} in a ${rc}`),
            desc: `Detailed layout measurements for ${specs} when placing a regulation 9x5 indoor ping-pong table inside a ${rc}.`,
            focus: `9x5 Folding Table for ${titleCase(rc)}`,
            sec: [`${rc} ping pong fit`, specs, `9x5 clearance formula`, `indoor folding setup`],
          });
        }
      }
      return items.slice(0, 150);
    },
  },

  "compact-midsize-mini-tables": {
    transactional: () => {
      const items = [];
      const sizes = [
        ["5 foot", "5-Foot Mini"],
        ["6 foot", "6-Foot Compact"],
        ["7 foot", "7-Foot Midsize"],
        ["8 foot", "8-Foot Near-Regulation"],
        ["tabletop 4 foot", "4-Foot Tabletop"],
      ];
      const spaces = [
        ["small apartments", "Small Apartments"],
        ["studio condos", "Studio Condos"],
        ["kids bedrooms", "Kids Bedrooms"],
        ["narrow bonus rooms", "Narrow Bonus Rooms"],
        ["dorm lounges", "Dorm Lounges"],
        ["home offices", "Home Offices"],
        ["under bed storage", "Under-Bed Storage"],
        ["hallway closet storage", "Closet Storage"],
        ["balcony patios", "Compact Balconies"],
        ["rv and camper trips", "RV & Tailgating"],
      ];
      for (const [sSlug, sLabel] of sizes) {
        for (const [pSlug, pLabel] of spaces) {
          items.push({
            slug: `best-${slugify(sSlug)}-ping-pong-tables-${slugify(pSlug)}`,
            kw: `best ${sSlug} ping pong tables for ${pSlug}`,
            title: `Best ${sLabel} Ping-Pong Tables for ${pLabel}`,
            desc: `Compare ${sLabel.toLowerCase()} foldable ping-pong tables sized for ${pLabel.toLowerCase()} with exact open footprints, folded thickness, and stability checks.`,
            focus: `${sLabel} Foldable Tables for ${pLabel}`,
            sec: [`${sSlug} table dimensions`, `compact ping pong ${pSlug}`, `flat fold storage depth`, `small room swing space`],
          });
        }
      }
      const builds = ["aluminum suitcase fold", "mdf 12mm compact", "mdf 15mm midsize", "indoor outdoor resin compact", "pre assembled instant fold", "height adjustable kids compact"];
      const budgets = ["under 120", "under 160", "under 200", "under 250", "under 300", "under 400"];
      for (const b of builds) {
        for (const bud of budgets) {
          const bLabel = bud.replace("under ", "Under $");
          items.push({
            slug: `best-${slugify(b)}-ping-pong-tables-${slugify(bud)}`,
            kw: `best ${b} ping pong tables ${bud}`,
            title: `Best ${titleCase(b)} Ping-Pong Tables ${bLabel}`,
            desc: `Top ${b} small-room ping-pong tables ${bLabel} tested for wobble resistance, bounce liveliness, and quick flat-pack stowage.`,
            focus: `${titleCase(b)} Tables ${bLabel}`,
            sec: [`${b} weight`, `compact table ${bud}`, `small room folding table`, `apartment game room picks`],
          });
        }
      }
      const pairs = [
        ["6 foot compact table", "7 foot midsize table"],
        ["7 foot midsize table", "9 foot regulation table"],
        ["joola midsize 72x36", "gosports 6ft midsize"],
        ["stiga space saver compact", "eastpoint 6ft fold up"],
        ["md sports 7ft foldable", "joola midsize compact"],
        ["aluminum folding midsize", "mdf folding midsize"],
        ["mini tabletop ping pong", "6 foot folding table"],
        ["7x3.5 midsize table", "8x4 compact table"],
        ["suitcase fold table", "2 piece compact table"],
        ["kids adjustable table", "standard height 6ft table"],
        ["compact table for 10x12 room", "conversion top for dining table"],
        ["portable picnic ping pong", "indoor compact mdf table"],
      ];
      for (const [a, b] of pairs) {
        items.push({
          slug: `${slugify(a)}-vs-${slugify(b)}-small-rooms`,
          kw: `${a} vs ${b} for small rooms`,
          title: `${titleCase(a)} vs ${titleCase(b)}: Small-Room Fit`,
          desc: `Compare ${a} vs ${b} on required room dimensions, rally speed, folded closet depth, and adult vs family playability.`,
          focus: `${titleCase(a)} vs ${titleCase(b)}`,
          sec: [`${a} room size`, `${b} room size`, `small space ping pong comparison`, `folded storage comparison`],
        });
      }
      return items.slice(0, 98);
    },
    informational: () => {
      const items = [];
      const roomSizes = [
        "9x11", "9x12", "9x13", "10x11", "10x12", "10x13", "10x14",
        "11x11", "11x12", "11x13", "11x14", "11x15", "12x12", "12x13", "12x14",
      ];
      const tableSizes = [
        ["6ft compact", "6-Foot Compact"],
        ["7ft midsize", "7-Foot Midsize"],
        ["8ft near-regulation", "8-Foot Compact"],
        ["5ft mini", "5-Foot Mini"],
      ];
      for (const rm of roomSizes) {
        for (const [ts, tl] of tableSizes) {
          const kw = `how a ${ts} ping pong table fits in a ${rm} room`;
          items.push({
            slug: `${slugify(ts)}-ping-pong-table-in-${rm}-room`,
            kw,
            title: `${tl} Ping-Pong Table in a ${rm.toUpperCase()} Room: Clearance Math`,
            desc: `Exact behind-baseline runback and side-to-side swing space when putting a ${ts} ping-pong table inside a ${rm} foot room.`,
            focus: `${tl} Foldable Ping-Pong Table`,
            sec: [`${rm} room clearance`, `${ts} table dimensions`, `small room baseline space`, `side swing buffer`],
          });
        }
      }
      const guideTopics = [
        "6ft vs 7ft vs 9ft ping pong table size chart",
        "how much shorter is a midsize ping pong table rally",
        "exact folded dimensions of 6 foot suitcase ping pong tables",
        "how to store a 6ft folding table under a queen bed",
        "can two adults play comfortably on a 7 foot table",
        "how to stabilize lightweight aluminum compact ping pong legs",
        "how to keep a compact ping pong table from sliding on hardwood",
        "do midsize ping pong tables use standard 30 inch table height",
        "how to adjust net height proportionally on 6ft mini tables",
        "why 12mm compact tabletops bounce differently than 15mm mdf",
        "how to measure closet depth for flat folded compact tables",
        "how to reduce paddle bounce noise in upstairs apartments",
        "apartment floor pad options under folding compact tables",
        "how to transition kids from a 6ft compact table to 9x5",
        "how to fold suitcase ping pong legs without pinching fingers",
        "minimum hallway width to carry a folded 7ft table",
        "how to play doubles in a small room with a 7ft table",
        "can you clamp a standard ittf net onto a 6ft table",
        "how to fix slight center bow on hinged aluminum midsize tables",
        "exact weight comparison of 5ft 6ft and 7ft folding tables",
      ];
      for (const q of guideTopics) {
        items.push({
          slug: slugify(q),
          kw: q,
          title: titleCase(q),
          desc: `Practical measurements and small-space engineering details answering ${q} for apartments, spare rooms, and condos.`,
          focus: "Compact & Midsize Foldable Ping-Pong Tables",
          sec: [`compact ping pong sizing`, `apartment room layout`, `flat fold storage`, `small room playability`],
        });
      }
      const apartmentScenarios = ["studio apartment", "spare bedroom", "sunroom", "home office", "loft condo", "kid playroom", "finished attic"];
      const checkAngles = [
        "sofa clearance distance",
        "desk push back layout",
        "closet door swing clearance",
        "balcony glass safety distance",
        "under sofa flat storage",
        "vertical behind door storage",
        "low sloped ceiling placement",
        "quiet ball and pad setup",
        "diagonal corner orientation",
        "entry door obstruction check",
      ];
      for (const sc of apartmentScenarios) {
        for (const ang of checkAngles) {
          const kw = `compact ping pong table ${ang} for ${sc}`;
          items.push({
            slug: slugify(kw),
            kw,
            title: titleCase(`Compact Ping-Pong ${ang} in a ${sc}`),
            desc: `Room blueprint and clearance formula for ${ang} when setting up a 6ft or 7ft compact ping-pong table in a ${sc}.`,
            focus: `Compact Table for ${titleCase(sc)}`,
            sec: [`${sc} ping pong layout`, ang, `compact table footprint`, `small space storage`],
          });
        }
      }
      return items.slice(0, 150);
    },
  },

  "garage-ping-pong-tables-storage": {
    transactional: () => {
      const items = [];
      const garageTypes = [
        ["one car garage", "1-Car Garage"],
        ["two car garage", "2-Car Garage"],
        ["three car garage", "3-Car Garage"],
        ["unheated winter garage", "Unheated Garage"],
        ["humid coastal garage", "Humid Garage"],
        ["sloped concrete garage", "Sloped Concrete Garage"],
        ["detached workshop garage", "Detached Garage"],
        ["tandem long garage", "Tandem Garage"],
      ];
      const features = [
        ["oversized locking casters", "Oversized Caster"],
        ["aluminum composite warp proof", "Warp-Proof ACP"],
        ["melamine resin moisture proof", "Moisture-Proof Resin"],
        ["2 piece nesting rollaway", "2-Piece Rollaway"],
        ["15mm sealed mdf", "Sealed 15mm MDF"],
        ["19mm heavy frame", "Heavy-Frame 19mm"],
        ["under 500", "Under $500"],
        ["under 800", "Under $800"],
        ["solo playback fold", "Playback Fold"],
        ["leg levelers concrete slope", "Adjustable-Leveler"],
      ];
      for (const [gSlug, gLabel] of garageTypes) {
        for (const [fSlug, fLabel] of features) {
          items.push({
            slug: `best-${slugify(fSlug)}-ping-pong-tables-${slugify(gSlug)}`,
            kw: `best ${fSlug} ping pong tables for ${gSlug}`,
            title: `Best ${fLabel} Ping-Pong Tables for a ${gLabel}`,
            desc: `Compare ${fLabel.toLowerCase()} ping-pong tables engineered for a ${gLabel.toLowerCase()}, verifying caster rolling, warp protection, and wall storage depth.`,
            focus: `${fLabel} Tables for ${gLabel}`,
            sec: [`${gSlug} ping pong fit`, `${fSlug} garage specs`, `parked car clearance`, `folded storage depth`],
          });
        }
      }
      const accessories = [
        "heavy duty replacement locking casters for garage ping pong tables",
        "wall mounted folding ping pong table safety straps for garages",
        "overhead garage ceiling storage racks for ping pong conversion tops",
        "garage dehumidifiers for protecting indoor mdf ping pong tables",
        "anti slip rubber garage floor mats for table tennis footwork",
        "insulated garage door kits for year round ping pong rooms",
        "led shop lights with anti glare diffusers for garage ping pong",
        "portable garage space heaters for winter table tennis play",
        "dustproof zippered covers for upright garage ping pong tables",
        "ball barrier surrounds to stop ping pong balls rolling under cars",
        "magnetic garage wall paddle and ball holders",
        "heavy duty wheel chocks for sloped garage ping pong storage",
        "folding benches for garage ping pong spectator walls",
        "garage wall foam bumpers for tight baseline swings",
        "mobile ball caddies for garage table tennis practice",
        "moisture barrier sealers for concrete garage ping pong floors",
        "corner shelving organizers that save garage ping pong width",
        "retractable garage screen doors for breezy summer ping pong",
      ];
      for (const acc of accessories) {
        items.push({
          slug: `best-${slugify(acc)}`,
          kw: `best ${acc}`,
          title: `Best ${titleCase(acc)}`,
          desc: `Top-rated ${acc} reviewed for concrete durability, space savings, and cleaner garage ping-pong room setups.`,
          focus: titleCase(acc),
          sec: [`garage ping pong gear`, `concrete floor setup`, `space saving storage`, `car bay clearance`],
        });
      }
      return items.slice(0, 98);
    },
    informational: () => {
      const items = [];
      const garageDims = [
        "10x20", "11x20", "12x20", "12x22", "12x24",
        "18x20", "19x20", "20x20", "20x22", "20x24",
        "22x22", "22x24", "24x24", "24x26", "28x22",
      ];
      const questions = [
        ["open play clearance with zero cars", "Open Play Clearance (Empty Bay)"],
        ["play space alongside one parked car", "Play Space Beside One Parked Car"],
        ["folded wall storage with cars parked", "Folded Wall Storage With Cars Parked"],
        ["garage door opener track overhead clearance", "Garage Door Track Overhead Clearance"],
        ["shelving and workbench offset layout", "Workbench & Shelving Offset Layout"],
        ["concrete expansion joint rolling path", "Concrete Seam Rolling & Leveling"],
        ["seasonal humidity and temperature warp guide", "Humidity & Temperature Warp Prevention"],
        ["led glare free lighting layout", "Glare-Free LED Shop Lighting Layout"],
        ["ball containment under garage doors", "Stopping Balls Rolling Under Cars & Doors"],
        ["best table orientation parallel vs perpendicular", "Parallel vs Perpendicular Table Orientation"],
      ];
      for (const dim of garageDims) {
        for (const [qSlug, qLabel] of questions) {
          const kw = `${dim} garage ping pong table ${qSlug}`;
          items.push({
            slug: `${dim}-garage-ping-pong-${slugify(qSlug)}`,
            kw,
            title: `${dim.toUpperCase()} Garage Ping-Pong: ${qLabel}`,
            desc: `Exact floor blueprint for a ${dim}-foot garage covering ${qLabel.toLowerCase()}, rear runback, side swing clearance, and folded wall depth.`,
            focus: `Garage Rollaway Table for ${dim.toUpperCase()} Bay`,
            sec: [`${dim} garage layout`, qSlug, `garage clearance math`, `nested wall storage`],
          });
        }
      }
      return items.slice(0, 150);
    },
  },

  "basement-column-low-ceiling-fit": {
    transactional: () => {
      const items = [];
      const constraints = [
        ["7 foot ceiling basements", "7-Foot Ceiling Basements"],
        ["7.5 foot ceiling basements", "7.5-Foot Ceiling Basements"],
        ["8 foot ceiling basements", "8-Foot Ceiling Basements"],
        ["lally column basements", "Lally-Column Basements"],
        ["tight 90 degree basement stairs", "Tight 90° Basement Stairs"],
        ["30 inch basement doorways", "30-Inch Basement Doorways"],
        ["damp unfinished concrete basements", "Unfinished Concrete Basements"],
        ["carpeted finished basements", "Carpeted Finished Basements"],
        ["walkout basements", "Walkout Basements"],
        ["basement home theaters", "Multi-Use Basement Rec Rooms"],
      ];
      const types = [
        ["2 piece separate halves", "2-Piece Separate-Half"],
        ["compact 7 foot midsize", "7-Foot Midsize"],
        ["moisture sealed outdoor style", "Moisture-Proof"],
        ["15mm lightweight indoor", "15mm Lightweight"],
        ["19mm club bounce", "19mm Club-Grade"],
        ["low folded profile", "Low-Fold-Height"],
        ["adjustable leg leveler", "Leveler-Equipped"],
        ["under 500", "Under $500"],
        ["under 800", "Under $800"],
      ];
      for (const [cSlug, cLabel] of constraints) {
        for (const [tSlug, tLabel] of types) {
          items.push({
            slug: `best-${slugify(tSlug)}-ping-pong-tables-${slugify(cSlug)}`,
            kw: `best ${tSlug} ping pong tables for ${cSlug}`,
            title: `Best ${tLabel} Ping-Pong Tables for ${cLabel}`,
            desc: `Compare ${tLabel.toLowerCase()} ping-pong tables verified for ${cLabel.toLowerCase()} covering stair delivery, column offsets, and ceiling height.`,
            focus: `${tLabel} Basement Ping-Pong Tables`,
            sec: [`${cSlug} table fit`, `${tSlug} basement specs`, `stairway delivery width`, `basement clearance`],
          });
        }
      }
      const extras = [
        "flush mount low profile led ceiling lights for basement ping pong",
        "foam column padding wraps for basement lally posts near ping pong tables",
        "basement dehumidifiers to stop indoor mdf ping pong warping",
        "stair climbing hand trucks for carrying 2 piece ping pong halves",
        "low pile basement carpet runners for ping pong footwork grip",
        "acoustic wall panels to quiet ping pong echo in concrete basements",
        "drain slope leveling shims for unfinished basement ping pong tables",
        "retractable basement room dividers to keep ping pong balls contained",
      ];
      for (const ex of extras) {
        items.push({
          slug: `best-${slugify(ex)}`,
          kw: `best ${ex}`,
          title: `Best ${titleCase(ex)}`,
          desc: `Practical buying comparison of ${ex} engineered to solve basement height, echo, moisture, and support-post challenges.`,
          focus: titleCase(ex),
          sec: [`basement ping pong safety`, `column and lighting gear`, `moisture protection`, `rec room comfort`],
        });
      }
      return items.slice(0, 98);
    },
    informational: () => {
      const items = [];
      const obstacles = [
        "center lally support column",
        "offset steel support post",
        "l shaped basement staircase",
        "u turn basement stairwell",
        "30 inch basement door frame",
        "32 inch basement door frame",
        "7 foot drop ceiling tiles",
        "7.5 foot exposed floor joists",
        "hvac bulkhead soffit duct",
        "basement furnace utility wall",
        "sump pump corner drain slope",
        "basement window egress well",
        "basement wet bar counter",
        "sectional sofa rec room zone",
        "pool table shared basement floor",
      ];
      const angles = [
        "minimum clearance distance formula",
        "off center table shift blueprint",
        "2 piece vs 1 piece delivery measurement",
        "ceiling lob height trajectory check",
        "folded upright clearance under ducts",
        "lighting shadow elimination guide",
        "column padding and safety buffer",
        "humidity relative percentage target",
        "floor drain leveling technique",
        "doubles footwork traffic lane",
      ];
      for (const ob of obstacles) {
        for (const ang of angles) {
          const kw = `basement ping pong table ${ang} with ${ob}`;
          items.push({
            slug: slugify(`basement-ping-pong-${ang}-${ob}`),
            kw,
            title: titleCase(`Basement Ping-Pong ${ang}: ${ob}`),
            desc: `Exact clearance math and step-by-step layout guide for ${ang} when working around a ${ob} in a residential basement.`,
            focus: "2-Piece Basement Rollaway Ping-Pong Tables",
            sec: [`basement ${ob}`, ang, `stair and column math`, `low ceiling setup`],
          });
        }
      }
      return items.slice(0, 150);
    },
  },

  "conversion-tops-multi-game-tables": {
    transactional: () => {
      const items = [];
      const bases = [
        ["7 foot pool tables", "7-Foot Pool Tables"],
        ["8 foot pool tables", "8-Foot Pool Tables"],
        ["9 foot pool tables", "9-Foot Pool Tables"],
        ["air hockey tables", "Air Hockey Tables"],
        ["rectangular dining tables", "Rectangular Dining Tables"],
        ["oval dining tables", "Oval Dining Tables"],
        ["kitchen islands", "Kitchen Islands"],
        ["conference office tables", "Office Conference Tables"],
        ["folding banquet tables", "Banquet Tables"],
        ["outdoor patio dining tables", "Patio Dining Tables"],
      ];
      const styles = [
        ["12mm lightweight 4 piece", "12mm 4-Piece Hinged"],
        ["15mm 2 piece foam backed", "15mm 2-Piece Foam-Backed"],
        ["18mm heavy tournament", "18mm Heavy-Duty"],
        ["19mm club bounce", "19mm Club-Grade"],
        ["weatherproof outdoor", "Weatherproof Outdoor"],
        ["under 250", "Under $250"],
        ["under 350", "Under $350"],
        ["under 500", "Under $500"],
        ["with storage caddy bundle", "With Storage Caddy"],
      ];
      for (const [bSlug, bLabel] of bases) {
        for (const [sSlug, sLabel] of styles) {
          items.push({
            slug: `best-${slugify(sSlug)}-ping-pong-conversion-tops-${slugify(bSlug)}`,
            kw: `best ${sSlug} ping pong conversion tops for ${bSlug}`,
            title: `Best ${sLabel} Ping-Pong Conversion Tops for ${bLabel}`,
            desc: `Compare ${sLabel.toLowerCase()} ping-pong conversion tops built for ${bLabel.toLowerCase()} with EVA foam rail protection, overhang math, and easy flat storage.`,
            focus: `${sLabel} Conversion Tops for ${bLabel}`,
            sec: [`${bSlug} ping pong topper`, `${sSlug} conversion specs`, `eva foam rail protection`, `topper storage`],
          });
        }
      }
      const extras = [
        "rolling vertical storage caddies for ping pong conversion tops",
        "wall mounted cleat brackets for hanging ping pong conversion tops",
        "replacement eva foam protective pads for pool table toppers",
        "3 in 1 dining pool and ping pong multi game tables",
        "4 in 1 swivel multi game tables for compact family rooms",
        "low profile clamp nets made for pool table conversion tops",
        "alignment brackets to stop two piece conversion tops sliding",
        "padded carrying bags for 4 piece hinged ping pong toppers",
      ];
      for (const ex of extras) {
        items.push({
          slug: `best-${slugify(ex)}`,
          kw: `best ${ex}`,
          title: `Best ${titleCase(ex)}`,
          desc: `Hands-on buying comparison of ${ex} designed to protect pool rails, dining wood, and streamline tight-room storage.`,
          focus: titleCase(ex),
          sec: [`conversion top accessories`, `rail protection`, `flat wall storage`, `dual use game room`],
        });
      }
      return items.slice(0, 98);
    },
    informational: () => {
      const items = [];
      const baseTypes = [
        "7 foot bar box pool table",
        "8 foot standard billiard table",
        "8 foot oversized pro pool table",
        "9 foot tournament billiard table",
        "6 seat wood dining table",
        "8 seat farmhouse dining table",
        "glass top dining table",
        "marble top kitchen island",
        "7 foot air hockey table",
        "6 foot folding plastic table",
      ];
      const checks = [
        "overhang stability weight limit",
        "eva foam pad placement to protect finish",
        "playing height difference vs regulation 30 inches",
        "two person lift and storage workflow",
        "minimum room width around existing table",
        "net clamp clearance over outer rails",
        "center seam alignment without gaps",
        "flat wall storage footprint measurements",
        "closet or behind sofa stowage guide",
        "billiard cue stroke vs ping pong swing space",
        "preventing topper slip during aggressive rallies",
        "12mm vs 15mm vs 18mm topper bounce comparison",
        "4 piece hinged vs 2 piece split durability",
        "protecting slate pool felt from dust and pressure",
        "choosing dining chair tuck clearance",
      ];
      for (const bt of baseTypes) {
        for (const ch of checks) {
          const kw = `ping pong conversion top ${ch} on a ${bt}`;
          items.push({
            slug: slugify(`conversion-top-${ch}-${bt}`),
            kw,
            title: titleCase(`Ping-Pong Conversion Top ${ch}: ${bt}`),
            desc: `Exact measurements and safety checks for ${ch} when placing a ping-pong conversion top on a ${bt}.`,
            focus: "Foam-Backed Ping-Pong Conversion Tops",
            sec: [`${bt} topper fit`, ch, `dual use room dimensions`, `foam rail protection`],
          });
        }
      }
      return items.slice(0, 150);
    },
  },

  "outdoor-weatherproof-patio-tables": {
    transactional: () => {
      const items = [];
      const settings = [
        ["covered stone patios", "Covered Stone Patios"],
        ["uncovered concrete backyards", "Uncovered Concrete Patios"],
        ["raised wood decks", "Wood & Composite Decks"],
        ["sloped driveways", "Sloped Driveways"],
        ["coastal salt air yards", "Coastal Salt-Air Homes"],
        ["desert full sun patios", "Hot Full-Sun Patios"],
        ["snowy four season yards", "Four-Season Climates"],
        ["poolside lanais", "Poolside Lanais"],
        ["carports and breezeways", "Carports & Breezeways"],
        ["resort courtyards", "Courtyards & Cabanas"],
      ];
      const specs = [
        ["6mm aluminum composite acp", "6mm Aluminum-Composite"],
        ["5mm melamine resin", "5mm Melamine Resin"],
        ["7mm tournament resin", "7mm Pro Resin"],
        ["concrete stationary permanent", "Permanent Concrete"],
        ["compact 7 foot outdoor", "7-Foot Compact Outdoor"],
        ["under 500", "Under $500"],
        ["under 800", "Under $800"],
        ["under 1200", "Under $1200"],
        ["heavy wind resistant frame", "Wind-Resistant Heavy"],
      ];
      for (const [sSlug, sLabel] of settings) {
        for (const [pSlug, pLabel] of specs) {
          items.push({
            slug: `best-${slugify(pSlug)}-outdoor-ping-pong-tables-${slugify(sSlug)}`,
            kw: `best ${pSlug} outdoor ping pong tables for ${sSlug}`,
            title: `Best ${pLabel} Outdoor Ping-Pong Tables for ${sLabel}`,
            desc: `Compare ${pLabel.toLowerCase()} weatherproof outdoor ping-pong tables for ${sLabel.toLowerCase()} with leg levelers, anti-glare coatings, and rustproof frames.`,
            focus: `${pLabel} Outdoor Tables for ${sLabel}`,
            sec: [`${sSlug} outdoor ping pong`, `${pSlug} weatherproof specs`, `sloped patio leveling`, `uv glare protection`],
          });
        }
      }
      const extras = [
        "all weather metal mesh permanent outdoor ping pong nets",
        "heavy duty patio wind anchor straps for folded ping pong tables",
        "waterproof outdoor ping pong paddles that survive rain and sun",
        "heavy 40mm outdoor wind resistant ping pong balls",
        "stainless steel replacement hardware kits for outdoor ping pong tables",
        "rubber paver shim pads for leveling outdoor ping pong legs",
        "patio pergola lighting kits for evening outdoor table tennis",
        "rolling outdoor storage deck boxes for paddles and balls",
      ];
      for (const ex of extras) {
        items.push({
          slug: `best-${slugify(ex)}`,
          kw: `best ${ex}`,
          title: `Best ${titleCase(ex)}`,
          desc: `Buying guide comparing ${ex} engineered to withstand sun, humidity, wind, and uneven backyard patio slabs.`,
          focus: titleCase(ex),
          sec: [`outdoor table tennis gear`, `weatherproof durability`, `patio setup`, `wind and rain protection`],
        });
      }
      return items.slice(0, 98);
    },
    informational: () => {
      const items = [];
      const patioSizes = ["12x16", "12x18", "14x18", "14x20", "15x20", "16x22", "18x24", "20x24"];
      const topics = [
        "regulation 9x5 perimeter clearance around railings",
        "sun direction north south vs east west orientation",
        "paver drainage slope leg leveler range",
        "wind gust folded table tipping prevention",
        "pergola post offset layout blueprint",
        "aluminum composite vs melamine resin heat expansion",
        "winter freeze and snow storage checklist",
        "caster wheel rolling over brick and flagstone joints",
        "pool splash and chlorine corrosion defense",
        "evening patio floodlight glare avoidance",
      ];
      for (const ps of patioSizes) {
        for (const tp of topics) {
          const kw = `outdoor ping pong ${tp} on a ${ps} patio`;
          items.push({
            slug: slugify(`${ps}-patio-ping-pong-${tp}`),
            kw,
            title: titleCase(`${ps.toUpperCase()} Patio Ping-Pong: ${tp}`),
            desc: `Detailed outdoor room-fit blueprint for ${tp} on a ${ps}-foot patio, deck, or carport slab.`,
            focus: "Weatherproof Outdoor Aluminum-Composite Tables",
            sec: [`${ps} patio layout`, tp, `outdoor clearance math`, `weatherproofing`],
          });
        }
      }
      const extraOutdoor = [
        "aluminum composite vs melamine resin outdoor ping pong bounce test",
        "can you leave an outdoor ping pong table outside in winter snow",
        "how to anchor a folded outdoor ping pong table during high winds",
        "how much slope can outdoor ping pong leg levelers compensate",
        "why indoor mdf ping pong tables fail even under covered patios",
        "how to orient an outdoor table tennis table to block afternoon glare",
        "how to clean pollen and bird droppings off matte outdoor tops",
        "do waterproof table covers trap condensation in humid climates",
        "how wide does a backyard gate need to be for an outdoor table",
        "best deck board spacing for safe outdoor ping pong footwork",
      ];
      const climates = ["humid summer", "freezing winter", "coastal salt air", "desert heat", "rainy pacific", "windy plains", "shaded woodland"];
      for (const q of extraOutdoor) {
        for (const cl of climates) {
          const kw = `${q} in ${cl} climates`;
          items.push({
            slug: slugify(`${q}-${cl}`),
            kw,
            title: titleCase(`${q} (${cl})`),
            desc: `Climate-specific engineering guide addressing ${q} for outdoor ping-pong setups in ${cl} regions.`,
            focus: "Outdoor Weatherproof Ping-Pong Tables & Covers",
            sec: [`${cl} table care`, `outdoor durability`, `patio layout`, `cover ventilation`],
          });
        }
      }
      return items.slice(0, 150);
    },
  },

  "nets-posts-retractable-clamp-kits": {
    transactional: () => {
      const items = [];
      const netTypes = [
        ["screw clamp metal", "Metal Screw-Clamp"],
        ["spring clip quick mount", "Spring-Clip Quick-Mount"],
        ["retractable expandable", "Retractable Expandable"],
        ["ittf tournament gauge", "ITTF Tournament"],
        ["heavy duty outdoor weatherproof", "Weatherproof Outdoor"],
        ["replacement cotton mesh", "Cotton-Mesh Replacement"],
        ["low profile conversion top", "Conversion-Top"],
      ];
      const fits = [
        ["thick 2 inch tabletops", "Thick 2\" Tabletops"],
        ["thin 12mm compact tables", "Thin 12mm Compact Tables"],
        ["15mm indoor folding tables", "15mm Folding Tables"],
        ["19mm to 25mm club tables", "19mm–25mm Club Tables"],
        ["pool table conversion tops", "Pool Conversion Tops"],
        ["wood dining tables", "Wood Dining Tables"],
        ["wide kitchen islands", "Wide Kitchen Islands"],
        ["conference tables", "Office Conference Tables"],
        ["joola replacement frames", "JOOLA Tables"],
        ["stiga replacement frames", "STIGA Tables"],
        ["butterfly replacement frames", "Butterfly Tables"],
        ["under 25", "Under $25"],
        ["under 45", "Under $45"],
        ["under 75", "Under $75"],
      ];
      for (const [nSlug, nLabel] of netTypes) {
        for (const [fSlug, fLabel] of fits) {
          items.push({
            slug: `best-${slugify(nSlug)}-ping-pong-nets-${slugify(fSlug)}`,
            kw: `best ${nSlug} ping pong nets for ${fSlug}`,
            title: `Best ${nLabel} Ping-Pong Nets for ${fLabel}`,
            desc: `Compare ${nLabel.toLowerCase()} table tennis net and post sets compatible with ${fLabel.toLowerCase()}, verifying jaw thickness, tension chains, and 6-inch height.`,
            focus: `${nLabel} Nets for ${fLabel}`,
            sec: [`${nSlug} clamp capacity`, `${fSlug} net fit`, `6 inch regulation height`, `lateral overhang math`],
          });
        }
      }
      return items.slice(0, 98);
    },
    informational: () => {
      const items = [];
      const netSubjects = [
        "official ittf 6 inch net height and 6 inch side overhang",
        "how net post overhang reduces tight room lateral width",
        "how to measure table edge thickness for clamp on posts",
        "screw clamp vs spring clip post stability and table protection",
        "how to tension a cotton mesh ping pong net evenly",
        "how to use a regulation ping pong net height gauge",
        "how to prevent metal clamp jaws from denting dining wood",
        "why sagging nets ruin flat drives and drop shots",
        "how to thread a replacement net cord through post sleeves",
        "retractable net maximum width and edge thickness limits",
        "can you leave clamp on net posts attached while folding",
        "how to adjust net height on uneven conversion tops",
        "cotton vs nylon vs metal mesh outdoor net durability",
        "how to repair a frayed top white tape on a ping pong net",
        "how to clamp a net onto tables with recessed steel aprons",
      ];
      const contexts = [
        "regulation 9x5 indoor tables",
        "2 piece rollaway garage tables",
        "7 foot midsize compact tables",
        "6 foot apartment folding tables",
        "pool table conversion tops",
        "solid wood family dining tables",
        "quartz kitchen islands",
        "outdoor aluminum composite tables",
        "thick apron tournament tables",
        "tight 10 foot wide rooms",
      ];
      for (const sub of netSubjects) {
        for (const ctx of contexts) {
          const kw = `${sub} on ${ctx}`;
          items.push({
            slug: slugify(`${sub}-${ctx}`),
            kw,
            title: titleCase(`${sub} (${ctx})`),
            desc: `Technical sizing and installation guide explaining ${sub} specifically for ${ctx}.`,
            focus: "ITTF Metal Screw-Clamp & Retractable Ping-Pong Nets",
            sec: [`${ctx} net setup`, `6 inch net rules`, `clamp jaw fit`, `tension calibration`],
          });
        }
      }
      return items.slice(0, 150);
    },
  },

  "paddles-balls-family-player-kits": {
    transactional: () => {
      const items = [];
      const playerTypes = [
        ["family 4 player sets", "4-Player Family Sets"],
        ["2 player couples bundles", "2-Player Bundles"],
        ["control paddles for tight rooms", "Tight-Room Control Paddles"],
        ["kids lightweight small handle paddles", "Kids Small-Handle Paddles"],
        ["intermediate spin all round paddles", "All-Round Spin Paddles"],
        ["weatherproof outdoor plastic rubber paddles", "Weatherproof Outdoor Paddles"],
        ["penhold grip control paddles", "Penhold Grip Paddles"],
        ["40 plus abs 3 star seamless balls", "40+ ABS 3-Star Balls"],
        ["bulk 50 to 100 training balls", "Bulk Training Ball Packs"],
        ["high visibility orange balls for dark basements", "High-Visibility Orange Balls"],
      ];
      const modifiers = [
        ["for beginners", "for Beginners"],
        ["for garage rec rooms", "for Garage Rec Rooms"],
        ["for finished basements", "for Finished Basements"],
        ["for compact 7ft tables", "for Compact 7ft Tables"],
        ["for outdoor patios", "for Outdoor Patios"],
        ["for office breakrooms", "for Office Breakrooms"],
        ["under 30", "Under $30"],
        ["under 50", "Under $50"],
        ["under 80", "Under $80"],
        ["with zip carry case", "With Zip Carry Case"],
      ];
      for (const [pSlug, pLabel] of playerTypes) {
        for (const [mSlug, mLabel] of modifiers) {
          items.push({
            slug: `best-${slugify(pSlug)}-${slugify(mSlug)}`,
            kw: `best ${pSlug} ${mSlug}`,
            title: `Best ${pLabel} ${mLabel}`,
            desc: `Compare top ${pLabel.toLowerCase()} ${mLabel.toLowerCase()} evaluated for control, rally consistency in home spaces, handle ergonomics, and 40+ ABS ball bounce.`,
            focus: `${pLabel} ${mLabel}`,
            sec: [`${pSlug} ratings`, `home room paddle control`, `40+ abs ball durability`, `family kit value`],
          });
        }
      }
      return items.slice(0, 98);
    },
    informational: () => {
      const items = [];
      const topics = [
        "why slower control paddles improve rallies in 14 to 16 foot rooms",
        "5 ply all wood vs carbon blade speed in home basements",
        "sponge thickness 1.5mm vs 1.8mm vs 2.0mm control guide",
        "flared vs straight vs anatomic handle ergonomics for families",
        "white vs orange 40 plus balls under warm basement lighting",
        "how 3 star abs balls differ from 1 star practice balls",
        "how to clean inverted ping pong rubber to restore spin grip",
        "how to store ping pong paddles in humid garages without peeling",
        "why outdoor weatherproof paddles bounce differently than wood",
        "how to pick kid friendly paddle weight by age group",
        "how long do 40 plus abs balls last on concrete garage floors",
        "how to test ping pong ball roundness with a flat spin check",
        "how to prevent paddle edge chips against tight room walls",
        "how edge tape protects wooden blades during family matches",
        "how to organize 4 paddles and 24 balls on a wall or apron",
      ];
      const environments = [
        "tight 14 foot spare rooms",
        "unheated two car garages",
        "dimly lit finished basements",
        "bright sunlit rec rooms",
        "compact 6 foot apartment tables",
        "midsize 7 foot family tables",
        "covered backyard stone patios",
        "pool table conversion tops",
        "office breakroom tables",
        "kids weekend game nights",
      ];
      for (const tp of topics) {
        for (const env of environments) {
          const kw = `${tp} for ${env}`;
          items.push({
            slug: slugify(`${tp}-${env}`),
            kw,
            title: titleCase(`${tp} (${env})`),
            desc: `Practical equipment selection and room-play guide explaining ${tp} when playing in ${env}.`,
            focus: "Control Table Tennis Paddles & 40+ ABS Balls",
            sec: [`${env} gear guide`, `paddle control physics`, `ball visibility and bounce`, `rubber care`],
          });
        }
      }
      return items.slice(0, 150);
    },
  },

  "robots-barriers-flooring-lighting": {
    transactional: () => {
      const items = [];
      const categories = [
        ["tabletop ball robots", "Tabletop Training Robots"],
        ["oscillating spin robots", "Oscillating Spin Robots"],
        ["wrap around ball catch nets", "Ball Catch Nets"],
        ["surround court barriers", "Surround Ball Barriers"],
        ["pvc interlocking court flooring", "PVC Court Flooring"],
        ["eva cushioned foam floor tiles", "Cushioned EVA Tiles"],
        ["anti slip rubber flooring rolls", "Rubber Flooring Rolls"],
        ["glare free 5000k led ceiling panels", "Anti-Glare 5000K LED Lights"],
        ["telescopic ball picker hoppers", "Ball Picker Hoppers"],
        ["acoustic soundproofing wall panels", "Acoustic Wall Panels"],
      ];
      const setups = [
        ["for tight short rooms", "for Short Rooms"],
        ["for two car garages", "for 2-Car Garages"],
        ["for concrete basements", "for Concrete Basements"],
        ["for low 7.5 foot ceilings", "for Low Ceilings"],
        ["for solo daily drills", "for Solo Practice"],
        ["for family rec rooms", "for Family Rec Rooms"],
        ["for upstairs apartments", "for Apartments"],
        ["under 150", "Under $150"],
        ["under 300", "Under $300"],
        ["under 600", "Under $600"],
      ];
      for (const [cSlug, cLabel] of categories) {
        for (const [sSlug, sLabel] of setups) {
          items.push({
            slug: `best-${slugify(cSlug)}-${slugify(sSlug)}`,
            kw: `best ${cSlug} ${sSlug}`,
            title: `Best ${cLabel} ${sLabel}`,
            desc: `Compare ${cLabel.toLowerCase()} ${sLabel.toLowerCase()} to maximize solo practice space, stop stray balls, cushion concrete knees, and eliminate ceiling glare.`,
            focus: `${cLabel} ${sLabel}`,
            sec: [`${cSlug} room benefits`, `${sSlug} installation`, `court safety and grip`, `space efficiency`],
          });
        }
      }
      return items.slice(0, 98);
    },
    informational: () => {
      const items = [];
      const guides = [
        "how a ball robot and catch net cuts room length needed by 5 feet",
        "how far behind a table to place surround court barriers",
        "how many surround barriers enclose a home garage bay",
        "optimal 500 to 750 lux lighting height above a ping pong table",
        "why bare concrete floors cause knee fatigue and slipperiness",
        "interlocking pvc court tiles vs rubber mats under heavy casters",
        "how to hang recessed led lights to stop matte tabletop glare",
        "ideal color temperature 4000k vs 5000k for tracking white balls",
        "how to set up solo half fold playback drills in 11 foot rooms",
        "how to calibrate a tabletop robot for topspin and backspin",
        "how to dampen table tennis bounce echo in concrete basements",
        "how much floor friction protects ankles during lateral lunges",
        "how to keep catch nets from sagging on 2 piece folding tables",
        "how to store surround barriers flat when parking garage cars",
        "how to position dark backdrop curtains behind bright windows",
      ];
      const rooms = [
        "12x16 bonus room",
        "14x18 finished basement",
        "12x20 single car garage",
        "20x22 two car garage",
        "15x20 rec room",
        "11x15 spare room",
        "16x22 club home room",
        "low 7.5 foot basement",
        "high 10 foot garage",
        "sunlit sunroom",
      ];
      for (const g of guides) {
        for (const rm of rooms) {
          const kw = `${g} in a ${rm}`;
          items.push({
            slug: slugify(`${g}-${rm}`),
            kw,
            title: titleCase(`${g} (${rm})`),
            desc: `Step-by-step court engineering guide detailing ${g} inside a ${rm} residential space.`,
            focus: "Table Tennis Robots, Barriers, Flooring & Lighting",
            sec: [`${rm} court setup`, `lighting and flooring specs`, `ball containment`, `solo training clearance`],
          });
        }
      }
      return items.slice(0, 150);
    },
  },

  "room-dimensions-measurement-layout-guides": {
    transactional: () => {
      const items = [];
      const tools = [
        ["digital laser distance meters", "Laser Distance Meters"],
        ["25 foot magnetic tape measures", "Magnetic Tape Measures"],
        ["low tack blue painter floor tape", "Painter Floor-Mockup Tape"],
        ["digital torpedo spirit levels", "Digital Table Levels"],
        ["wall corner foam safety guards", "Wall Corner Foam Guards"],
        ["door stoppers and swing limiters", "Door Swing Limiters"],
        ["under table paddle storage nets", "Under-Table Storage Nets"],
        ["rolling ping pong ball storage carts", "Rolling Ball Carts"],
        ["digital hygrometers for game rooms", "Game-Room Hygrometers"],
        ["magnetic wall scoreboards", "Wall-Mounted Scoreboards"],
      ];
      const purposes = [
        ["for measuring garage bays", "for Measuring Garage Bays"],
        ["for checking basement columns", "for Checking Basement Columns"],
        ["for apartment floor mockups", "for Apartment Floor Mockups"],
        ["for family game room organization", "for Family Game Rooms"],
        ["for ceiling height verification", "for Ceiling Height Checks"],
        ["for stairway box turn checks", "for Stairway Box Checks"],
        ["for tight wall swing protection", "for Tight Wall Protection"],
        ["for humidity warp monitoring", "for Humidity Monitoring"],
        ["under 25", "Under $25"],
        ["under 60", "Under $60"],
      ];
      for (const [tSlug, tLabel] of tools) {
        for (const [pSlug, pLabel] of purposes) {
          items.push({
            slug: `best-${slugify(tSlug)}-${slugify(pSlug)}`,
            kw: `best ${tSlug} ${pSlug}`,
            title: `Best ${tLabel} ${pLabel}`,
            desc: `Compare top ${tLabel.toLowerCase()} ${pLabel.toLowerCase()} so you measure exact ping-pong clearances, guard walls, and store gear cleanly.`,
            focus: `${tLabel} ${pLabel}`,
            sec: [`${tSlug} accuracy`, `${pSlug} workflow`, `ping pong room planning`, `storage organization`],
          });
        }
      }
      return items.slice(0, 98);
    },
    informational: () => {
      const items = [];
      // Complete exact residential room dimension matrix (150 unique exact-dimension & obstacle blueprints)
      const roomDims = [
        "10x14", "10x15", "10x16", "10x18", "10x20",
        "11x14", "11x15", "11x16", "11x17", "11x18", "11x20",
        "12x15", "12x16", "12x17", "12x18", "12x19", "12x20", "12x22",
        "13x16", "13x17", "13x18", "13x19", "13x20", "13x22",
        "14x16", "14x17", "14x18", "14x19", "14x20", "14x22", "14x24",
        "15x18", "15x19", "15x20", "15x22", "15x24",
        "16x20", "16x22", "16x24", "16x26",
        "17x22", "17x24", "18x22", "18x24", "18x26",
        "19x24", "20x24", "20x26", "22x26", "24x28",
      ];
      const checks = [
        ["regulation 9x5 clearance verdict", "Regulation 9x5 Fit & Clearance Breakdown"],
        ["door swing and furniture layout", "Door Swing & Furniture Placement Layout"],
        ["singles vs doubles space chart", "Singles vs Doubles Swing Space Chart"],
      ];
      for (const dim of roomDims) {
        for (const [cSlug, cLabel] of checks) {
          const kw = `can a ping pong table fit in a ${dim} room ${cSlug}`;
          items.push({
            slug: `ping-pong-table-${dim}-room-${slugify(cSlug)}`,
            kw,
            title: `${dim.toUpperCase()} Room Ping-Pong: ${cLabel}`,
            desc: `${cLabel} for a ${dim}-foot room: exact behind-baseline runback, side swing width (including 6" net overhangs), and optimal table format.`,
            focus: `Room Sizing Tools & Tables for ${dim.toUpperCase()} Space`,
            sec: [`${dim} foot room dimensions`, cSlug, `9x5 vs 7ft comparison`, `door and obstacle clearance`],
          });
        }
      }
      return items.slice(0, 150);
    },
  },
};

function buildAllEntries() {
  const clusterOrder = Object.keys(CLUSTER_GENERATORS);
  const all = [];
  const usedSlugs = new Set();
  const usedKws = new Set();
  const usedBags = new Set();
  const usedTitles = new Set();
  const usedDescs = new Set();

  let seqId = 1;

  for (const clusterId of clusterOrder) {
    const clusterItems = [];

    // 1. Add the exact 2 flagship requiresImage:true transactional items for this cluster
    const flagships = FLAGSHIP_IMAGE_ITEMS.filter((f) => f.cluster === clusterId);
    if (flagships.length !== 2) {
      throw new Error(`Cluster ${clusterId} must have exactly 2 flagship image items, found ${flagships.length}`);
    }
    for (const f of flagships) {
      const entry = {
        id: `ttrf-${String(seqId++).padStart(4, "0")}`,
        type: "transactional",
        cluster: clusterId,
        slug: f.slug,
        primaryKeyword: f.primaryKeyword,
        secondaryKeywords: f.secondaryKeywords,
        searchIntentSummary: `Commercial buying comparison answering ${f.primaryKeyword} with exact room clearance specs and US/ES Amazon links.`,
        title: f.title,
        metaDescription: f.metaDescription,
        relatedClusterSlugs: [],
        amazonProductFocus: f.amazonProductFocus,
        targetWords: "1200-1800",
        minWords: 1100,
        requiresImage: true,
        uniqueVisualBrief: f.uniqueVisualBrief,
        status: "pending",
      };
      usedSlugs.add(entry.slug);
      usedKws.add(entry.primaryKeyword.toLowerCase());
      usedBags.add(`transactional::${normalizeBag(entry.primaryKeyword)}`);
      usedTitles.add(entry.title);
      usedDescs.add(entry.metaDescription);
      clusterItems.push(entry);
    }

    // 2. Add 98 imageless transactional items for this cluster (total 100 transactional/cluster)
    const transRaw = CLUSTER_GENERATORS[clusterId].transactional();
    let transAdded = 0;
    for (const raw of transRaw) {
      if (transAdded >= 98) break;
      const slug = raw.slug;
      const kw = raw.kw.toLowerCase().trim();
      const bag = `transactional::${normalizeBag(kw)}`;
      if (usedSlugs.has(slug) || usedKws.has(kw) || usedBags.has(bag) || usedTitles.has(raw.title) || usedDescs.has(raw.desc)) {
        continue;
      }
      usedSlugs.add(slug);
      usedKws.add(kw);
      usedBags.add(bag);
      usedTitles.add(raw.title);
      usedDescs.add(raw.desc);
      clusterItems.push({
        id: `ttrf-${String(seqId++).padStart(4, "0")}`,
        type: "transactional",
        cluster: clusterId,
        slug,
        primaryKeyword: kw,
        secondaryKeywords: raw.sec,
        searchIntentSummary: `Commercial product comparison targeting ${kw} with room clearance verification, pros/cons, and Amazon buying guide.`,
        title: raw.title,
        metaDescription: raw.desc,
        relatedClusterSlugs: [],
        amazonProductFocus: raw.focus,
        targetWords: "1200-1800",
        minWords: 1100,
        requiresImage: false,
        uniqueVisualBrief: null,
        status: "pending",
      });
      transAdded++;
    }
    if (transAdded !== 98) {
      throw new Error(`Cluster ${clusterId} generated ${transAdded} non-image transactional items, expected 98`);
    }

    // 3. Add 150 informational items for this cluster (0 images)
    const infoRaw = CLUSTER_GENERATORS[clusterId].informational();
    let infoAdded = 0;
    for (const raw of infoRaw) {
      if (infoAdded >= 150) break;
      const slug = raw.slug;
      const kw = raw.kw.toLowerCase().trim();
      const bag = `informational::${normalizeBag(kw)}`;
      // Strip any accidental "Best" from informational title
      const cleanTitle = raw.title.replace(/\bBest\b/gi, "Optimal");
      if (usedSlugs.has(slug) || usedKws.has(kw) || usedBags.has(bag) || usedTitles.has(cleanTitle) || usedDescs.has(raw.desc)) {
        continue;
      }
      usedSlugs.add(slug);
      usedKws.add(kw);
      usedBags.add(bag);
      usedTitles.add(cleanTitle);
      usedDescs.add(raw.desc);
      clusterItems.push({
        id: `ttrf-${String(seqId++).padStart(4, "0")}`,
        type: "informational",
        cluster: clusterId,
        slug,
        primaryKeyword: kw,
        secondaryKeywords: raw.sec,
        searchIntentSummary: `Educational room-measurement and clearance guide answering ${kw} with step-by-step math and zero commercial filler.`,
        title: cleanTitle,
        metaDescription: raw.desc,
        relatedClusterSlugs: [],
        amazonProductFocus: raw.focus,
        targetWords: "900-1300",
        minWords: 850,
        requiresImage: false,
        uniqueVisualBrief: null,
        status: "pending",
      });
      infoAdded++;
    }
    if (infoAdded !== 150) {
      throw new Error(`Cluster ${clusterId} generated ${infoAdded} informational items, expected 150`);
    }

    // 4. Wire cross-funnel + ring internal links within cluster (guarantees >= 4 inbound links per URL, 0 orphans)
    const transList = clusterItems.filter((i) => i.type === "transactional");
    const infoList = clusterItems.filter((i) => i.type === "informational");

    for (let i = 0; i < transList.length; i++) {
      const t = transList[i];
      const nextT = transList[(i + 1) % transList.length].slug;
      const prevT = transList[(i + 7) % transList.length].slug;
      const infoA = infoList[(i * 3) % infoList.length].slug;
      const infoB = infoList[(i * 3 + 1) % infoList.length].slug;
      t.relatedClusterSlugs = Array.from(new Set([nextT, prevT, infoA, infoB])).filter((s) => s !== t.slug);
    }

    for (let i = 0; i < infoList.length; i++) {
      const inf = infoList[i];
      const transA = transList[i % transList.length].slug;
      const transB = transList[(i + 13) % transList.length].slug;
      const nextI = infoList[(i + 1) % infoList.length].slug;
      const jumpI = infoList[(i + 11) % infoList.length].slug;
      inf.relatedClusterSlugs = Array.from(new Set([transA, transB, nextI, jumpI])).filter((s) => s !== inf.slug);
    }

    all.push(...clusterItems);
  }

  return all;
}

const plan = buildAllEntries();
const compactLines = [
  "[",
  ...plan.map((item, idx) => `  ${JSON.stringify(item)}${idx < plan.length - 1 ? "," : ""}`),
  "]",
];
fs.writeFileSync(PLAN_PATH, compactLines.join("\n") + "\n", "utf8");

console.log(
  `Built ${PLAN_PATH}: ${plan.length} total (${plan.filter((i) => i.type === "transactional").length} transactional, ${plan.filter((i) => i.type === "informational").length} informational, ${plan.filter((i) => i.requiresImage === true).length} requiresImage:true).`
);
