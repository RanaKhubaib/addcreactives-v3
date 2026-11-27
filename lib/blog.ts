import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import { slugify } from "./utils";

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface BlogPostMeta {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  author: string;
  authorRole: string;
  coverImage: string;
  coverAlt: string;
  featured: boolean;
  readingTimeText: string;
  readingMinutes: number;
}

export interface BlogPostFull extends BlogPostMeta {
  content: string;
  headings: TocHeading[];
}

const BLOG_DIR = path.join(process.cwd(), "data", "blog");

function extractHeadings(markdownContent: string): TocHeading[] {
  const lines = markdownContent.split(/\r?\n/);
  const headings: TocHeading[] = [];
  const seen = new Map<string, number>();

  for (const line of lines) {
    const match = /^(##|###)\s+(.+)$/.exec(line.trim());
    if (!match) continue;
    const level = match[1] === "##" ? 2 : 3;
    const rawText = match[2].replace(/[*_`~]/g, "").trim();
    const baseId = slugify(rawText);
    const count = seen.get(baseId) ?? 0;
    seen.set(baseId, count + 1);
    const id = count === 0 ? baseId : `${baseId}-${count}`;
    headings.push({ id, text: rawText, level });
  }

  return headings;
}

export async function getAllBlogPosts(): Promise<BlogPostMeta[]> {
  "use cache";
  if (!fs.existsSync(BLOG_DIR)) return [];
  const files = fs.readdirSync(BLOG_DIR).filter((file) => file.endsWith(".mdx"));

  const posts = files.map((fileName) => {
    const fullPath = path.join(BLOG_DIR, fileName);
    const raw = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(raw);
    const stats = readingTime(content);
    const fallbackSlug = fileName.replace(/\.mdx$/, "");

    return {
      slug: String(data.slug || fallbackSlug),
      title: String(data.title || "Untitled Article"),
      excerpt: String(data.excerpt || ""),
      category: String(data.category || "Insights"),
      publishedAt: String(data.publishedAt || "2026-01-01"),
      author: String(data.author || "ADD Creatives Editorial"),
      authorRole: String(data.authorRole || "Lahore Studio"),
      coverImage: String(data.coverImage || "/images/case-fintech.jpg"),
      coverAlt: String(data.coverAlt || String(data.title || "Article cover")),
      featured: Boolean(data.featured),
      readingTimeText: stats.text,
      readingMinutes: Math.max(1, Math.ceil(stats.minutes)),
    };
  });

  return posts.sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPostFull | null> {
  "use cache";
  if (!fs.existsSync(BLOG_DIR)) return null;
  const files = fs.readdirSync(BLOG_DIR).filter((file) => file.endsWith(".mdx"));

  for (const fileName of files) {
    const fullPath = path.join(BLOG_DIR, fileName);
    const raw = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(raw);
    const fileSlug = String(data.slug || fileName.replace(/\.mdx$/, ""));
    if (fileSlug !== slug) continue;

    const stats = readingTime(content);
    return {
      slug: fileSlug,
      title: String(data.title || "Untitled Article"),
      excerpt: String(data.excerpt || ""),
      category: String(data.category || "Insights"),
      publishedAt: String(data.publishedAt || "2026-01-01"),
      author: String(data.author || "ADD Creatives Editorial"),
      authorRole: String(data.authorRole || "Lahore Studio"),
      coverImage: String(data.coverImage || "/images/case-fintech.jpg"),
      coverAlt: String(data.coverAlt || String(data.title || "Article cover")),
      featured: Boolean(data.featured),
      readingTimeText: stats.text,
      readingMinutes: Math.max(1, Math.ceil(stats.minutes)),
      content,
      headings: extractHeadings(content),
    };
  }

  return null;
}

export async function getRelatedBlogPosts(currentSlug: string, limit = 2): Promise<BlogPostMeta[]> {
  "use cache";
  const all = await getAllBlogPosts();
  const current = all.find((post) => post.slug === currentSlug);
  const others = all.filter((post) => post.slug !== currentSlug);
  if (!current) return others.slice(0, limit);

  const sameCategory = others.filter((post) => post.category === current.category);
  const rest = others.filter((post) => post.category !== current.category);
  return [...sameCategory, ...rest].slice(0, limit);
}
