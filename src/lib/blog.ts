import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
  updated?: string;
  tags: string[];
  /** File in /public (e.g. "/images/blog/my-cover.jpg") */
  cover?: string;
  coverAlt?: string;
  draft: boolean;
  readingMinutes: number;
};

export type Post = PostMeta & { content: string };

/** Drafts are visible while running `next dev`, or when SHOW_DRAFTS=true. Never on the live site. */
const showDrafts = () =>
  process.env.NODE_ENV === "development" || process.env.SHOW_DRAFTS === "true";

const toISODate = (v: unknown, file: string, field: string): string => {
  // "2026-12-31" or "2026-12-31T00:00:00.000Z" (as written by the editor): keep the day exactly as written
  if (typeof v === "string" && /^\d{4}-\d{2}-\d{2}/.test(v)) return v.slice(0, 10);
  const d = v instanceof Date ? v : new Date(String(v));
  if (Number.isNaN(d.getTime())) {
    throw new Error(`[blog] "${file}": "${field}" must be a valid date like 2026-12-31 (got: ${String(v)})`);
  }
  return d.toISOString().slice(0, 10);
};

function parseFile(file: string): Post {
  const slug = file.replace(/\.mdx?$/, "");
  const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf8");
  const { data, content } = matter(raw);

  for (const field of ["title", "description", "date"] as const) {
    if (!data[field]) throw new Error(`[blog] "${file}": missing required frontmatter field "${field}"`);
  }

  const words = content.trim().split(/\s+/).length;
  return {
    slug,
    title: String(data.title),
    description: String(data.description),
    date: toISODate(data.date, file, "date"),
    updated: data.updated ? toISODate(data.updated, file, "updated") : undefined,
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    cover: data.cover ? String(data.cover) : undefined,
    coverAlt: data.coverAlt ? String(data.coverAlt) : undefined,
    draft: Boolean(data.draft),
    readingMinutes: Math.max(1, Math.round(words / 200)),
    content,
  };
}

function readAll(): Post[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => /\.mdx?$/.test(f) && !f.startsWith("_"))
    .map(parseFile)
    .filter((p) => !p.draft || showDrafts())
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getAllPosts(): PostMeta[] {
  return readAll().map(({ content: _content, ...meta }) => meta);
}

export function getPost(slug: string): Post | null {
  return readAll().find((p) => p.slug === slug) ?? null;
}

export function formatDate(iso: string): string {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
