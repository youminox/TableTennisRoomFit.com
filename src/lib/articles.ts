import fs from "node:fs";
import path from "node:path";

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface ArticleProduct {
  name: string;
  badge?: string;
  fitTier: "Regulation 9x5 Fit" | "Compact / Space-Saver Fit" | "Room & Court Accessory";
  bestFor: string;
  minRoomDims: string;
  keySpecs: string[];
  pros: string[];
  cons: string[];
  analysis: string;
  queryUS: string;
  queryES: string;
  asinUS?: string;
  asinES?: string;
  priceRange?: string;
}

export interface ArticleTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface ArticleSection {
  id?: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: {
    label: string;
    text: string;
  };
  table?: ArticleTable;
}

export interface ArticleData {
  slug: string;
  type: "informational" | "transactional";
  cluster: string;
  title: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords?: string[];
  searchIntentSummary: string;
  amazonProductFocus: string;
  roomSpecBadge?: {
    targetRoom: string;
    minRoomSize: string;
    tableFootprint: string;
    clearanceNote: string;
  };
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  wordCount: number;
  requiresImage?: boolean;
  image?: string | null;
  imageAlt?: string | null;
  imageWidth?: number | null;
  imageHeight?: number | null;
  directAnswer: string;
  comparisonTable?: ArticleTable;
  products?: ArticleProduct[];
  sections: ArticleSection[];
  buyersGuide?: {
    heading: string;
    paragraphs: string[];
  };
  faqs: ArticleFaq[];
  relatedSlugs?: string[];
}

export interface ArticleIndexEntry {
  slug: string;
  type: "informational" | "transactional";
  cluster: string;
  title: string;
  metaDescription: string;
  primaryKeyword: string;
  wordCount: number;
  requiresImage: boolean;
  image: string | null;
  imageWidth: number | null;
  imageHeight: number | null;
  imageAlt: string | null;
  readTime: string;
  updatedAt: string;
}

const ARTICLES_DIR = path.join(process.cwd(), "src", "content", "articles");
const INDEX_PATH = path.join(process.cwd(), "src", "content", "articles-index.json");
const PUBLIC_DIR = path.join(process.cwd(), "public");

let cachedIndex: ArticleIndexEntry[] | null = null;

function hasExistingLocalImage(imgPath?: string | null): boolean {
  if (!imgPath || typeof imgPath !== "string") return false;
  const clean = imgPath.replace(/^\/+/, "");
  return fs.existsSync(path.join(PUBLIC_DIR, clean));
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 64);
}

export function getArticleBySlug(slug: string): ArticleData | null {
  const filePath = path.join(ARTICLES_DIR, `${slug}.json`);
  if (!fs.existsSync(filePath)) return null;
  try {
    const raw = JSON.parse(fs.readFileSync(filePath, "utf8")) as ArticleData;
    const validImage =
      raw.type === "transactional" &&
      raw.requiresImage === true &&
      Boolean(raw.image) &&
      hasExistingLocalImage(raw.image)
        ? raw.image || null
        : null;
    return {
      ...raw,
      requiresImage: Boolean(raw.requiresImage && validImage),
      image: validImage,
      imageWidth: validImage ? raw.imageWidth || 840 : null,
      imageHeight: validImage ? raw.imageHeight || 560 : null,
      imageAlt: validImage ? raw.imageAlt || raw.title : null,
    };
  } catch {
    return null;
  }
}

export function getAllArticleIndex(): ArticleIndexEntry[] {
  if (cachedIndex) return cachedIndex;

  if (fs.existsSync(INDEX_PATH)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(INDEX_PATH, "utf8")) as ArticleIndexEntry[];
      if (Array.isArray(parsed)) {
        cachedIndex = parsed.map((entry) => {
          const validImage =
            entry.type === "transactional" &&
            entry.requiresImage === true &&
            Boolean(entry.image) &&
            hasExistingLocalImage(entry.image)
              ? entry.image
              : null;
          return {
            ...entry,
            requiresImage: Boolean(entry.requiresImage && validImage),
            image: validImage,
            imageWidth: validImage ? entry.imageWidth || 840 : null,
            imageHeight: validImage ? entry.imageHeight || 560 : null,
            imageAlt: validImage ? entry.imageAlt || entry.title : null,
          };
        });
        return cachedIndex;
      }
    } catch {
      // Fall back to directory scan
    }
  }

  if (!fs.existsSync(ARTICLES_DIR)) return [];
  const slugs = fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => f.replace(/\.json$/, ""))
    .sort();

  const list: ArticleIndexEntry[] = [];
  for (const slug of slugs) {
    const a = getArticleBySlug(slug);
    if (!a) continue;
    list.push({
      slug: a.slug,
      type: a.type,
      cluster: a.cluster,
      title: a.title,
      metaDescription: a.metaDescription,
      primaryKeyword: a.primaryKeyword,
      wordCount: a.wordCount,
      requiresImage: Boolean(a.requiresImage && a.image),
      image: a.image || null,
      imageWidth: a.image ? a.imageWidth || 840 : null,
      imageHeight: a.image ? a.imageHeight || 560 : null,
      imageAlt: a.image ? a.imageAlt || a.title : null,
      readTime: a.readTime,
      updatedAt: a.updatedAt,
    });
  }
  cachedIndex = list;
  return list;
}

export function getAllArticleSlugs(): string[] {
  return getAllArticleIndex().map((a) => a.slug);
}

export function getArticlesByCluster(clusterId: string): ArticleIndexEntry[] {
  return getAllArticleIndex().filter((a) => a.cluster === clusterId);
}

/**
 * STRICT HOME GALLERY RULE:
 * Returns ONLY transactional articles with requiresImage === true and a verified local .webp file.
 */
export function getFeaturedTransactionalArticlesWithImages(limit = 20): ArticleIndexEntry[] {
  return getAllArticleIndex()
    .filter((a) => a.type === "transactional" && a.requiresImage === true && Boolean(a.image))
    .slice(0, limit);
}

export function getFeaturedInformationalArticles(limit = 6): ArticleIndexEntry[] {
  return getAllArticleIndex()
    .filter((a) => a.type === "informational")
    .slice(0, limit);
}
