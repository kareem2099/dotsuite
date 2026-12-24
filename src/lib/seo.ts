import type { Metadata } from "next";
import { SUPPORT_EMAIL } from "@/lib/support";
import { products, type IProduct } from "@/config/products";
import { mobileApps, mobileAsset, mobileProductPath, type MobileAppId } from "@/config/mobile-apps";
import { mobileAppCopy } from "@/config/mobile-app-copy";
import { getPrivacyLanguage } from "@/components/privacy/privacy-language";

// ─── Core Constants ──────────────────────────────────────────────────────────

function resolveSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.SITE_URL ||
    (process.env.NEXTAUTH_URL && !process.env.NEXTAUTH_URL.includes("localhost")
      ? process.env.NEXTAUTH_URL
      : "https://dotsuite.dev");
  return raw.replace(/\/+$/, "");
}

export const SITE_URL = resolveSiteUrl();
export const SITE_NAME = "dotsuite";
export const TWITTER_HANDLE = "@FreeRave2";
export const LOCALES = ["en", "ar", "fr", "de", "ru"] as const;
export type SiteLocale = (typeof LOCALES)[number];

export const TOTAL_PRODUCTS_COUNT = products.length + Object.keys(mobileApps).length;

export const OG_LOCALE_MAP: Record<SiteLocale, string> = {
  en: "en_US",
  ar: "ar_EG",
  fr: "fr_FR",
  de: "de_DE",
  ru: "ru_RU",
};

export const SOCIAL_PROFILES = [
  "https://freerave.dev",
  "https://github.com/kareem2099",
  "https://dev.to/freerave",
  "https://x.com/FreeRave2",
  "https://bsky.app/profile/freerave.bsky.social",
  "https://mastodon.social/@FreeRave",
  "https://www.linkedin.com/in/freerave/",
  "https://www.youtube.com/@DotFreeRave",
  "https://medium.com/@freerave",
  "https://www.tiktok.com/@dotfreerave",
  "https://www.instagram.com/dotfreerave/",
  "https://www.facebook.com/profile.php?id=61582297589938",
] as const;

