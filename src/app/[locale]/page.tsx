import { type Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { products as staticProducts } from "@/config/products";
import { mobileApps, mobileProductPath } from "@/config/mobile-apps";
import { mobileAppCopy } from "@/config/mobile-app-copy";
import { toolCategories } from "@/config/tool-categories";
import JsonLd from "@/components/JsonLd";
import {
  SITE_URL,
  TOTAL_PRODUCTS_COUNT,
  LOCALIZED_HOME_LABEL,
  normalizeLocale,
  buildAlternates,
  buildOgImageUrl,
  buildBreadcrumbSchema,
} from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);

  const titles: Record<string, string> = {
    en: "dotsuite — Open-Source VS Code Extensions, Linux Tools & Android Apps",
    ar: "dotsuite — إضافات VS Code وأدوات لينكس وتطبيقات أندرويد مفتوحة المصدر",
    fr: "dotsuite — Extensions VS Code, Outils Linux & Apps Android Open Source",
    de: "dotsuite — Open-Source VS Code-Erweiterungen, Linux-Tools & Android-Apps",
    ru: "dotsuite — Open-Source расширения VS Code, утилиты Linux и приложения Android",
  };

  const descriptions: Record<string, string> = {
    en: `dotsuite builds the developer tools you wish existed. ${TOTAL_PRODUCTS_COUNT} VS Code extensions, Linux & Python utilities, and offline Android apps — downloaded 13,000+ times worldwide.`,
    ar: `dotsuite تبني أدوات المطورين التي طالما تمنيتها. ${TOTAL_PRODUCTS_COUNT} أداة وتطبيق تشمل إضافات VS Code وأدوات لينكس و Python وتطبيقات أندرويد — حُمّلت أكثر من 13,000 مرة.`,
    fr: `dotsuite crée les outils développeurs que vous souhaitiez avoir. ${TOTAL_PRODUCTS_COUNT} extensions VS Code, utilitaires Linux/Python et apps Android — téléchargées plus de 13 000 fois.`,
    de: `dotsuite entwickelt die Entwickler-Tools, die Sie sich immer gewünscht haben. ${TOTAL_PRODUCTS_COUNT} VS Code-Erweiterungen, Linux-/Python-Tools und Android-Apps — über 13.000 Downloads.`,
    ru: `dotsuite создаёт инструменты разработчика, о которых вы мечтали. ${TOTAL_PRODUCTS_COUNT} расширений VS Code, утилит Linux/Python и Android-приложений — более 13 000 загрузок.`,
  };

  const title = titles[locale] ?? titles.en;
  const description = descriptions[locale] ?? descriptions.en;
  const ogImage = buildOgImageUrl({
    title: "dotsuite",
    subtitle: "VS Code Extensions, Linux Tools & Android Apps",
    brand: "dotsuite.dev",
    locale: "en",
  });

  return {
    title: { absolute: title },
    description,
    alternates: buildAlternates(locale, ""),
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/${locale}`,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

// ─── Static data ──────────────────────────────────────────────────────────────

const STATS = [
  { value: "13,663+", labelKey: "statDownloads" },
  { value: "3,937+", labelKey: "statFollowers" },
  { value: `${TOTAL_PRODUCTS_COUNT}`, labelKey: "statTools" },
  { value: "62+", labelKey: "statArticles" },
] as const;

const TRUST_BADGE_COPY: Record<string, { before: string; after: string }> = {
  en: { before: "Trusted by", after: "developers worldwide" },
  ar: { before: "موثوق من أكثر من", after: "مطور حول العالم" },
  fr: { before: "Utilisé par", after: "développeurs dans le monde" },
  de: { before: "Vertraut von", after: "Entwicklern weltweit" },
  ru: { before: "Нам доверяют", after: "разработчиков по всему миру" },
};

const WHY_FEATURES = [
  {
    icon: "🛡️",
    titleKey: "featureSecTitle",
    descKey: "featureSecDesc",
  },
  {
    icon: "🌍",
    titleKey: "featureLangTitle",
    descKey: "featureLangDesc",
  },
  {
    icon: "⚡",
    titleKey: "featurePerfTitle",
    descKey: "featurePerfDesc",
  },
  {
    icon: "🔓",
    titleKey: "featureOpenTitle",
    descKey: "featureOpenDesc",
  },
  {
    icon: "🔄",
    titleKey: "featureUpdTitle",
    descKey: "featureUpdDesc",
  },
  {
    icon: "🤝",
    titleKey: "featureSupTitle",
    descKey: "featureSupDesc",
  },
] as const;

const categoryColors: Record<string, string> = {
  vscode: "text-blue-500 bg-blue-500/10 border-blue-500/20",
  python: "text-yellow-500 bg-yellow-500/10 border-yellow-500/20",
  android: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  nextjs: "text-white bg-white/10 border-white/20",
};

const FEATURED_TOOL_SLUGS = ["dotshare", "dotfetch", "dotmorph", "dotaegis"] as const;
const FEATURED_MOBILE_IDS = ["dotshredzilla", "dotglide"] as const;

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function HomePage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const t = await getTranslations({ locale, namespace: "Home" });
  const trustBadge = TRUST_BADGE_COPY[locale] ?? TRUST_BADGE_COPY.en;

  // Curated flagship mix across VS Code, Linux/Python, AI/MCP, and Android (100% SSR HTML)
  const featuredCards = [
    ...FEATURED_TOOL_SLUGS.flatMap((slug) => {
      const product = staticProducts.find((p) => p.slug === slug);
      if (!product) return [];
      const tr = product.translations[locale] ?? product.translations.en;
      return [{
        key: product._id,
        href: `/${locale}/product/${product.slug}`,
        category: product.category,
        badge: product.category === "vscode" ? "VS Code" : "Linux & Python",
        premium: product.hasLicense,
        title: tr.title,
        description: tr.description,
      }];
    }),
    ...FEATURED_MOBILE_IDS.map((id) => {
      const app = mobileApps[id];
      const copy = mobileAppCopy[locale].apps[id];
      return {
        key: `mobile_${id}`,
        href: mobileProductPath(locale, id),
        category: "android",
        badge: "Android",
        premium: false,
        title: app.name,
        description: copy.intro,
      };
    }),
  ];

  // BreadcrumbList JSON-LD for home
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: LOCALIZED_HOME_LABEL[locale], url: `${SITE_URL}/${locale}` },
  ]);

  // FAQ Schema JSON-LD
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: t("faqQ1"),
        acceptedAnswer: {
          "@type": "Answer",
          text: t("faqA1"),
        },
      },
      {
        "@type": "Question",
        name: t("faqQ2"),
        acceptedAnswer: {
          "@type": "Answer",
          text: t("faqA2"),
        },
      },
      {
        "@type": "Question",
        name: t("faqQ3"),
        acceptedAnswer: {
          "@type": "Answer",
          text: t("faqA3"),
        },
      },
      {
        "@type": "Question",
        name: t("faqQ4"),
        acceptedAnswer: {
          "@type": "Answer",
          text: t("faqA4"),
        },
      },
      {
        "@type": "Question",
        name: t("faqQ5"),
        acceptedAnswer: {
          "@type": "Answer",
          text: t("faqA5"),
        },
      },
    ],
  };

  return (
    <>
      <JsonLd data={[breadcrumbSchema, faqSchema]} />

      <div className="min-h-screen">

        {/* ═══════════════════════════════════════════════════════════════════
            HERO SECTION
        ═══════════════════════════════════════════════════════════════════ */}
        <section className="relative overflow-hidden">
          {/* Background grid effect */}
          <div
            className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06]"
            style={{
              backgroundImage: `linear-gradient(var(--card-border) 1px, transparent 1px),
                linear-gradient(to right, var(--card-border) 1px, transparent 1px)`,
              backgroundSize: "64px 64px",
            }}
          />
          {/* Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-(--primary)/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative max-w-6xl mx-auto px-6 py-28 text-center">
            {/* Trust badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 text-sm font-medium
                            bg-(--card-bg) border border-(--card-border) rounded-full
                            text-(--text-muted) shadow-sm">
              <span className="w-2 h-2 rounded-full bg-(--primary) animate-pulse" />
              {trustBadge.before} <strong className="text-(--foreground) mx-1">13,000+</strong> {trustBadge.after}
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-[1.12] tracking-tight">
              {t("heroLine1")}{" "}
              <span
                className="text-(--primary)"
                style={locale === "ar" ? undefined : { fontFamily: "'JetBrains Mono', monospace" }}
              >
                {t("heroLine2")}
              </span>
            </h1>

            <p className="text-xl text-(--text-muted) max-w-2xl mx-auto mb-10 leading-relaxed">
              {t("heroSubtitle")}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href={`/${locale}/product`}
                id="cta-explore-products"
                className="group inline-flex items-center gap-2 px-8 py-4
                           bg-(--primary) text-(--background) font-semibold
                           rounded-xl hover:bg-(--primary-hover) transition-all
                           duration-200 shadow-lg hover:shadow-(--primary)/25
                           hover:-translate-y-0.5"
              >
                {t("exploreProducts")}
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href={`/${locale}/about`}
                id="cta-learn-more"
                className="inline-flex items-center gap-2 px-8 py-4
                           border border-(--card-border) text-(--foreground)
                           font-semibold rounded-xl hover:border-(--primary)
                           hover:text-(--primary) transition-all duration-200
                           hover:-translate-y-0.5"
              >
                {t("learnMore")}
              </Link>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            STATS BAR
        ═══════════════════════════════════════════════════════════════════ */}
        <section className="border-y border-(--card-border) bg-(--card-bg)">
          <div className="max-w-6xl mx-auto px-6 py-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {STATS.map((stat) => (
                <div key={stat.labelKey}>
                  <div className="text-3xl md:text-4xl font-extrabold text-(--primary) tabular-nums">
                    {stat.value}
                  </div>
                  <div className="text-sm text-(--text-muted) mt-1">
                    {t(stat.labelKey)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            FEATURED PRODUCTS (SSR — Google sees all content)
        ═══════════════════════════════════════════════════════════════════ */}
        <section className="max-w-6xl mx-auto px-6 py-24" aria-labelledby="products-heading">
          <div className="text-center mb-14">
            <span className="text-xs font-semibold uppercase tracking-widest text-(--primary) mb-3 block">
              {t("productsLabel")}
            </span>
            <h2 id="products-heading" className="text-3xl md:text-4xl font-bold mb-4">
              {t("productsTitle")}
            </h2>
            <p className="text-(--text-muted) max-w-xl mx-auto">
              {t("productsSubtitle")}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCards.map((card) => {
              const categoryColor = categoryColors[card.category] ?? "text-(--primary) bg-(--primary)/10 border-(--primary)/20";

              return (
                <Link
                  key={card.key}
                  href={card.href}
                  className="group p-6 bg-(--card-bg) border border-(--card-border) rounded-xl
                             hover:border-(--primary) hover:-translate-y-1 hover:shadow-lg
                             transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-4">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${categoryColor}`}>
                      {card.badge}
                    </span>
                    {card.premium && (
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full
                                       bg-amber-500/10 text-amber-600 border border-amber-500/20">
                        Pro / Cloud
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-bold mb-2 group-hover:text-(--primary) transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-sm text-(--text-muted) leading-relaxed line-clamp-3">
                    {card.description}
                  </p>
                  <div className="mt-4 flex items-center gap-1 text-xs font-medium text-(--primary)
                                  opacity-0 group-hover:opacity-100 transition-opacity">
                    {t("viewProduct")}
                    <svg className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="text-center mt-10">
            <Link
              href={`/${locale}/product`}
              id="cta-view-all-products"
              className="inline-flex items-center gap-2 px-6 py-3
                         border border-(--card-border) text-(--foreground) font-medium
                         rounded-xl hover:border-(--primary) hover:text-(--primary)
                         transition-all duration-200"
            >
              {t("viewAllProducts")}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          {/* Category Landing Hubs — strong crawlable internal links */}
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {toolCategories.map((cat) => {
              const catCopy = cat.copy[locale] ?? cat.copy.en;
              return (
                <Link
                  key={cat.slug}
                  href={`/${locale}/tools/${cat.slug}`}
                  className="p-4 rounded-xl border border-(--card-border) bg-(--card-bg)/60 hover:border-(--primary) transition-colors"
                >
                  <h3 className="font-semibold text-sm text-(--foreground) mb-1">{catCopy.title}</h3>
                  <p className="text-xs text-(--text-muted) leading-relaxed line-clamp-3">{catCopy.description}</p>
                </Link>
              );
            })}
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            WHY DOTSUITE
        ═══════════════════════════════════════════════════════════════════ */}
        <section className="bg-(--card-bg) border-y border-(--card-border)">
          <div className="max-w-6xl mx-auto px-6 py-24" aria-labelledby="why-heading">
            <div className="text-center mb-14">
              <span className="text-xs font-semibold uppercase tracking-widest text-(--primary) mb-3 block">
                {t("whyLabel")}
              </span>
              <h2 id="why-heading" className="text-3xl md:text-4xl font-bold mb-4">
                {t("whyTitle")}
              </h2>
              <p className="text-(--text-muted) max-w-xl mx-auto">
                {t("whySubtitle")}
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {WHY_FEATURES.map((feat) => (
                <div
                  key={feat.titleKey}
                  className="p-6 bg-(--background) border border-(--card-border) rounded-xl
                             hover:border-(--primary)/40 transition-colors duration-300"
                >
                  <div className="text-3xl mb-4">{feat.icon}</div>
                  <h3 className="font-semibold text-lg mb-2">{t(feat.titleKey)}</h3>
                  <p className="text-sm text-(--text-muted) leading-relaxed">{t(feat.descKey)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            FAQ SECTION (Rich Snippets for Search Engines)
        ═══════════════════════════════════════════════════════════════════ */}
        <section id="faq" className="border-t border-(--card-border)/50 bg-(--card-bg)/30 scroll-mt-24">
          <div className="max-w-4xl mx-auto px-6 py-24" aria-labelledby="faq-heading">
            <div className="text-center mb-14">
              <span className="text-xs font-semibold uppercase tracking-widest text-(--primary) mb-3 block">
                {t("faqLabel")}
              </span>
              <h2 id="faq-heading" className="text-3xl md:text-4xl font-bold mb-4">
                {t("faqTitle")}
              </h2>
              <p className="text-(--text-muted) max-w-xl mx-auto">
                {t("faqSubtitle")}
              </p>
            </div>

            <div className="space-y-4">
              {([1, 2, 3, 4, 5] as const).map((idx) => (
                <details
                  key={idx}
                  className="group bg-(--background) border border-(--card-border) rounded-xl p-6 transition-all duration-200 open:border-(--primary)/50 open:shadow-sm"
                >
                  <summary className="flex items-center justify-between cursor-pointer list-none font-semibold text-lg text-(--foreground) hover:text-(--primary) transition-colors">
                    <span>{t(`faqQ${idx}` as `faqQ${typeof idx}`)}</span>
                    <span className="ml-4 flex-shrink-0 text-(--primary) transition-transform duration-200 group-open:rotate-180">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </span>
                  </summary>
                  <p className="mt-4 text-(--text-muted) leading-relaxed text-sm md:text-base border-t border-(--card-border)/60 pt-4">
                    {t(`faqA${idx}` as `faqA${typeof idx}`)}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            CTA SECTION
        ═══════════════════════════════════════════════════════════════════ */}
        <section className="max-w-6xl mx-auto px-6 py-24">
          <div className="relative overflow-hidden p-12 bg-(--card-bg) border border-(--card-border)
                          rounded-2xl text-center">
            {/* Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[150px]
                            bg-(--primary)/10 rounded-full blur-[80px] pointer-events-none" />

            <div className="relative">
              <span className="text-xs font-semibold uppercase tracking-widest text-(--primary) mb-4 block">
                {t("ctaLabel")}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                {t("ctaTitle")}
              </h2>
              <p className="text-(--text-muted) mb-8 max-w-xl mx-auto leading-relaxed">
                {t("ctaDescription")}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href={`/${locale}/product`}
                  id="cta-get-started"
                  className="group inline-flex items-center gap-2 px-8 py-4
                             bg-(--primary) text-(--background) font-semibold
                             rounded-xl hover:bg-(--primary-hover) transition-all
                             duration-200 shadow-lg hover:shadow-(--primary)/25
                             hover:-translate-y-0.5"
                >
                  {t("getStarted")}
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <Link
                  href={`/${locale}/contact`}
                  id="cta-contact-us"
                  className="inline-flex items-center gap-2 px-8 py-4
                             border border-(--card-border) text-(--foreground)
                             font-semibold rounded-xl hover:border-(--primary)
                             hover:text-(--primary) transition-all duration-200
                             hover:-translate-y-0.5"
                >
                  {t("contactUs")}
                </Link>
              </div>
            </div>
          </div>
        </section>

      </div>
    </>
  );
}
