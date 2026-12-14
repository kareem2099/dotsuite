import type { Metadata } from "next";
import DotShareLanding from "@/components/dotshare/landing/DotShareLanding";
import { DOTSHARE_RELEASE, dotShareLandingCopy } from "@/components/dotshare/landing/dotshare-landing-copy";
import { getPrivacyLanguage } from "@/components/privacy/privacy-language";
import JsonLd from "@/components/JsonLd";
import { products } from "@/config/products";
import {
  SITE_URL,
  TWITTER_HANDLE,
  LOCALIZED_HOME_LABEL,
  LOCALIZED_PRODUCTS_LABEL,
  normalizeLocale,
  buildAlternates,
  buildOgImageUrl,
  buildSoftwareApplicationSchema,
  buildBreadcrumbSchema,
  fitMetaDescription,
} from "@/lib/seo";

// A dedicated page replaces the generic /product/[slug] template for DotShare.
// Its docs stay at /product/dotshare/docs, served by [slug]/docs.

type Props = { params: Promise<{ locale: string }> };

const product = products.find((p) => p.slug === "dotshare")!;

// The released version, read from Open VSX (cached an hour) so the page and its schema
// follow each release; the version in the copy file is only the fallback.
async function releasedVersion(): Promise<string> {
  try {
    const res = await fetch("https://open-vsx.org/api/FreeRave/dotshare", {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });
    if (res.ok) {
      const data = (await res.json()) as { version?: unknown };
      if (typeof data.version === "string" && /^\d+\.\d+\.\d+$/.test(data.version)) return data.version;
    }
  } catch {
    // Open VSX unreachable: keep the fallback
  }
  return DOTSHARE_RELEASE.version;
}

function ogImage(locale: string) {
  const copy = dotShareLandingCopy[getPrivacyLanguage(locale)];
  return buildOgImageUrl({
    title: "DotShare",
    subtitle: copy.headline,
    category: product.category,
    brand: "dotsuite.dev",
    locale,
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = normalizeLocale((await params).locale);
  const copy = dotShareLandingCopy[getPrivacyLanguage(locale)];
  const url = `${SITE_URL}/${locale}/product/dotshare`;
  const image = ogImage(locale);

  return {
    title: copy.metaTitle,
    description: fitMetaDescription(copy.metaDescription),
    keywords: [
      "DotShare",
      "DotShare MCP",
      "dotshare-cli",
      "DotShare VS Code",
      "MCP server social media",
      "AI agent publishing",
      ...(product.keywords ?? []),
      "dotsuite",
    ],
    alternates: buildAlternates(locale, "/product/dotshare"),
    openGraph: {
      type: "website",
      title: `${copy.metaTitle} | dotsuite`,
      description: fitMetaDescription(copy.metaDescription),
      url,
      siteName: "dotsuite",
      images: [{ url: image, width: 1200, height: 630, alt: copy.metaTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${copy.metaTitle} | dotsuite`,
      description: fitMetaDescription(copy.metaDescription),
      creator: TWITTER_HANDLE,
      site: TWITTER_HANDLE,
      images: [image],
    },
  };
}

export default async function Page({ params }: Props) {
  const locale = normalizeLocale((await params).locale);
  const copy = dotShareLandingCopy[getPrivacyLanguage(locale)];
  const version = await releasedVersion();

  const appSchema = buildSoftwareApplicationSchema({
    product,
    locale,
    version,
    ogImageUrl: ogImage(locale),
    screenshots: ["preview-table", "vscode-library", "cli", "dashboard-connections"].map(
      (name) => `${SITE_URL}/products/dotshare/${name}.webp`
    ),
  });
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: LOCALIZED_HOME_LABEL[locale], url: `${SITE_URL}/${locale}` },
    { name: LOCALIZED_PRODUCTS_LABEL[locale], url: `${SITE_URL}/${locale}/product` },
    { name: "DotShare", url: `${SITE_URL}/${locale}/product/dotshare` },
  ]);
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: copy.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <JsonLd data={[appSchema, breadcrumbSchema, faqSchema]} />
      <DotShareLanding locale={locale} version={version} />
    </>
  );
}
