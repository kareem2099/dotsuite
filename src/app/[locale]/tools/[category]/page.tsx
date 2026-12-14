import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { toolCategories, getToolCategory } from "@/config/tool-categories";
import { products as staticProducts } from "@/config/products";
import { mobileApps, mobileAsset, mobileProductPath } from "@/config/mobile-apps";
import { mobileAppCopy } from "@/config/mobile-app-copy";
import { getPrivacyLanguage } from "@/components/privacy/privacy-language";
import JsonLd from "@/components/JsonLd";
import {
  LOCALES,
  SITE_URL,
  TWITTER_HANDLE,
  LOCALIZED_HOME_LABEL,
  LOCALIZED_PRODUCTS_LABEL,
  normalizeLocale,
  buildAlternates,
  buildOgImageUrl,
  buildBreadcrumbSchema,
  buildItemListSchema,
  fitMetaDescription,
} from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string; category: string }>;
};

export async function generateStaticParams() {
  return toolCategories.flatMap((cat) =>
    LOCALES.map((locale) => ({ locale, category: cat.slug }))
  );
}

const CATEGORY_HEADINGS: Record<string, { faq: string; others: string }> = {
  en: { faq: "Frequently Asked Questions", others: "Explore Other Tool Categories" },
  ar: { faq: "أسئلة شائعة", others: "تصفح فئات أخرى" },
  fr: { faq: "Questions fréquentes", others: "Explorer les autres catégories" },
  de: { faq: "Häufige Fragen", others: "Weitere Kategorien entdecken" },
  ru: { faq: "Частые вопросы", others: "Другие категории инструментов" },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale, category: slug } = await params;
  const locale = normalizeLocale(rawLocale);
  const category = getToolCategory(slug);
  if (!category) return {};

  const copy = category.copy[locale] ?? category.copy.en;
  const ogImage = buildOgImageUrl({
    title: copy.title,
    subtitle: copy.description,
    category: category.ogCategory,
    brand: "dotsuite.dev",
    locale,
  });

  return {
    title: copy.metaTitle,
    description: fitMetaDescription(copy.metaDescription ?? copy.description),
    keywords: copy.keywords,
    alternates: buildAlternates(locale, `/tools/${category.slug}`),
    openGraph: {
      type: "website",
      title: `${copy.metaTitle} | dotsuite`,
      description: fitMetaDescription(copy.metaDescription ?? copy.description),
      url: `${SITE_URL}/${locale}/tools/${category.slug}`,
      siteName: "dotsuite",
      images: [{ url: ogImage, width: 1200, height: 630, alt: copy.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${copy.metaTitle} | dotsuite`,
      description: fitMetaDescription(copy.metaDescription ?? copy.description),
      creator: TWITTER_HANDLE,
      site: TWITTER_HANDLE,
      images: [ogImage],
    },
  };
}

export default async function ToolCategoryPage({ params }: Props) {
  const { locale: rawLocale, category: slug } = await params;
  const locale = normalizeLocale(rawLocale);
  const category = getToolCategory(slug);
  if (!category) notFound();

  const copy = category.copy[locale] ?? category.copy.en;
  const language = getPrivacyLanguage(locale);
  const matchedProducts = category.productSlugs
    .map((s) => staticProducts.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const matchedMobileIds = category.mobileAppIds ?? [];

  const listItems = [
    ...matchedProducts.map((p) => {
      const tr = p.translations[locale] ?? p.translations.en;
      return {
        name: tr.title,
        url: `${SITE_URL}/${locale}/product/${p.slug}`,
        description: tr.description,
      };
    }),
    ...matchedMobileIds.map((id) => ({
      name: mobileApps[id].name,
      url: `${SITE_URL}${mobileProductPath(language, id)}`,
      description: mobileAppCopy[language].apps[id].intro,
    })),
  ];

  const schemas: Array<Record<string, unknown>> = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: copy.title,
      description: copy.description,
      url: `${SITE_URL}/${locale}/tools/${category.slug}`,
      inLanguage: locale,
      mainEntity: buildItemListSchema({
        name: copy.title,
        url: `${SITE_URL}/${locale}/tools/${category.slug}`,
        items: listItems,
      }),
    },
    buildBreadcrumbSchema([
      { name: LOCALIZED_HOME_LABEL[locale], url: `${SITE_URL}/${locale}` },
      { name: LOCALIZED_PRODUCTS_LABEL[locale], url: `${SITE_URL}/${locale}/product` },
      { name: copy.title, url: `${SITE_URL}/${locale}/tools/${category.slug}` },
    ]),
  ];

  if (copy.faqs.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: copy.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    });
  }

  return (
    <div className="min-h-screen py-14">
      <JsonLd data={schemas} />
      <div className="max-w-6xl mx-auto px-6">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-sm text-(--text-muted) mb-6 flex items-center gap-2">
          <Link href={`/${locale}`} className="hover:text-(--primary)">
            {LOCALIZED_HOME_LABEL[locale]}
          </Link>
          <span aria-hidden="true">/</span>
          <Link href={`/${locale}/product`} className="hover:text-(--primary)">
            {LOCALIZED_PRODUCTS_LABEL[locale]}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-(--foreground)">{copy.title}</span>
        </nav>

        <header className="max-w-3xl mb-12">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
            {copy.title}
          </h1>
          <p className="text-lg text-(--text-muted) leading-relaxed">{copy.intro}</p>
        </header>

        {/* Desktop / VS Code / Python products */}
        {matchedProducts.length > 0 && (
          <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
            {matchedProducts.map((product) => {
              const tr = product.translations[locale] ?? product.translations.en;
              return (
                <Link
                  key={product._id}
                  href={`/${locale}/product/${product.slug}`}
                  className="group p-6 bg-(--card-bg) border border-(--card-border) rounded-xl hover:border-(--primary) hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-(--primary)/10 text-(--primary) border border-(--primary)/20 uppercase">
                        {product.category}
                      </span>
                      <span className="text-xs text-(--text-muted)">
                        {product.price > 0 ? `$${product.price}` : "Free"}
                      </span>
                    </div>
                    <h2 className="text-xl font-bold mb-2 group-hover:text-(--primary) transition-colors">
                      {tr.title}
                    </h2>
                    <p className="text-sm text-(--text-muted) leading-relaxed">
                      {tr.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-(--card-border)/60 text-xs text-(--text-muted) flex items-center justify-between">
                    <span>{product.githubRepo}</span>
                    <span className="text-(--primary) font-medium">→</span>
                  </div>
                </Link>
              );
            })}
          </section>
        )}

        {/* Mobile Android apps */}
        {matchedMobileIds.length > 0 && (
          <section className="grid md:grid-cols-2 gap-6 mb-14">
            {matchedMobileIds.map((appId) => {
              const app = mobileApps[appId];
              const appCopy = mobileAppCopy[language].apps[appId];
              return (
                <Link
                  key={appId}
                  href={mobileProductPath(language, appId)}
                  className="group p-6 bg-(--card-bg) border border-(--card-border) rounded-xl hover:border-(--primary) transition-all flex items-start gap-5"
                >
                  <Image
                    src={mobileAsset(appId, "icon")}
                    alt={`${app.name} icon`}
                    width={64}
                    height={64}
                    className="rounded-xl shrink-0"
                  />
                  <div>
                    <p className="text-xs font-semibold text-(--primary) mb-1">{appCopy.category}</p>
                    <h2 className="text-xl font-bold mb-2 group-hover:text-(--primary) transition-colors">
                      {app.name}
                    </h2>
                    <p className="text-sm text-(--text-muted) leading-relaxed">{appCopy.intro}</p>
                  </div>
                </Link>
              );
            })}
          </section>
        )}

        {/* Explainer */}
        {copy.guide && copy.guide.length > 0 && (
          <section className="max-w-3xl mb-14 space-y-8">
            {copy.guide.map((part) => (
              <div key={part.title}>
                <h2 className="text-2xl font-bold mb-3">{part.title}</h2>
                {part.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-(--text-muted) leading-relaxed mb-3">{paragraph}</p>
                ))}
              </div>
            ))}
          </section>
        )}

        {/* FAQs */}
        {copy.faqs.length > 0 && (
          <section className="max-w-3xl mb-14" aria-labelledby="cat-faq-heading">
            <h2 id="cat-faq-heading" className="text-2xl font-bold mb-5">
              {CATEGORY_HEADINGS[locale]?.faq ?? CATEGORY_HEADINGS.en.faq}
            </h2>
            <div className="space-y-4">
              {copy.faqs.map((faq) => (
                <details
                  key={faq.q}
                  className="bg-(--card-bg) border border-(--card-border) rounded-xl p-5"
                  open
                >
                  <summary className="font-semibold cursor-pointer">{faq.q}</summary>
                  <p className="mt-3 text-sm text-(--text-muted) leading-relaxed">{faq.a}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* Cross-category navigation */}
        <section className="pt-10 border-t border-(--card-border)">
          <h2 className="text-lg font-semibold mb-4">
            {CATEGORY_HEADINGS[locale]?.others ?? CATEGORY_HEADINGS.en.others}
          </h2>
          <div className="flex flex-wrap gap-3">
            {toolCategories
              .filter((c) => c.slug !== category.slug)
              .map((other) => (
                <Link
                  key={other.slug}
                  href={`/${locale}/tools/${other.slug}`}
                  className="px-4 py-2 text-sm rounded-lg border border-(--card-border) bg-(--card-bg) hover:border-(--primary) hover:text-(--primary) transition-colors"
                >
                  {(other.copy[locale] ?? other.copy.en).title}
                </Link>
              ))}
            <Link
              href={`/${locale}/compare`}
              className="px-4 py-2 text-sm rounded-lg border border-(--card-border) bg-(--card-bg) hover:border-(--primary) hover:text-(--primary) transition-colors"
            >
              {locale === "ar" ? "مقارنة الأدوات" : "Tool Comparisons"}
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
