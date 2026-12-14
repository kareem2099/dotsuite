import { type Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { products as staticProducts } from "@/config/products";
import { mobileApps, mobileProductPath } from "@/config/mobile-apps";
import { mobileAppCopy } from "@/config/mobile-app-copy";
import { toolCategories } from "@/config/tool-categories";
import { freeTools } from "@/config/free-tools";
import { blogPosts } from "@/config/blog-posts";
import { DOTSHARE_RELEASE } from "@/components/dotshare/landing/dotshare-landing-copy";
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
    fr: "dotsuite — Extensions VS Code, Outils Linux & Apps Android",
    de: "dotsuite — VS Code-Erweiterungen, Linux-Tools & Android-Apps",
    ru: "dotsuite — Расширения VS Code, утилиты Linux и приложения Android",
  };

  const descriptions: Record<string, string> = {
    en: `dotsuite builds the developer tools you wish existed. ${TOTAL_PRODUCTS_COUNT} VS Code extensions, Linux & Python utilities, and offline Android apps, downloaded 13,000+ times.`,
    ar: `dotsuite تبني أدوات المطورين التي طالما تمنيتها. ${TOTAL_PRODUCTS_COUNT} أداة وتطبيق تشمل إضافات VS Code وأدوات لينكس و Python وتطبيقات أندرويد — حُمّلت أكثر من 13,000 مرة.`,
    fr: `dotsuite crée les outils dont les développeurs rêvaient. ${TOTAL_PRODUCTS_COUNT} extensions VS Code, utilitaires Linux/Python et apps Android — téléchargées plus de 13 000 fois.`,
    de: `dotsuite baut die Entwickler-Tools, die Sie sich gewünscht haben. ${TOTAL_PRODUCTS_COUNT} VS Code-Erweiterungen, Linux-/Python-Tools und Android-Apps — über 13.000 Downloads.`,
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

// The hero badge announces the latest flagship release (the download count lives in the stats bar)
const RELEASE_BADGE_COPY: Record<string, { label: string; text: string }> = {
  en: { label: "New", text: "publish from your AI agent" },
  ar: { label: "جديد", text: "انشر مباشرة من الـ AI agent" },
  fr: { label: "Nouveau", text: "publiez depuis votre agent IA" },
  de: { label: "Neu", text: "direkt aus deinem KI-Agenten posten" },
  ru: { label: "Новое", text: "публикуйте прямо из ИИ-агента" },
};

const HOME_SECTIONS_COPY: Record<string, {
  toolsLabel: string; toolsTitle: string; toolsSubtitle: string; allTools: string;
  guidesLabel: string; guidesTitle: string; guidesSubtitle: string; allGuides: string;
}> = {
  en: {
    toolsLabel: "Free tools", toolsTitle: "Free developer tools in your browser", toolsSubtitle: "No sign-up and no uploads: everything runs locally on your device.", allTools: "All free tools",
    guidesLabel: "Guides", guidesTitle: "Latest engineering guides", guidesSubtitle: "Hands-on articles on VS Code, MCP and AI agents, Linux and security.", allGuides: "All guides",
  },
  ar: {
    toolsLabel: "أدوات مجانية", toolsTitle: "أدوات مجانية للمطورين في المتصفح", toolsSubtitle: "بدون تسجيل وبدون رفع ملفات: كل شيء يعمل محلياً على جهازك.", allTools: "كل الأدوات المجانية",
    guidesLabel: "أدلة", guidesTitle: "أحدث الأدلة الهندسية", guidesSubtitle: "مقالات عملية عن VS Code وMCP والـ AI agents ولينكس والأمان (بالإنجليزية).", allGuides: "كل الأدلة",
  },
  fr: {
    toolsLabel: "Outils gratuits", toolsTitle: "Outils gratuits pour développeurs, dans le navigateur", toolsSubtitle: "Sans inscription ni envoi de fichiers : tout s'exécute sur votre appareil.", allTools: "Tous les outils gratuits",
    guidesLabel: "Guides", guidesTitle: "Derniers guides techniques", guidesSubtitle: "Articles pratiques sur VS Code, MCP et les agents IA, Linux et la sécurité (en anglais).", allGuides: "Tous les guides",
  },
  de: {
    toolsLabel: "Kostenlose Tools", toolsTitle: "Kostenlose Entwickler-Tools im Browser", toolsSubtitle: "Ohne Anmeldung und ohne Uploads: alles läuft lokal auf Ihrem Gerät.", allTools: "Alle kostenlosen Tools",
    guidesLabel: "Guides", guidesTitle: "Neueste Engineering-Guides", guidesSubtitle: "Praxisartikel zu VS Code, MCP und KI-Agenten, Linux und Sicherheit (auf Englisch).", allGuides: "Alle Guides",
  },
  ru: {
    toolsLabel: "Бесплатные инструменты", toolsTitle: "Бесплатные инструменты разработчика в браузере", toolsSubtitle: "Без регистрации и загрузки файлов: всё работает локально на вашем устройстве.", allTools: "Все бесплатные инструменты",
    guidesLabel: "Гайды", guidesTitle: "Свежие инженерные гайды", guidesSubtitle: "Практические статьи о VS Code, MCP и ИИ-агентах, Linux и безопасности (на английском).", allGuides: "Все гайды",
  },
};

const HOME_FREE_TOOL_SLUGS = ["social-post-checker", "env-validator", "curl-converter", "linux-converter"] as const;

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
  const releaseBadge = RELEASE_BADGE_COPY[locale] ?? RELEASE_BADGE_COPY.en;
  const sections = HOME_SECTIONS_COPY[locale] ?? HOME_SECTIONS_COPY.en;
  const homeFreeTools = HOME_FREE_TOOL_SLUGS.flatMap((slug) => freeTools.filter((tool) => tool.slug === slug));
  const latestGuides = [...blogPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, 3);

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
            {/* Release badge */}
            <Link
              href={`/${locale}/product/dotshare`}
              id="hero-release-badge"
              className="inline-flex items-center gap-2 px-4 py-2 mb-8 text-sm font-medium
                         bg-(--card-bg) border border-(--card-border) rounded-full
                         text-(--text-muted) shadow-sm hover:border-(--primary) transition-colors"
            >
              <span className="w-2 h-2 shrink-0 rounded-full bg-(--primary) animate-pulse" />
              <strong className="text-(--foreground) whitespace-nowrap">{releaseBadge.label}:</strong>
              <span dir="ltr" className="whitespace-nowrap">DotShare {DOTSHARE_RELEASE.version}</span>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span className="hidden sm:inline">{releaseBadge.text}</span>
              <span aria-hidden="true">{locale === "ar" ? "←" : "→"}</span>
            </Link>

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
            FREE TOOLS + LATEST GUIDES (crawlable links to tools and articles)
        ═══════════════════════════════════════════════════════════════════ */}
        <section className="max-w-6xl mx-auto px-6 pb-24" aria-labelledby="free-tools-heading">
          <div className="text-center mb-10">
            <span className="text-xs font-semibold uppercase tracking-widest text-(--primary) mb-3 block">
              {sections.toolsLabel}
            </span>
            <h2 id="free-tools-heading" className="text-3xl md:text-4xl font-bold mb-4">{sections.toolsTitle}</h2>
            <p className="text-(--text-muted) max-w-xl mx-auto">{sections.toolsSubtitle}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {homeFreeTools.map((tool) => (
              <Link
                key={tool.slug}
                href={`/${locale}/free-tools/${tool.slug}`}
                className="p-5 rounded-xl border border-(--card-border) bg-(--card-bg) hover:border-(--primary) transition-colors"
              >
                <div className="text-2xl mb-3" aria-hidden="true">{tool.icon}</div>
                <h3 className="font-semibold text-sm text-(--foreground) mb-1">{tool.shortName[locale] ?? tool.shortName.en}</h3>
                <p className="text-xs text-(--text-muted) leading-relaxed line-clamp-3">{tool.description[locale] ?? tool.description.en}</p>
              </Link>
            ))}
          </div>
          <div className="text-center mt-6">
            <Link href={`/${locale}/free-tools`} className="text-sm font-medium text-(--primary) hover:underline">
              {sections.allTools} →
            </Link>
          </div>

          <div className="text-center mt-20 mb-10">
            <span className="text-xs font-semibold uppercase tracking-widest text-(--primary) mb-3 block">
              {sections.guidesLabel}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{sections.guidesTitle}</h2>
            <p className="text-(--text-muted) max-w-xl mx-auto">{sections.guidesSubtitle}</p>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {latestGuides.map((post) => (
              <Link
                key={post.slug}
                href={`/en/blog/${post.slug}`}
                lang="en"
                dir="ltr"
                className="p-5 rounded-xl border border-(--card-border) bg-(--card-bg) hover:border-(--primary) transition-colors text-left"
              >
                <span className="text-[11px] font-semibold uppercase tracking-wide text-(--primary)">{post.category}</span>
                <h3 className="font-semibold text-base text-(--foreground) mt-2 mb-2 leading-snug">{post.title}</h3>
                <p className="text-xs text-(--text-muted) leading-relaxed line-clamp-3">{post.description}</p>
                <span className="block mt-3 text-[11px] text-(--text-muted)">
                  {post.readingTimeMinutes} min read
                </span>
              </Link>
            ))}
          </div>
          <div className="text-center mt-6">
            <Link href={`/${locale}/blog`} className="text-sm font-medium text-(--primary) hover:underline">
              {sections.allGuides} →
            </Link>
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
