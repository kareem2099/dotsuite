import type { MetadataRoute } from "next";
import { products } from "@/config/products";
import { appDocuments, mobileApps, mobileAppIds, mobileAsset, mobileProductPath } from "@/config/mobile-apps";
import { toolCategories } from "@/config/tool-categories";
import { comparisons } from "@/config/comparisons";
import { blogPosts } from "@/config/blog-posts";
import { freeTools } from "@/config/free-tools";
import { LINUX_CONVERSIONS_UPDATED, linuxConversions } from "@/config/linux-conversions";
import { docsHref, getDocsIndex } from "@/lib/productDocs";
import {
  LOCALES,
  SITE_URL,
  buildOgImageUrl,
  buildSitemapAlternates,
} from "@/lib/seo";

export const revalidate = 3600;

const SITE_LAST_MODIFIED = "2026-12-23";
const LEGAL_LAST_MODIFIED = "2026-12-23";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [];

  // ─── 1. Core static localized pages ────────────────────────────────────
  const staticPages: Array<{
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    lastModified: string;
  }> = [
    { path: "", priority: 1.0, changeFrequency: "weekly", lastModified: SITE_LAST_MODIFIED },
    { path: "/product", priority: 0.95, changeFrequency: "weekly", lastModified: SITE_LAST_MODIFIED },
    {
      path: "/free-tools",
      priority: 0.92,
      changeFrequency: "weekly",
      // The hub changes when any tool does
      lastModified: freeTools.map((tool) => tool.updatedAt).sort().at(-1) ?? SITE_LAST_MODIFIED,
    },
    ...freeTools.map((tool) => ({
      path: `/free-tools/${tool.slug}`,
      priority: 0.88,
      changeFrequency: "monthly" as const,
      lastModified: tool.updatedAt,
    })),
    { path: "/compare", priority: 0.85, changeFrequency: "monthly", lastModified: SITE_LAST_MODIFIED },
    { path: "/blog", priority: 0.85, changeFrequency: "weekly", lastModified: SITE_LAST_MODIFIED },
    { path: "/about", priority: 0.7, changeFrequency: "monthly", lastModified: SITE_LAST_MODIFIED },
    { path: "/pricing", priority: 0.8, changeFrequency: "monthly", lastModified: SITE_LAST_MODIFIED },
    { path: "/contact", priority: 0.6, changeFrequency: "monthly", lastModified: SITE_LAST_MODIFIED },
    { path: "/terms", priority: 0.4, changeFrequency: "yearly", lastModified: LEGAL_LAST_MODIFIED },
    { path: "/refund-policy", priority: 0.4, changeFrequency: "yearly", lastModified: LEGAL_LAST_MODIFIED },
    { path: "/privacy", priority: 0.4, changeFrequency: "yearly", lastModified: LEGAL_LAST_MODIFIED },
    { path: "/dotshare/privacy", priority: 0.45, changeFrequency: "yearly", lastModified: LEGAL_LAST_MODIFIED },
    ...mobileAppIds.flatMap((app) =>
      appDocuments.map((document) => ({
        path: `/${app}/${document}`,
        priority: 0.35,
        changeFrequency: "yearly" as const,
        lastModified: LEGAL_LAST_MODIFIED,
      }))
    ),
  ];

  for (const page of staticPages) {
    const alternates = buildSitemapAlternates(page.path);
    for (const locale of LOCALES) {
      entries.push({
        url: `${SITE_URL}/${locale}${page.path}`,
        lastModified: page.lastModified,
        changeFrequency: page.changeFrequency,
        priority: page.priority,
        alternates,
      });
    }
  }

  // ─── 2. Category landing pages (/tools/[category]) ─────────────────────
  for (const category of toolCategories) {
    const path = `/tools/${category.slug}`;
    const alternates = buildSitemapAlternates(path);
    for (const locale of LOCALES) {
      entries.push({
        url: `${SITE_URL}/${locale}${path}`,
        lastModified: category.updatedAt,
        changeFrequency: "weekly",
        priority: 0.9,
        alternates,
      });
    }
  }

  // ─── 3. Desktop & VS Code product pages (+ OG image sitemap) ───────────
  for (const product of products) {
    const path = `/product/${product.slug}`;
    const alternates = buildSitemapAlternates(path);
    const ogImg = buildOgImageUrl({
      title: product.translations.en.title,
      subtitle: product.translations.en.description,
      category: product.category,
      brand: "dotsuite.dev",
    }).replaceAll("&", "&amp;");

    for (const locale of LOCALES) {
      entries.push({
        url: `${SITE_URL}/${locale}${path}`,
        lastModified: SITE_LAST_MODIFIED,
        changeFrequency: "weekly",
        priority: 0.88,
        alternates,
        images: [ogImg],
      });
    }
  }

  // ─── 4. Mobile Android app pages (+ image & video sitemaps) ────────────
  for (const appId of mobileAppIds) {
    const app = mobileApps[appId];
    const path = mobileProductPath("", appId);
    const alternates = buildSitemapAlternates(path);
    const images = [
      `${SITE_URL}${mobileAsset(appId, "icon")}`,
      ...app.screens.map((s) => `${SITE_URL}${mobileAsset(appId, s)}`),
    ];

    for (const locale of LOCALES) {
      entries.push({
        url: `${SITE_URL}/${locale}${path}`,
        lastModified: SITE_LAST_MODIFIED,
        changeFrequency: "monthly",
        priority: 0.88,
        alternates,
        images,
        ...(appId === "dotshredzilla"
          ? {
              videos: [
                {
                  title: "DotShredzilla — Offline Android Workout Tracker Demo",
                  thumbnail_loc: `${SITE_URL}/products/dotshredzilla/home.webp`,
                  description:
                    "See DotShredzilla in action: offline set logging, muscle heatmaps, rest-pause timers, and personal record tracking on Android.",
                  content_loc: `${SITE_URL}/products/dotshredzilla/demo.mp4`,
                },
              ],
            }
          : {}),
      });
    }
  }

  // ─── 5. Comparison landing pages (canonical EN) ────────────────────────
  for (const guide of comparisons) {
    entries.push({
      url: `${SITE_URL}/en/compare/${guide.slug}`,
      lastModified: guide.updatedAt,
      changeFrequency: "monthly",
      priority: 0.82,
    });
  }

  // ─── 6. Blog / Engineering guides (canonical EN) ───────────────────────
  for (const post of blogPosts) {
    entries.push({
      url: `${SITE_URL}/en/blog/${post.slug}`,
      lastModified: post.updatedAt,
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  // ─── 6b. Programmatic Linux conversion guides for DotMorph (canonical EN)
  for (const conv of linuxConversions) {
    entries.push({
      url: `${SITE_URL}/en/free-tools/linux-converter/${conv.slug}`,
      lastModified: conv.updatedAt ?? LINUX_CONVERSIONS_UPDATED,
      changeFrequency: "monthly",
      priority: 0.82,
    });
  }

  // ─── 7. Dynamic product documentation pages (canonical EN) ─────────────
  const productsWithDocs = products.filter((p) => p.docsBranch && p.githubRepo);
  const docsResults = await Promise.allSettled(
    productsWithDocs.map(async (p) => ({
      product: p,
      index: await getDocsIndex(p.githubRepo, p.docsBranch!),
    }))
  );

  for (const result of docsResults) {
    if (result.status !== "fulfilled" || !result.value.index) continue;
    const { product, index } = result.value;
    for (const section of index.sections) {
      for (const page of section.pages) {
        entries.push({
          url: `${SITE_URL}${docsHref("en", product.slug, index, page.slug)}`,
          lastModified: SITE_LAST_MODIFIED,
          changeFrequency: "weekly",
          priority: 0.78,
        });
      }
    }
  }

  return entries;
}
