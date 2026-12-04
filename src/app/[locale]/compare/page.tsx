import Link from "next/link";
import type { Metadata } from "next";
import { comparisons } from "@/config/comparisons";
import JsonLd from "@/components/JsonLd";
import {
  SITE_URL,
  TWITTER_HANDLE,
  LOCALIZED_HOME_LABEL,
  normalizeLocale,
  buildAlternates,
  buildOgImageUrl,
  buildBreadcrumbSchema,
  buildItemListSchema,
} from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = normalizeLocale((await params).locale);
  const title =
    locale === "ar"
      ? "مقارنات وبدائل أدوات المطورين"
      : "Developer Tool Comparisons & Open-Source Alternatives";
  const description =
    locale === "ar"
      ? "مقارنات شفافة بين أدوات DotSuite مفتوحة المصدر وأشهر البدائل مثل Postman و Buffer و TruffleHog و Hevy."
      : "Honest, feature-by-feature comparisons of DotSuite's open-source tools against Postman, Thunder Client, CloudConvert, TruffleHog, Buffer, and Hevy.";
  const ogImage = buildOgImageUrl({
    title,
    subtitle: description,
    category: "compare",
    brand: "dotsuite.dev",
    locale,
  });

  return {
    title,
    description,
    alternates: buildAlternates(locale, "/compare"),
    openGraph: {
      type: "website",
      title: `${title} | dotsuite`,
      description,
      url: `${SITE_URL}/${locale}/compare`,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | dotsuite`,
      description,
      creator: TWITTER_HANDLE,
      site: TWITTER_HANDLE,
      images: [ogImage],
    },
  };
}

export default async function ComparisonsIndexPage({ params }: Props) {
  const locale = normalizeLocale((await params).locale);
  const title =
    locale === "ar"
      ? "مقارنات وبدائل أدوات المطورين"
      : "Tool Comparisons & Open-Source Alternatives";

  const listSchema = buildItemListSchema({
    name: title,
    url: `${SITE_URL}/${locale}/compare`,
    items: comparisons.map((c) => ({
      name: c.title,
      url: `${SITE_URL}/en/compare/${c.slug}`,
      description: c.description,
    })),
  });

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: LOCALIZED_HOME_LABEL[locale], url: `${SITE_URL}/${locale}` },
    { name: title, url: `${SITE_URL}/${locale}/compare` },
  ]);

  return (
    <div className="min-h-screen py-14">
      <JsonLd data={[listSchema, breadcrumbSchema]} />
      <div className="max-w-5xl mx-auto px-6">
        <header className="mb-12 max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-(--primary) block mb-3">
            Comparisons
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">{title}</h1>
          <p className="text-lg text-(--text-muted) leading-relaxed">
            {locale === "ar"
              ? "مقارنات عملية وشفافة تساعدك تختار الأداة الأنسب لشغلك، مع توضيح متى تستخدم أدوات DotSuite ومتى تختار البدائل."
              : "Side-by-side comparisons explaining where DotSuite shines — and when an alternative might fit your team better."}
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-6">
          {comparisons.map((guide) => (
            <Link
              key={guide.slug}
              href={`/${locale}/compare/${guide.slug}`}
              className="group p-6 rounded-xl border border-(--card-border) bg-(--card-bg) hover:border-(--primary) hover:-translate-y-0.5 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="text-xs font-semibold text-(--primary) mb-2">
                  {guide.productName} vs {guide.competitorA} &amp; {guide.competitorB}
                </div>
                <h2 className="text-xl font-bold mb-2 group-hover:text-(--primary) transition-colors">
                  {guide.title}
                </h2>
                <p className="text-sm text-(--text-muted) leading-relaxed">{guide.description}</p>
              </div>
              <div className="mt-5 text-xs font-semibold text-(--primary)">
                Read full comparison →
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
