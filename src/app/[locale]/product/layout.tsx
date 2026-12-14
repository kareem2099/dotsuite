import type { Metadata } from "next";
import { getPrivacyLanguage } from "@/components/privacy/privacy-language";
import { mobileAppCopy } from "@/config/mobile-app-copy";
import {
  SITE_URL,
  TWITTER_HANDLE,
  buildAlternates,
  buildOgImageUrl,
  normalizeLocale,
} from "@/lib/seo";

const CATALOG_SEO_TITLES: Record<string, string> = {
  en: "All Products: VS Code, Linux & Android Tools",
  ar: "كل المنتجات: أدوات VS Code ولينكس وأندرويد",
  de: "Alle Produkte: Tools für VS Code, Linux & Android",
  fr: "Tous les produits : outils VS Code, Linux et Android",
  ru: "Все продукты: инструменты для VS Code, Linux и Android",
};

type Props = {
  params: Promise<{ locale: string }>;
  children: React.ReactNode;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);

  const copy = mobileAppCopy[getPrivacyLanguage(locale)];
  // Search title: names what's in the catalog (copy.catalog stays the on-page label)
  const title = CATALOG_SEO_TITLES[getPrivacyLanguage(locale)] ?? copy.catalog;
  const description = copy.catalogIntro;
  const ogImageUrl = buildOgImageUrl({
    title,
    subtitle: description,
    brand: "dotsuite.dev",
    locale,
  });

  return {
    title: {
      default: title,
      template: "%s | dotsuite",
    },
    description,
    keywords: [
      "VS Code extensions list",
      "developer tools catalog",
      "open source VS Code plugins",
      "Python developer utilities",
      "Linux file converter",
      "offline Android apps",
      "dotsuite products",
      "DotFetch",
      "DotShare",
      "DotMorph",
      "DotAegis",
      "DotShredzilla",
    ],
    alternates: buildAlternates(locale, "/product"),
    openGraph: {
      type: "website",
      title,
      description,
      url: `${SITE_URL}/${locale}/product`,
      siteName: "dotsuite",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: TWITTER_HANDLE,
      site: TWITTER_HANDLE,
      images: [ogImageUrl],
    },
  };
}

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
