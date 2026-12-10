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
} from "@/lib/seo";

// A dedicated page replaces the generic /product/[slug] template for DotShare.
// Its docs stay at /product/dotshare/docs, served by [slug]/docs.

type Props = { params: Promise<{ locale: string }> };

const product = products.find((p) => p.slug === "dotshare")!;

function ogImage(locale: string) {
  const copy = dotShareLandingCopy[getPrivacyLanguage(locale)];
  return buildOgImageUrl({
    title: "DotShare",
    subtitle: copy.headline,
    category: product.category,
    brand: "dotsuite",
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
    description: copy.metaDescription,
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
      description: copy.metaDescription,
      url,
      siteName: "dotsuite",
      images: [{ url: image, width: 1200, height: 630, alt: copy.metaTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${copy.metaTitle} | dotsuite`,
      description: copy.metaDescription,
      creator: TWITTER_HANDLE,
      site: TWITTER_HANDLE,
      images: [image],
    },
  };
}

export default async function Page({ params }: Props) {
  const locale = normalizeLocale((await params).locale);
  const copy = dotShareLandingCopy[getPrivacyLanguage(locale)];

  const appSchema = buildSoftwareApplicationSchema({
    product,
    locale,
    version: DOTSHARE_RELEASE.version,
    ogImageUrl: ogImage(locale),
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
      <DotShareLanding locale={locale} />
    </>
  );
}
