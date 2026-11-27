import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { Reveal } from "@/components/effects/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import type { BlogPostMeta } from "@/lib/blog";
import { formatDisplayDate } from "@/lib/utils";

export function BlogPreviewSection({ posts }: { posts: BlogPostMeta[] }) {
  if (posts.length === 0) return null;

  const featured = posts.find((p) => p.featured) || posts[0];
  const secondary = posts.filter((p) => p.slug !== featured.slug).slice(0, 2);

  return (
    <Section id="insights" surface="primary" spacing="regular">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
        <Heading
          eyebrow="Agency Journal"
          title="Practical thinking on web craft, SEO & brand growth."
          description="Zero filler articles—practical guides written by our strategists, designers, and developers."
        />
        <Button href="/blog" variant="outline" size="md">
          All Articles
          <ArrowUpRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Featured Article */}
        <Reveal className="lg:col-span-7">
          <Link
            href={`/blog/${featured.slug}`}
            data-cursor="Read"
            className="group flex h-full flex-col justify-between overflow-hidden rounded-[26px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 sm:p-6 shadow-[0_18px_40px_-14px_rgba(22,62,115,0.1)] hover:-translate-y-1 transition-transform duration-300"
          >
            <div>
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[18px] bg-[#10182B]">
                <Image
                  src={featured.coverImage}
                  alt={featured.coverAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 720px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-3.5 left-3.5 flex gap-2">
                  <Badge variant="illustrative">Featured</Badge>
                  <Badge variant="dark">{featured.category}</Badge>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)]">
                <span>{formatDisplayDate(featured.publishedAt)}</span>
                <span>•</span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8EFF9] dark:bg-[#1B2E4F] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[11px] font-medium text-[#0B4DA2] dark:text-[#85A3D6] group-hover:bg-[#0B4DA2] group-hover:text-white transition-colors">
                  <Clock className="h-3 w-3" />
                  {featured.readingTimeText}
                </span>
              </div>

              <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] group-hover:text-[#0B4DA2] dark:group-hover:text-[#85A3D6] transition-colors">
                {featured.title}
              </h3>

              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                {featured.excerpt}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4 text-sm font-semibold text-[#0B4DA2] dark:text-[#85A3D6]">
              <span>Read full guide</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </Link>
        </Reveal>

        {/* Two Secondary Cards */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {secondary.map((post, idx) => (
            <Reveal key={post.slug} delay={0.08 * (idx + 1)} className="flex-1">
              <Link
                href={`/blog/${post.slug}`}
                data-cursor="Read"
                className="group flex h-full flex-col justify-between rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 shadow-[0_14px_32px_-14px_rgba(22,62,115,0.08)] hover:-translate-y-1 transition-transform duration-300"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant="brand">{post.category}</Badge>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-secondary)] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-muted)] group-hover:text-[#0B4DA2] dark:group-hover:text-[#85A3D6] transition-colors">
                      <Clock className="h-3 w-3" />
                      {post.readingTimeText}
                    </span>
                  </div>

                  <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-[var(--text-primary)] group-hover:text-[#0B4DA2] dark:group-hover:text-[#85A3D6] transition-colors">
                    {post.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between text-xs font-semibold text-[#0B4DA2] dark:text-[#85A3D6]">
                  <span>{formatDisplayDate(post.publishedAt)}</span>
                  <span className="inline-flex items-center gap-1">
                    Read article <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
