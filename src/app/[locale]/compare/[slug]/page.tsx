import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { comparisons, getComparison } from "@/config/comparisons";
import JsonLd from "@/components/JsonLd";
import {
  LOCALES,
  SITE_URL,
  TWITTER_HANDLE,
  LOCALIZED_HOME_LABEL,
  normalizeLocale,
  buildOgImageUrl,
  buildBreadcrumbSchema,
  buildBlogPostingSchema,
} from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export async function generateStaticParams() {
  return comparisons.flatMap((c) =>
    LOCALES.map((locale) => ({ locale, slug: c.slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getComparison(slug);
  if (!guide) return {};

  // Comparisons are written in English: point canonical to /en/compare/[slug]
  const canonical = `${SITE_URL}/en/compare/${guide.slug}`;
  const metaDescription = guide.metaDescription ?? guide.description;
  const ogImage = buildOgImageUrl({
    title: guide.title,
    subtitle: guide.description,
    category: "compare",
    brand: "dotsuite.dev",
    locale: "en",
  });

  return {
    title: guide.metaTitle,
    description: metaDescription,
    keywords: guide.keywords,
    alternates: { canonical },
    openGraph: {
      type: "article",
      title: `${guide.metaTitle} | dotsuite`,
      description: metaDescription,
      url: canonical,
      publishedTime: guide.publishedAt,
      modifiedTime: guide.updatedAt,
      images: [{ url: ogImage, width: 1200, height: 630, alt: guide.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${guide.metaTitle} | dotsuite`,
      description: metaDescription,
      creator: TWITTER_HANDLE,
      site: TWITTER_HANDLE,
      images: [ogImage],
    },
  };
}

export default async function ComparisonDetailPage({ params }: Props) {
  const { locale: rawLocale, slug } = await params;
  const locale = normalizeLocale(rawLocale);
  const guide = getComparison(slug);
  if (!guide) notFound();

  const canonical = `${SITE_URL}/en/compare/${guide.slug}`;
  const ogImage = buildOgImageUrl({
    title: guide.title,
    subtitle: guide.description,
    category: "compare",
    brand: "dotsuite.dev",
    locale: "en",
  });

  const schemas: Array<Record<string, unknown>> = [
    buildBlogPostingSchema({
      headline: guide.title,
      description: guide.description,
      url: canonical,
      image: ogImage,
      datePublished: guide.publishedAt,
      dateModified: guide.updatedAt,
      keywords: guide.keywords,
      locale: "en",
    }),
    buildBreadcrumbSchema([
      { name: LOCALIZED_HOME_LABEL[locale], url: `${SITE_URL}/${locale}` },
      { name: "Comparisons", url: `${SITE_URL}/${locale}/compare` },
      { name: guide.title, url: canonical },
    ]),
  ];

  if (guide.faqs.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: guide.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    });
  }

  const productHref = `/${locale}/product/${guide.productSlug}`;

  return (
    <article className="min-h-screen py-14">
      <JsonLd data={schemas} />
      <div className="max-w-4xl mx-auto px-6">
        <nav aria-label="Breadcrumb" className="text-sm text-(--text-muted) mb-6 flex items-center gap-2 flex-wrap">
          <Link href={`/${locale}`} className="hover:text-(--primary)">
            {LOCALIZED_HOME_LABEL[locale]}
          </Link>
          <span aria-hidden="true">/</span>
          <Link href={`/${locale}/compare`} className="hover:text-(--primary)">
            Comparisons
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-(--foreground)">{guide.productName}</span>
        </nav>

        <header className="mb-10">
          <span className="text-xs font-semibold uppercase tracking-widest text-(--primary) block mb-3">
            Updated {guide.updatedAt}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-5">
            {guide.title}
          </h1>
          <p className="text-lg text-(--text-muted) leading-relaxed">{guide.summary}</p>
        </header>

        {/* Feature Comparison Table */}
        <section className="mb-12" aria-labelledby="comparison-table-heading">
          <h2 id="comparison-table-heading" className="text-2xl font-bold mb-4">
            Feature-by-Feature Comparison
          </h2>
          <div className="overflow-x-auto rounded-xl border border-(--card-border) bg-(--card-bg)">
            <table className="w-full text-sm text-left border-collapse">
              <thead className="border-b border-(--card-border) bg-(--background)/50">
                <tr>
                  <th className="px-4 py-3.5 font-semibold">Feature</th>
                  <th className="px-4 py-3.5 font-semibold text-(--primary)">
                    {guide.productName}
                  </th>
                  <th className="px-4 py-3.5 font-semibold">{guide.competitorA}</th>
                  <th className="px-4 py-3.5 font-semibold">{guide.competitorB}</th>
                </tr>
              </thead>
              <tbody>
                {guide.rows.map((row) => (
                  <tr key={row.feature} className="border-t border-(--card-border)">
                    <th scope="row" className="px-4 py-3.5 font-medium text-(--foreground)">
                      {row.feature}
                    </th>
                    <td className="px-4 py-3.5 font-medium text-(--primary)">{row.dotsuite}</td>
                    <td className="px-4 py-3.5 text-(--text-muted)">{row.competitorA}</td>
                    <td className="px-4 py-3.5 text-(--text-muted)">{row.competitorB}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Honest Trade-offs */}
        <section className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="p-6 rounded-xl border border-(--primary)/30 bg-(--card-bg)">
            <h2 className="text-lg font-bold mb-3 text-(--primary)">
              When to choose {guide.productName}
            </h2>
            <ul className="space-y-2.5 text-sm text-(--text-muted) list-disc ps-5">
              {guide.whenToChooseDotSuite.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="p-6 rounded-xl border border-(--card-border) bg-(--card-bg)">
            <h2 className="text-lg font-bold mb-3">When an alternative fits better</h2>
            <ul className="space-y-2.5 text-sm text-(--text-muted) list-disc ps-5">
              {guide.whenToChooseAlternatives.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQs */}
        {guide.faqs.length > 0 && (
          <section className="mb-12" aria-labelledby="compare-faq">
            <h2 id="compare-faq" className="text-2xl font-bold mb-4">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {guide.faqs.map((faq) => (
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

        {/* CTA */}
        <div className="p-8 rounded-2xl border border-(--card-border) bg-(--card-bg) flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold mb-1">Try {guide.productName}</h2>
            <p className="text-sm text-(--text-muted)">
              Open-source, privacy-first, and ready to install in seconds.
            </p>
          </div>
          <Link
            href={productHref}
            className="px-6 py-3 rounded-xl bg-(--primary) text-(--background) font-semibold hover:bg-(--primary-hover) transition-colors shrink-0"
          >
            Explore {guide.productName} →
          </Link>
        </div>
      </div>
    </article>
  );
}
