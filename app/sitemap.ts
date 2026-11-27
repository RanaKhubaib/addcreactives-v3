import type { MetadataRoute } from "next";
import { caseStudies } from "@/data/case-studies";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site-config";
import { getAllBlogPosts } from "@/lib/blog";

const STATIC_UPDATED = "2026-11-27T00:00:00.000Z";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllBlogPosts();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${siteConfig.url}/`, lastModified: STATIC_UPDATED, changeFrequency: "weekly", priority: 1 },
    { url: `${siteConfig.url}/services`, lastModified: STATIC_UPDATED, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteConfig.url}/case-studies`, lastModified: STATIC_UPDATED, changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteConfig.url}/about`, lastModified: STATIC_UPDATED, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteConfig.url}/blog`, lastModified: STATIC_UPDATED, changeFrequency: "weekly", priority: 0.85 },
    { url: `${siteConfig.url}/contact`, lastModified: STATIC_UPDATED, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteConfig.url}/privacy`, lastModified: STATIC_UPDATED, changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteConfig.url}/terms`, lastModified: STATIC_UPDATED, changeFrequency: "yearly", priority: 0.3 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = services.map((svc) => ({
    url: `${siteConfig.url}/services/${svc.slug}`,
    lastModified: STATIC_UPDATED,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const caseRoutes: MetadataRoute.Sitemap = caseStudies.map((cs) => ({
    url: `${siteConfig.url}/case-studies/${cs.slug}`,
    lastModified: STATIC_UPDATED,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const blogRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${siteConfig.url}/blog/${post.slug}`,
    lastModified: post.publishedAt,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...staticRoutes, ...serviceRoutes, ...caseRoutes, ...blogRoutes];
}