export const NOINDEX_METADATA: Metadata = {
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

export const NOINDEX_FOLLOW_METADATA: Metadata = {
  robots: {
    index: false,
    follow: true,
    googleBot: { index: false, follow: true },
  },
};

// ─── Locale Normalization ────────────────────────────────────────────────────

export function normalizeLocale(locale: string): SiteLocale {
  return (LOCALES.find((l) => l === locale) ?? "en") as SiteLocale;
}

export function getOgLocale(locale: string): string {
  return OG_LOCALE_MAP[normalizeLocale(locale)];
}

export function getAlternateOgLocales(locale: string): string[] {
  const current = normalizeLocale(locale);
  return LOCALES.filter((l) => l !== current).map((l) => OG_LOCALE_MAP[l]);
}

// ─── Alternates (Canonical + hreflang + x-default) ───────────────────────────

/**
 * Builds canonical + full hreflang alternates including `x-default`.
 * @param locale Active locale (e.g. "en", "ar")
 * @param path Route path WITHOUT locale prefix ("" for home, "/about", "/product/dotfetch")
 */
export function buildAlternates(locale: string, path: string): NonNullable<Metadata["alternates"]> {
  const loc = normalizeLocale(locale);
  const cleanPath = path === "/" ? "" : path;

  return {
    canonical: `${SITE_URL}/${loc}${cleanPath}`,
    languages: {
      ...Object.fromEntries(LOCALES.map((l) => [l, `${SITE_URL}/${l}${cleanPath}`])),
      "x-default": `${SITE_URL}/en${cleanPath}`,
    },
  };
}

export function buildSitemapAlternates(path: string): { languages: Record<string, string> } {
  const cleanPath = path === "/" ? "" : path;
  return {
    languages: {
      ...Object.fromEntries(LOCALES.map((l) => [l, `${SITE_URL}/${l}${cleanPath}`])),
      "x-default": `${SITE_URL}/en${cleanPath}`,
    },
  };
}

// ─── Dynamic OG Image URL Builder ────────────────────────────────────────────

export function buildOgImageUrl(opts: {
  title: string;
  subtitle?: string;
  category?: string;
  brand?: string;
  locale?: string;
}): string {
  const params = new URLSearchParams();
  params.set("title", opts.title.slice(0, 120));
  if (opts.subtitle) params.set("subtitle", opts.subtitle.slice(0, 180));
  if (opts.category) params.set("category", opts.category);
  params.set("brand", opts.brand ?? "dotsuite.dev");
  if (opts.locale) params.set("locale", normalizeLocale(opts.locale));
  return `${SITE_URL}/api/og?${params.toString()}`;
}

// ─── Localized Labels for SEO ────────────────────────────────────────────────

export const LOCALIZED_HOME_LABEL: Record<SiteLocale, string> = {
  en: "Home",
  ar: "الرئيسية",
  fr: "Accueil",
  de: "Startseite",
  ru: "Главная",
};

export const LOCALIZED_PRODUCTS_LABEL: Record<SiteLocale, string> = {
  en: "Products",
  ar: "المنتجات",
  fr: "Produits",
  de: "Produkte",
  ru: "Продукты",
};

export const LOCALIZED_DOCS_LABEL: Record<SiteLocale, string> = {
  en: "Docs",
  ar: "التوثيق",
  fr: "Documentation",
  de: "Dokumentation",
  ru: "Документация",
};

export const LOCALIZED_CATEGORY_LABELS: Record<
  SiteLocale,
  Record<"vscode" | "python" | "nextjs" | "android", string>
> = {
  en: {
    vscode: "VS Code Extension",
    python: "Python & Linux Tool",
    nextjs: "Next.js Solution",
    android: "Android App",
  },
  ar: {
    vscode: "إضافة VS Code",
    python: "أداة Python ولينكس",
    nextjs: "حل Next.js",
    android: "تطبيق أندرويد",
  },
  fr: {
    vscode: "Extension VS Code",
    python: "Outil Python & Linux",
    nextjs: "Solution Next.js",
    android: "Application Android",
  },
  de: {
    vscode: "VS Code-Erweiterung",
    python: "Python- & Linux-Tool",
    nextjs: "Next.js-Lösung",
    android: "Android-App",
  },
  ru: {
    vscode: "Расширение VS Code",
    python: "Инструмент Python и Linux",
    nextjs: "Решение Next.js",
    android: "Приложение Android",
  },
};

/** Search engines cut meta descriptions at about 160 characters */
const META_DESCRIPTION_MAX = 160;

/** Shortens text to `max` characters at a word boundary, ending with an ellipsis when cut */
export function fitMetaDescription(text: string, max = META_DESCRIPTION_MAX): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  const head = (lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:.—–-]+$/u, "");
  return `${head}…`;
}

export function buildLocalizedProductSeoDescription(
  locale: SiteLocale,
  description: string,
  category: IProduct["category"],
  isPaid: boolean
): string {
  // Long descriptions stand alone; short ones keep the localized suffix trimmed cleanly to 160 chars
  const full = buildProductSeoDescriptionWithSuffix(locale, description, category, isPaid);
  if (full.length <= META_DESCRIPTION_MAX) return full;
  const sentence = /[.!?。]$/.test(description.trim()) ? description.trim() : `${description.trim()}.`;
  if (sentence.length >= 80) return fitMetaDescription(sentence);
  return fitMetaDescription(full);
}

