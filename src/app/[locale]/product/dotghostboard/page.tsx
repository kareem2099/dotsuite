import type { Metadata } from "next";
import DotGhostBoardLanding from "@/components/dotghostboard/DotGhostBoardLanding";
import { DGB_LINUX_FALLBACK_VERSION, ghostLinuxCopy } from "@/components/dotghostboard/dotghostboard-landing-copy";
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

// A dedicated page replaces the generic /product/[slug] template for DotGhostBoard on Linux.
// The Android app has its own page at /product/dotghostboard-android.

type Props = { params: Promise<{ locale: string }> };

const product = products.find((p) => p.slug === "dotghostboard")!;

// The latest GitHub release (cached an hour), so install commands and the schema
// follow each release; the version in the copy file is only the fallback.
async function releasedVersion(): Promise<string> {
  try {
    const res = await fetch("https://api.github.com/repos/kareem2099/DotGhostBoard/releases/latest", {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });
    if (res.ok) {
      const data = (await res.json()) as { tag_name?: unknown };
      if (typeof data.tag_name === "string") {
        const version = data.tag_name.replace(/^v/, "");
        if (/^\d+\.\d+\.\d+$/.test(version)) return version;
      }
    }
  } catch {
    // GitHub unreachable or rate-limited: keep the fallback
  }
  return DGB_LINUX_FALLBACK_VERSION;
}

function ogImage(locale: string) {
  const copy = ghostLinuxCopy[getPrivacyLanguage(locale)];
  return buildOgImageUrl({
    title: "DotGhostBoard",
    subtitle: copy.headline,
    category: product.category,
    brand: "dotsuite.dev",
    locale,
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = normalizeLocale((await params).locale);
  const copy = ghostLinuxCopy[getPrivacyLanguage(locale)];
  const url = `${SITE_URL}/${locale}/product/dotghostboard`;
  const image = ogImage(locale);
  const description = fitMetaDescription(copy.metaDescription);

  return {
    title: copy.metaTitle,
    description,
    keywords: [
      "DotGhostBoard",
      "clipboard manager Linux",
      "encrypted clipboard manager",
      "Kali Linux clipboard manager",
      "clipboard history Linux",
      "password vault Linux",
      "2FA authenticator Linux",
      "TOTP authenticator Linux",
      "PyQt6 clipboard manager",
      "open source clipboard manager",
      "dotsuite",
    ],
    alternates: buildAlternates(locale, "/product/dotghostboard"),
    openGraph: {
      type: "website",
      title: `${copy.metaTitle} | dotsuite`,
      description,
      url,
      siteName: "dotsuite",
      images: [{ url: image, width: 1200, height: 630, alt: copy.metaTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${copy.metaTitle} | dotsuite`,
      description,
      creator: TWITTER_HANDLE,
      site: TWITTER_HANDLE,
      images: [image],
    },
  };
}

export default async function Page({ params }: Props) {
  const locale = normalizeLocale((await params).locale);
  const copy = ghostLinuxCopy[getPrivacyLanguage(locale)];
  const version = await releasedVersion();

  const appSchema = buildSoftwareApplicationSchema({
    product,
    locale,
    version,
    ogImageUrl: ogImage(locale),
    screenshots: ["linux-history", "linux-vault", "linux-lock"].map(
      (name) => `${SITE_URL}/products/dotghostboard/${name}.webp`
    ),
  });
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: LOCALIZED_HOME_LABEL[locale], url: `${SITE_URL}/${locale}` },
    { name: LOCALIZED_PRODUCTS_LABEL[locale], url: `${SITE_URL}/${locale}/product` },
    { name: "DotGhostBoard", url: `${SITE_URL}/${locale}/product/dotghostboard` },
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
      <DotGhostBoardLanding locale={locale} version={version} />
    </>
  );
}
