"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Share2 } from "lucide-react";
import type { TocHeading } from "@/lib/blog";
import { siteConfig } from "@/data/site-config";
import { cn } from "@/lib/utils";

export function ArticleReadingProgress() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = document.getElementById("article-body");
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight - window.innerHeight * 0.5);
      const passed = Math.max(0, -rect.top + window.innerHeight * 0.25);
      setPct(Math.min(100, Math.round((passed / total) * 100)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
      <div className="flex items-center justify-between text-xs font-[family-name:var(--font-mono)] text-[var(--text-muted)] mb-2">
        <span>Reading progress</span>
        <span className="font-semibold text-[#0B4DA2] dark:text-[#85A3D6]">{pct}%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--border-subtle)]">
        <div
          className="h-full rounded-full bg-[#0B4DA2] dark:bg-[#85A3D6] transition-all duration-150"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export function ArticleTableOfContents({ headings }: { headings: TocHeading[] }) {
  if (headings.length === 0) return null;

  return (
    <nav
      aria-label="Table of contents"
      className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 space-y-3"
    >
      <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-[#0B4DA2] dark:text-[#85A3D6]">
        On this page
      </p>
      <ul className="space-y-2 text-xs sm:text-sm">
        {headings.map((h) => (
          <li key={h.id} className={cn(h.level === 3 && "pl-3")}>
            <a
              href={`#${h.id}`}
              className="text-[var(--text-secondary)] hover:text-[#0B4DA2] dark:hover:text-[#85A3D6] transition-colors leading-snug block"
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function ShareArticleBar({ slug, title }: { slug: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const articleUrl = `${siteConfig.url}/blog/${slug}`;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(articleUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5 pt-2">
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-muted)] mr-1">
        <Share2 className="h-3.5 w-3.5" />
        Share:
      </span>
      <button
        type="button"
        onClick={copyLink}
        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-1.5 text-xs font-medium hover:border-[#0B4DA2] cursor-pointer"
      >
        {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
        {copied ? "Copied!" : "Copy link"}
      </button>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(articleUrl)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-1.5 text-xs font-medium hover:border-[#0B4DA2]"
      >
        LinkedIn
      </a>
      <a
        href={`https://wa.me/?text=${encodeURIComponent(`${title} — ${articleUrl}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-1.5 text-xs font-medium hover:border-[#0B4DA2]"
      >
        WhatsApp
      </a>
    </div>
  );
}