function buildProductSeoDescriptionWithSuffix(
  locale: SiteLocale,
  description: string,
  category: IProduct["category"],
  isPaid: boolean
): string {
  const catLabel = LOCALIZED_CATEGORY_LABELS[locale][category];
  const isExt = category === "vscode";

  switch (locale) {
    case "ar":
      return `${description}. ${isPaid ? "أداة" : "أداة مجانية ومفتوحة المصدر"} (${catLabel}) من dotsuite، حُمّلت أكثر من 13,000 مرة. ${
        isExt ? "ثبّتها مباشرة من VS Code Marketplace." : "حمّلها مباشرة من GitHub."
      }`;
    case "fr":
      return `${description}. ${catLabel} ${isPaid ? "" : "gratuit et open source "}par dotsuite, téléchargé plus de 13 000 fois. ${
        isExt ? "Installez directement depuis le VS Code Marketplace." : "Téléchargez sur GitHub."
      }`;
    case "de":
      return `${description}. ${isPaid ? "" : "Kostenloses Open-Source-"}${catLabel} von dotsuite, über 13.000 Mal heruntergeladen. ${
        isExt ? "Direkt im VS Code Marketplace installieren." : "Auf GitHub herunterladen."
      }`;
    case "ru":
      return `${description}. ${isPaid ? "" : "Бесплатный инструмент с открытым исходным кодом — "}${catLabel} от dotsuite — более 13 000 загрузок. ${
        isExt ? "Установите прямо из VS Code Marketplace." : "Скачайте на GitHub."
      }`;
    default:
      return `${description}. ${isPaid ? "Privacy-first" : "Free and open-source"} ${catLabel.toLowerCase()} by dotsuite, downloaded 13,000+ times. ${
        isExt ? "Install directly from VS Code Marketplace." : "Download from GitHub."
      }`;
  }
}

// ─── JSON-LD Schema Builders ─────────────────────────────────────────────────

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: "DotSuite",
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/icon.png`,
      width: 512,
      height: 512,
    },
    image: `${SITE_URL}/og-image.png`,
    description:
      "dotsuite builds open-source VS Code extensions, Linux & Python utilities, and offline-first Android apps, downloaded 13,000+ times worldwide.",
    foundingDate: "2024",
    founder: {
      "@type": "Person",
      name: "Kareem",
      alternateName: "FreeRave",
      url: "https://freerave.dev",
      sameAs: ["https://github.com/kareem2099", "https://x.com/FreeRave2", "https://www.linkedin.com/in/freerave/"],
    },
    sameAs: [...SOCIAL_PROFILES],
    contactPoint: {
      "@type": "ContactPoint",
      email: SUPPORT_EMAIL,
      contactType: "customer support",
      availableLanguage: ["English", "Arabic", "French", "German", "Russian"],
    },
  };
}

export function buildWebSiteSchema(locale: string) {
  const loc = normalizeLocale(locale);
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    description:
      "Developer productivity tools — VS Code extensions, Python & Linux utilities, and Android apps.",
    publisher: { "@id": `${SITE_URL}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/${loc}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
    inLanguage: [...LOCALES],
  };
}

export function buildBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export interface RealReviewSchemaInput {
  authorName: string;
  rating: number;
  comment: string;
  createdAt?: string;
}

export function buildSoftwareApplicationSchema(opts: {
  product: IProduct;
  locale: string;
  version?: string | null;
  ogImageUrl: string;
  /** Absolute URLs of real screenshots; the OG card is used when there are none */
  screenshots?: string[];
  ratingStats?: { avgRating: number; numReviews: number } | null;
  reviews?: RealReviewSchemaInput[];
}) {
  const loc = normalizeLocale(opts.locale);
  const translation = opts.product.translations[loc] ?? opts.product.translations.en;
  const catLabel = LOCALIZED_CATEGORY_LABELS.en[opts.product.category];

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${SITE_URL}/${loc}/product/${opts.product.slug}#software`,
    name: translation.title,
    description: translation.description,
    applicationCategory:
      opts.product.category === "vscode" ? "DeveloperApplication" : "UtilitiesApplication",
    operatingSystem: opts.product.platforms ?? "Windows, macOS, Linux",
    url: `${SITE_URL}/${loc}/product/${opts.product.slug}`,
    image: opts.ogImageUrl,
    screenshot: opts.screenshots?.length ? opts.screenshots : opts.ogImageUrl,
    downloadUrl: opts.product.extensionId
      ? `https://marketplace.visualstudio.com/items?itemName=FreeRave.${opts.product.extensionId}`
      : opts.product.openDesktopUrl ?? `https://github.com/${opts.product.githubRepo}`,
    offers: {
      "@type": "Offer",
      price: String(opts.product.price ?? 0),
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    },
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    codeRepository: `https://github.com/${opts.product.githubRepo}`,
    license: `https://opensource.org/licenses/${opts.product.license ?? "Apache-2.0"}`,
    inLanguage: loc,
    keywords: [
      translation.title,
      catLabel,
      ...(opts.product.keywords ?? []),
      "dotsuite",
      "developer tools",
    ].join(", "),
  };

  if (opts.version && opts.version !== "N/A") {
    schema.softwareVersion = opts.version;
  }

  // Only emit aggregateRating when real verified user reviews exist (Google compliance)
  if (opts.ratingStats && opts.ratingStats.numReviews > 0 && opts.ratingStats.avgRating > 0) {
    schema.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: Number(opts.ratingStats.avgRating.toFixed(1)),
      reviewCount: opts.ratingStats.numReviews,
      ratingCount: opts.ratingStats.numReviews,
      bestRating: 5,
      worstRating: 1,
    };
  }

  if (opts.reviews && opts.reviews.length > 0) {
    schema.review = opts.reviews.slice(0, 5).map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.authorName || "Developer" },
      reviewRating: {
        "@type": "Rating",
        ratingValue: r.rating,
        bestRating: 5,
        worstRating: 1,
      },
      reviewBody: r.comment,
      ...(r.createdAt ? { datePublished: r.createdAt } : {}),
    }));
  }

  return schema;
}

