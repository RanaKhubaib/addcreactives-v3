"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, Clock, Search } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { BlogPostMeta } from "@/lib/blog";
import { useSound } from "@/hooks/useSound";
import { cn, formatDisplayDate } from "@/lib/utils";

export function BlogExplorer({ posts }: { posts: BlogPostMeta[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const { playClick } = useSound();

  const categories = useMemo(() => {
    const set = new Set<string>(["All"]);
    posts.forEach((p) => set.add(p.category));
    return Array.from(set);
  }, [posts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const catOk = category === "All" || post.category === category;
      const queryOk =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return catOk && queryOk;
    });
  }, [posts, query, category]);

  const featuredPost =
    !query && category === "All" ? filtered.find((p) => p.featured) || filtered[0] : null;
  const gridPosts = featuredPost
    ? filtered.filter((p) => p.slug !== featuredPost.slug)
    : filtered;

  return (
    <div className="space-y-10">
      {/* Search + Category Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  playClick();
                  setCategory(cat);
                }}
                className={cn(
                  "rounded-full border px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer",
                  active
                    ? "border-[#0B4DA2] bg-[#0B4DA2] text-white"
                    : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides..."
            aria-label="Search blog articles"
            className="h-11 w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] pr-4 pl-10 text-sm focus:border-[#0B4DA2] focus:outline-none"
          />
        </div>
      </div>

      {/* Featured Highlight */}
      {featuredPost && (
        <Link
          href={`/blog/${featuredPost.slug}`}
          data-cursor="Read"
          className="group grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-[28px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-8 shadow-[0_24px_60px_-20px_rgba(22,62,115,0.12)]"
        >
          <div className="lg:col-span-6 relative aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-[#0A0F1C]">
            <Image
              src={featuredPost.coverImage}
              alt={featuredPost.coverAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 580px"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="lg:col-span-6 space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="brand">Featured · {featuredPost.category}</Badge>
              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-secondary)] px-3 py-1 font-[family-name:var(--font-mono)] text-xs text-[var(--text-muted)]">
                <Clock className="h-3.5 w-3.5" />
                {featuredPost.readingTimeText}
              </span>
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] group-hover:text-[#0B4DA2] dark:group-hover:text-[#85A3D6] transition-colors">
              {featuredPost.title}
            </h2>
            <p className="text-base leading-relaxed text-[var(--text-secondary)]">
              {featuredPost.excerpt}
            </p>
            <div className="flex items-center justify-between pt-2 text-sm font-semibold text-[#0B4DA2] dark:text-[#85A3D6]">
              <span>{formatDisplayDate(featuredPost.publishedAt)}</span>
              <span className="inline-flex items-center gap-1">
                Read full article <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </div>
        </Link>
      )}

      {/* Article Grid */}
      {gridPosts.length === 0 ? (
        <div className="rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-12 text-center text-sm text-[var(--text-muted)]">
          No articles matched &ldquo;{query}&rdquo;. Try clearing your search filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gridPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              data-cursor="Read"
              className="group flex flex-col justify-between rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 shadow-xs hover:-translate-y-1 transition-transform duration-300"
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px] bg-[#0A0F1C]">
                  <Image
                    src={post.coverImage}
                    alt={post.coverAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="brand">{post.category}</Badge>
                  <span className="inline-flex items-center gap-1 font-[family-name:var(--font-mono)] text-xs text-[var(--text-muted)]">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readingTimeText}
                  </span>
                </div>
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-[var(--text-primary)] group-hover:text-[#0B4DA2] dark:group-hover:text-[#85A3D6] transition-colors">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {post.excerpt}
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3.5 text-xs font-semibold text-[#0B4DA2] dark:text-[#85A3D6]">
                <span>{formatDisplayDate(post.publishedAt)}</span>
                <span className="inline-flex items-center gap-1">
                  Read <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
