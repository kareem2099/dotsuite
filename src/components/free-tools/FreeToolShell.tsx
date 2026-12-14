import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { freeTools, type FreeToolConfig } from "@/config/free-tools";
import JsonLd from "@/components/JsonLd";
import {
  SITE_URL,
  LOCALIZED_HOME_LABEL,
  type SiteLocale,
  buildBreadcrumbSchema,
  buildOgImageUrl,
} from "@/lib/seo";

const FREE_TOOLS_HUB_LABEL: Record<SiteLocale, string> = {
  en: "Free Tools",
  ar: "الأدوات المجانية",
  fr: "Outils gratuits",
  de: "Kostenlose Tools",
  ru: "Бесплатные инструменты",
};

interface FreeToolShellProps {
  tool: FreeToolConfig;
  locale: SiteLocale;
  children: ReactNode;
}

export default function FreeToolShell({ tool, locale, children }: FreeToolShellProps) {
  const isAr = locale === "ar";
  const pageUrl = `${SITE_URL}/${locale}/free-tools/${tool.slug}`;
  const title = tool.title[locale] ?? tool.title.en;
  const description = tool.description[locale] ?? tool.description.en;
  const ogImage = buildOgImageUrl({
    title: tool.shortName[locale] ?? tool.shortName.en,
    subtitle: description,
    category: tool.ogCategory,
    brand: "dotsuite.dev",
    locale,
  });

  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${pageUrl}#webapp`,
    name: title,
    description,
    url: pageUrl,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Any (Web Browser)",
    browserRequirements: "Requires JavaScript",
    isAccessibleForFree: true,
    image: ogImage,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: locale,
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: LOCALIZED_HOME_LABEL[locale], url: `${SITE_URL}/${locale}` },
    { name: FREE_TOOLS_HUB_LABEL[locale], url: `${SITE_URL}/${locale}/free-tools` },
    { name: tool.shortName[locale] ?? tool.shortName.en, url: pageUrl },
  ]);

  const schemas: Array<Record<string, unknown>> = [webAppSchema, breadcrumbSchema];

  if (tool.faqs.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: tool.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    });
  }

  const productHref = `/${locale}/product/${tool.productSlug}`;
  const otherTools = freeTools.filter((t) => t.slug !== tool.slug);

  return (
    <div className="min-h-screen py-12">
      <JsonLd data={schemas} />
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="text-sm text-(--text-muted) mb-6 flex items-center gap-2 flex-wrap"
        >
          <Link href={`/${locale}`} className="hover:text-(--primary) transition-colors">
            {LOCALIZED_HOME_LABEL[locale]}
          </Link>
          <span aria-hidden="true">/</span>
          <Link href={`/${locale}/free-tools`} className="hover:text-(--primary) transition-colors">
            {FREE_TOOLS_HUB_LABEL[locale]}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-(--foreground) font-medium">
            {tool.shortName[locale] ?? tool.shortName.en}
          </span>
        </nav>

        {/* Header */}
        <header className="mb-8 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-4 text-xs font-semibold rounded-full bg-(--primary)/10 text-(--primary) border border-(--primary)/25">
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {isAr
                ? "يعمل 100% محلياً في متصفحك · صفر رفع للبيانات"
                : "100% Client-Side in Your Browser · Zero Data Uploads"}
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4 flex items-center gap-3 flex-wrap">
            <span aria-hidden="true">{tool.icon}</span>
            <span>{title}</span>
          </h1>
          <p className="text-base sm:text-lg text-(--text-muted) leading-relaxed">
            {description}
          </p>
        </header>

        {/* Interactive Tool Workspace */}
        <section className="mb-12" aria-label={tool.shortName.en}>
          {children}
        </section>

        {/* Direct Product Funnel CTA */}
        <aside className="mb-14 p-6 sm:p-8 rounded-2xl border border-(--primary)/35 bg-gradient-to-br from-(--primary)/10 via-(--card-bg) to-(--card-bg) flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-(--primary) mb-2">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {tool.productName} · {tool.productCategoryLabel}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold mb-2">
              {tool.ctaHeadline[locale] ?? tool.ctaHeadline.en}
            </h2>
            <p className="text-sm sm:text-base text-(--text-muted) leading-relaxed">
              {tool.ctaBody[locale] ?? tool.ctaBody.en}
            </p>
          </div>
          <Link
            href={productHref}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-(--primary) text-(--background) font-semibold hover:bg-(--primary-hover) transition-all shadow-lg hover:shadow-(--primary)/25 shrink-0"
          >
            <span>
              {isAr ? `استكشف ${tool.productName}` : `Explore ${tool.productName}`}
            </span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </aside>

        {/* FAQ Section */}
        {tool.faqs.length > 0 && (
          <section className="mb-14 max-w-4xl" aria-labelledby="tool-faq-heading">
            <h2 id="tool-faq-heading" className="text-2xl font-bold mb-5">
              {isAr ? "أسئلة شائعة" : "Frequently Asked Questions"}
            </h2>
            <div className="space-y-3">
              {tool.faqs.map((faq) => (
                <details
                  key={faq.q}
                  open
                  className="rounded-xl border border-(--card-border) bg-(--card-bg) p-5"
                >
                  <summary className="font-semibold cursor-pointer text-(--foreground)">
                    {faq.q}
                  </summary>
                  <p className="mt-2.5 text-sm text-(--text-muted) leading-relaxed">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* Cross-links to all other Free Tools */}
        <section className="pt-10 border-t border-(--card-border)" aria-labelledby="more-tools-heading">
          <div className="flex items-center justify-between mb-5">
            <h2 id="more-tools-heading" className="text-xl font-bold">
              {isAr ? "أدوات مجانية أخرى من dotsuite" : "More Free Developer & Privacy Tools"}
            </h2>
            <Link
              href={`/${locale}/free-tools`}
              className="text-sm text-(--primary) hover:underline font-medium"
            >
              {isAr ? "عرض الكل ←" : "View all →"}
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {otherTools.map((other) => (
              <Link
                key={other.slug}
                href={`/${locale}/free-tools/${other.slug}`}
                className="group p-4 rounded-xl border border-(--card-border) bg-(--card-bg) hover:border-(--primary) transition-all"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xl" aria-hidden="true">{other.icon}</span>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-(--primary)/10 text-(--primary)">
                    {other.productName}
                  </span>
                </div>
                <h3 className="font-semibold text-sm group-hover:text-(--primary) transition-colors mb-1">
                  {other.shortName[locale] ?? other.shortName.en}
                </h3>
                <p className="text-xs text-(--text-muted) line-clamp-2">
                  {other.description[locale] ?? other.description.en}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
