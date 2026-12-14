import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

const PRIVATE_DISALLOW = [
  "/api/",
  "/_next/",
  "/dashboard/",
  "/*/dashboard/",
  "/admin/",
  "/*/admin/",
  "/login",
  "/*/login",
  "/register",
  "/*/register",
  "/forgot-password",
  "/*/forgot-password",
  "/reset-password",
  "/*/reset-password",
  "/verify-email",
  "/*/verify-email",
  "/resend-verification",
  "/*/resend-verification",
  "/oauth/",
  "/*/oauth/",
  "/banned",
  "/*/banned",
  "/search",
  "/*/search",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: [
          "/",
          "/api/og",
          "/api/proxy-image",
          "/api/indexnow/key",
          "/llms.txt",
          "/llms-full.txt",
          "/rss.xml",
        ],
        disallow: PRIVATE_DISALLOW,
      },
      // Yandex clean-param directive to prevent UTM / click-ID crawl waste
      {
        userAgent: "Yandex",
        allow: ["/", "/api/og", "/api/proxy-image"],
        disallow: PRIVATE_DISALLOW,
        other: {
          "Clean-param": "utm_source&utm_medium&utm_campaign&utm_term&utm_content&ref&fbclid&gclid",
        },
      },
      // Explicitly ALLOW AI Search / live retrieval bots (GEO) so DotSuite tools are cited in AI answers
      {
        userAgent: [
          "OAI-SearchBot",
          "ChatGPT-User",
          "PerplexityBot",
          "Perplexity-User",
          "Claude-SearchBot",
          "Claude-User",
          "Applebot",
        ],
        allow: ["/", "/llms.txt", "/llms-full.txt", "/api/og"],
        disallow: PRIVATE_DISALLOW,
      },
      // Block bulk model-training scrapers (separate from live AI search bots above)
      {
        userAgent: ["GPTBot", "CCBot", "Google-Extended", "Bytespider", "ClaudeBot", "anthropic-ai"],
        disallow: "/",
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