const MOBILE_APP_SCHEMA_CATEGORIES: Record<MobileAppId, string> = {
  dotshredzilla: "HealthApplication",
  dotreminder: "ProductivityApplication",
  dotglide: "UtilitiesApplication",
  dotghostboard: "SecurityApplication",
  dotzizo: "GameApplication",
};

export function buildMobileApplicationSchema(appId: MobileAppId, locale: string) {
  const language = getPrivacyLanguage(locale);
  const app = mobileApps[appId];
  const copy = mobileAppCopy[language].apps[appId];
  const url = `${SITE_URL}${mobileProductPath(language, appId)}`;
  const screenshots = app.screens.map((s) => `${SITE_URL}${mobileAsset(appId, s)}`);

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    "@id": `${url}#app`,
    name: app.name,
    description: copy.intro,
    applicationCategory: MOBILE_APP_SCHEMA_CATEGORIES[appId],
    operatingSystem: "ANDROID",
    url,
    image: `${SITE_URL}${mobileAsset(appId, "icon")}`,
    screenshot: screenshots,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      availability: appId === "dotzizo" && !app.packageId ? "https://schema.org/PreOrder" : "https://schema.org/InStock",
    },
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: language,
  };

  if (app.packageId) {
    schema.installUrl = `https://play.google.com/store/apps/details?id=${app.packageId}`;
    schema.downloadUrl = `https://play.google.com/store/apps/details?id=${app.packageId}`;
  }

  if (app.repository) {
    schema.codeRepository = `https://github.com/${app.repository}`;
  }

  return schema;
}

export function buildItemListSchema(opts: {
  name: string;
  url: string;
  items: Array<{ name: string; url: string; description?: string }>;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: opts.name,
    url: opts.url,
    numberOfItems: opts.items.length,
    itemListElement: opts.items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      url: item.url,
      ...(item.description ? { description: item.description } : {}),
    })),
  };
}

export function buildTechArticleSchema(opts: {
  headline: string;
  description: string;
  url: string;
  image: string;
  productName: string;
  version?: string | null;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: opts.headline,
    description: opts.description,
    url: opts.url,
    mainEntityOfPage: { "@type": "WebPage", "@id": opts.url },
    image: opts.image,
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    about: { "@type": "SoftwareApplication", name: opts.productName },
    inLanguage: "en",
    ...(opts.version ? { version: opts.version } : {}),
  };
}

export function buildBlogPostingSchema(opts: {
  headline: string;
  description: string;
  url: string;
  image: string;
  datePublished: string;
  dateModified?: string;
  keywords?: string[];
  locale?: string;
  wordCount?: number;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: opts.headline,
    description: opts.description,
    url: opts.url,
    mainEntityOfPage: { "@type": "WebPage", "@id": opts.url },
    image: opts.image,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified ?? opts.datePublished,
    author: {
      "@type": "Person",
      name: "Kareem (FreeRave)",
      url: "https://github.com/kareem2099",
    },
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: opts.locale ?? "en",
    ...(opts.keywords?.length ? { keywords: opts.keywords.join(", ") } : {}),
    ...(opts.wordCount ? { wordCount: opts.wordCount } : {}),
  };
}
