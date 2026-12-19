import { Suspense } from "react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { products as staticProducts } from "@/config/products";
import { mobileApps, mobileAppIds, mobileProductPath } from "@/config/mobile-apps";
import { mobileAppCopy } from "@/config/mobile-app-copy";
import { toolCategories } from "@/config/tool-categories";
import { getPrivacyLanguage } from "@/components/privacy/privacy-language";
import MobileCatalog from "@/components/mobile/MobileCatalog";
import DotShareCatalogFeature from "@/components/dotshare/landing/DotShareCatalogFeature";
import DotGhostBoardCatalogFeature from "@/components/dotghostboard/DotGhostBoardCatalogFeature";
import ProductsCatalogClient from "./ProductsCatalogClient";
import JsonLd from "@/components/JsonLd";
import {
  SITE_URL,
  LOCALIZED_HOME_LABEL,
  LOCALIZED_PRODUCTS_LABEL,
  normalizeLocale,
  buildBreadcrumbSchema,
  buildItemListSchema,
} from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function ProductsPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const t = await getTranslations({ locale, namespace: "Product" });
  const language = getPrivacyLanguage(locale);
  const catalogCopy = mobileAppCopy[language];

  const sortedProducts = [...staticProducts].sort((a, b) => a.order - b.order);

  const itemListSchema = buildItemListSchema({
    name: catalogCopy.catalog,
    url: `${SITE_URL}/${locale}/product`,
    items: [
      ...sortedProducts.map((p) => {
        const tr = p.translations[locale] ?? p.translations.en;
        return {
          name: tr.title,
          url: `${SITE_URL}/${locale}/product/${p.slug}`,
          description: tr.description,
        };
      }),
      ...mobileAppIds.map((id) => ({
        name: mobileApps[id].name,
        url: `${SITE_URL}${mobileProductPath(language, id)}`,
        description: catalogCopy.apps[id].intro,
      })),
    ],
  });

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: catalogCopy.catalog,
    description: catalogCopy.catalogIntro,
    url: `${SITE_URL}/${locale}/product`,
    inLanguage: locale,
    mainEntity: itemListSchema,
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: LOCALIZED_HOME_LABEL[locale], url: `${SITE_URL}/${locale}` },
    { name: LOCALIZED_PRODUCTS_LABEL[locale], url: `${SITE_URL}/${locale}/product` },
  ]);

  const titleParts = t("heading").split(" ");

  return (
    <div className="min-h-screen">
      <JsonLd data={[collectionSchema, breadcrumbSchema]} />

      {/* Header */}
      <section className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          {titleParts[0]}{" "}
          <span className="text-(--primary)">{titleParts.slice(1).join(" ")}</span>
        </h1>
        <p className="text-xl text-(--text-muted) max-w-2xl mx-auto">
          {catalogCopy.catalogIntro}
        </p>

        {/* Crawl-friendly category hubs */}
        <nav
          aria-label="Product categories"
          className="mt-8 flex flex-wrap justify-center gap-2.5"
        >
          {toolCategories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/${locale}/tools/${cat.slug}`}
              className="px-4 py-2 text-xs sm:text-sm rounded-full border border-(--card-border) bg-(--card-bg) text-(--text-muted) hover:border-(--primary) hover:text-(--primary) transition-colors"
            >
              {(cat.copy[locale] ?? cat.copy.en).title}
            </Link>
          ))}
        </nav>
      </section>

      <MobileCatalog locale={locale} />

      <DotShareCatalogFeature locale={locale} />

      <DotGhostBoardCatalogFeature locale={locale} />

      <Suspense fallback={null}>
        <ProductsCatalogClient
          initialProducts={sortedProducts.filter((p) => p.slug !== "dotshare" && p.slug !== "dotghostboard")}
          locale={locale}
          toolsHeading={catalogCopy.tools}
        />
      </Suspense>

      {/* Cross-link to Free Online Tools Hub */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="p-6 sm:p-8 rounded-2xl border border-(--primary)/30 bg-(--card-bg) flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-(--primary) mb-1">
              {locale === "ar" ? "تعمل في المتصفح فوراً · صفر رفع للبيانات" : "Instant Browser Utilities · Zero Uploads"}
            </p>
            <h2 className="text-xl sm:text-2xl font-bold mb-1">
              {locale === "ar"
                ? "جرّب أدوات DotSuite المجانية أونلاين بدون تثبيت"
                : "Try DotSuite's Free Online Developer & Privacy Tools"}
            </h2>
            <p className="text-sm text-(--text-muted)">
              {locale === "ar"
                ? "فاحص .env، محوّل cURL، فاحص بوستات 7 منصات، مسح EXIF للصور، مولّد كلمات سر، اختصارات VS Code، باني Cron، و24 دليل تحويل للينكس."
                : ".env validator, cURL converter, 7-platform post checker, offline image EXIF stripper, password generator, VS Code keybindings builder, cron builder & 24 Linux conversion guides."}
            </p>
          </div>
          <Link
            href={`/${locale}/free-tools`}
            className="px-6 py-3 rounded-xl bg-(--primary) text-(--background) font-semibold hover:bg-(--primary-hover) transition-colors shrink-0 text-sm"
          >
            {locale === "ar" ? "افتح الأدوات المجانية ←" : "Open Free Tools →"}
          </Link>
        </div>
      </section>
    </div>
  );
}
