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

const COMPARE_INDEX_COPY: Record<string, Record<"metaTitle" | "heading" | "description" | "subtitle", string>> = {
  en: {
    metaTitle: "Developer Tool Comparisons & Alternatives",
    heading: "Tool Comparisons & Open-Source Alternatives",
    description: "Honest, feature-by-feature comparisons of dotsuite's open-source tools against Postman, Thunder Client, CloudConvert, TruffleHog, Buffer, and Hevy.",
    subtitle: "Side-by-side comparisons explaining where dotsuite shines — and when an alternative might fit your team better.",
  },
  ar: {
    metaTitle: "مقارنات وبدائل أدوات المطورين",
    heading: "مقارنات وبدائل أدوات المطورين",
    description: "مقارنات شفافة بين أدوات dotsuite مفتوحة المصدر وأشهر البدائل مثل Postman و Buffer و TruffleHog و Hevy.",
    subtitle: "مقارنات عملية وشفافة تساعدك تختار الأداة الأنسب لشغلك، مع توضيح متى تستخدم أدوات dotsuite ومتى تختار البدائل.",
  },
  fr: {
    metaTitle: "Comparatifs d'outils et alternatives open source",
    heading: "Comparatifs d'outils et alternatives open source",
    description: "Comparatifs honnêtes, fonction par fonction, des outils open source de dotsuite face à Postman, Thunder Client, CloudConvert, TruffleHog, Buffer et Hevy.",
    subtitle: "Des comparatifs côte à côte : où dotsuite excelle, et quand une alternative conviendra mieux à votre équipe (articles en anglais).",
  },
  de: {
    metaTitle: "Tool-Vergleiche & Open-Source-Alternativen",
    heading: "Tool-Vergleiche & Open-Source-Alternativen",
    description: "Ehrliche Vergleiche, Funktion für Funktion, der Open-Source-Tools von dotsuite mit Postman, Thunder Client, CloudConvert, TruffleHog, Buffer und Hevy.",
    subtitle: "Direkte Vergleiche: wo dotsuite glänzt und wann eine Alternative besser zu Ihrem Team passt (Artikel auf Englisch).",
  },
  ru: {
    metaTitle: "Сравнения инструментов и open-source альтернативы",
    heading: "Сравнения инструментов и open-source альтернативы",
    description: "Честные сравнения open-source инструментов dotsuite с Postman, Thunder Client, CloudConvert, TruffleHog, Buffer и Hevy по каждой функции.",
    subtitle: "Сравнения бок о бок: где dotsuite сильнее, а когда вашей команде лучше подойдёт альтернатива (статьи на английском).",
  },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = normalizeLocale((await params).locale);
  const copy = COMPARE_INDEX_COPY[locale] ?? COMPARE_INDEX_COPY.en;
  const title = copy.metaTitle;
  const description = copy.description;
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
  const copy = COMPARE_INDEX_COPY[locale] ?? COMPARE_INDEX_COPY.en;
  const title = copy.heading;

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
            {copy.subtitle}
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-6">
          {comparisons.map((guide) => (
            <Link
              key={guide.slug}
              href={`/en/compare/${guide.slug}`}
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
