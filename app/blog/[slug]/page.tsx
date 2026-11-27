import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ArrowLeft, ArrowUpRight, Clock } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import {
  ArticleReadingProgress,
  ArticleTableOfContents,
  ShareArticleBar,
} from "@/components/sections/BlogArticleTools";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { getAllBlogPosts, getBlogPostBySlug, getRelatedBlogPosts } from "@/lib/blog";
import { buildArticleJsonLd, buildBreadcrumbJsonLd } from "@/lib/json-ld";
import { formatDisplayDate, slugify } from "@/lib/utils";

function extractText(children: ReactNode): string {
  if (typeof children === "string" || typeof children === "number") return String(children);
  if (Array.isArray(children)) return children.map(extractText).join("");
  if (children && typeof children === "object" && "props" in children) {
    const el = children as { props?: { children?: ReactNode } };
    return extractText(el.props?.children);
  }
  return "";
}

function createMdxComponents() {
  const seen = new Map<string, number>();
  const nextId = (children: ReactNode) => {
    const base = slugify(extractText(children));
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    return count === 0 ? base : `${base}-${count}`;
  };

  return {
    h2: ({ children }: { children?: ReactNode }) => (
      <h2
        id={nextId(children)}
        className="scroll-mt-28 mt-10 mb-4 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]"
      >
        {children}
      </h2>
    ),
    h3: ({ children }: { children?: ReactNode }) => (
      <h3
        id={nextId(children)}
        className="scroll-mt-28 mt-8 mb-3 font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-[var(--text-primary)]"
      >
        {children}
      </h3>
    ),
    p: ({ children }: { children?: ReactNode }) => (
      <p className="mb-5 text-base sm:text-[1.0625rem] leading-[1.78] text-[var(--text-secondary)]">
        {children}
      </p>
    ),
    ul: ({ children }: { children?: ReactNode }) => (
      <ul className="mb-6 list-disc pl-6 space-y-2.5 text-base leading-relaxed text-[var(--text-secondary)]">
        {children}
      </ul>
    ),
    ol: ({ children }: { children?: ReactNode }) => (
      <ol className="mb-6 list-decimal pl-6 space-y-2.5 text-base leading-relaxed text-[var(--text-secondary)]">
        {children}
      </ol>
    ),
    li: ({ children }: { children?: ReactNode }) => <li className="pl-1">{children}</li>,
    strong: ({ children }: { children?: ReactNode }) => (
      <strong className="font-semibold text-[var(--text-primary)]">{children}</strong>
    ),
    blockquote: ({ children }: { children?: ReactNode }) => (
      <blockquote className="my-6 rounded-r-2xl border-l-4 border-[#0B4DA2] bg-[var(--bg-secondary)] px-5 py-4 italic text-[var(--text-primary)]">
        {children}
      </blockquote>
    ),
  };
}

export async function generateStaticParams() {
  const posts = await getAllBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.publishedAt,
    },
  };
}

export default function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <Section surface="secondary" spacing="regular">
          <div className="h-96 rounded-[24px] bg-[var(--bg-elevated)] animate-pulse" />
        </Section>
      }
    >
      <BlogDetailContent params={params} />
    </Suspense>
  );
}

async function BlogDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();

  const related = await getRelatedBlogPosts(post.slug, 2);
  const articleJsonLd = buildArticleJsonLd(post);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ]);

  const mdxComponents = createMdxComponents();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([articleJsonLd, breadcrumbJsonLd]) }}
      />

      <Section surface="secondary" spacing="compact" className="border-b border-[var(--border-subtle)]">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Blog", href: "/blog" },
            { label: post.title },
          ]}
        />

        <div className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <Badge variant="brand">{post.category}</Badge>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-elevated)] px-3 py-1 font-[family-name:var(--font-mono)] text-xs text-[var(--text-muted)] border border-[var(--border-subtle)]">
              <Clock className="h-3.5 w-3.5" />
              {post.readingTimeText}
            </span>
            <span className="text-xs text-[var(--text-muted)]">
              {formatDisplayDate(post.publishedAt)}
            </span>
          </div>

          <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.06] text-[var(--text-primary)]">
            {post.title}
          </h1>

          <p className="mt-4 text-lg leading-relaxed text-[var(--text-secondary)]">
            {post.excerpt}
          </p>

          <div className="mt-5">
            <ShareArticleBar slug={post.slug} title={post.title} />
          </div>
        </div>
      </Section>

      <Section surface="primary" spacing="regular">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Sticky Sidebar (Reading Progress + Table of Contents) */}
          <aside className="lg:col-span-4 order-2 lg:order-1">
            <div className="lg:sticky lg:top-28 space-y-4">
              <ArticleReadingProgress />
              <ArticleTableOfContents headings={post.headings} />

              <div className="rounded-2xl border border-[#0B4DA2]/25 bg-[#163E73] p-5 text-white space-y-3">
                <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[#85A3D6]">
                  Need Help Implementing?
                </p>
                <p className="text-sm leading-relaxed text-[#B8C7E0]">
                  Chat with our Lahore team about applying these ideas to your own website or
                  marketing funnel.
                </p>
                <Button href="/contact" variant="primary" size="sm" className="w-full">
                  Book a quick chat
                </Button>
              </div>
            </div>
          </aside>

          {/* Main Article Body */}
          <article id="article-body" className="lg:col-span-8 order-1 lg:order-2">
            <div className="relative mb-8 aspect-[16/9] w-full overflow-hidden rounded-[24px] border border-[var(--border-subtle)] bg-[#0A0F1C]">
              <Image
                src={post.coverImage}
                alt={post.coverAlt}
                fill
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 820px"
                className="object-cover"
              />
            </div>

            <div className="max-w-none">
              <MDXRemote source={post.content} components={mdxComponents} />
            </div>

            {/* Author Box */}
            <div className="mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0B4DA2] to-[#163E73] font-[family-name:var(--font-display)] text-sm font-extrabold text-white">
                  ADD
                </div>
                <div>
                  <p className="font-bold text-[var(--text-primary)]">{post.author}</p>
                  <p className="text-xs text-[var(--text-muted)]">{post.authorRole}</p>
                </div>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B4DA2] dark:text-[#85A3D6]"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to all articles
              </Link>
            </div>
          </article>
        </div>

        {/* Related Posts */}
        {related.length > 0 && (
          <div className="mt-16 border-t border-[var(--border-subtle)] pt-12">
            <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold mb-6">
              Keep reading
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blog/${item.slug}`}
                  className="group flex flex-col justify-between rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 hover:-translate-y-1 transition-transform"
                >
                  <div>
                    <Badge variant="brand">{item.category}</Badge>
                    <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl font-bold group-hover:text-[#0B4DA2] dark:group-hover:text-[#85A3D6] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[var(--text-secondary)]">{item.excerpt}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-xs font-semibold text-[#0B4DA2] dark:text-[#85A3D6]">
                    <span>{item.readingTimeText}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </Section>

      <FinalCtaSection />
    </>
  );
}
