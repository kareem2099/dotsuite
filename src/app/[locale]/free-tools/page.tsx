import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { freeTools } from "@/config/free-tools";
import { linuxConversions } from "@/config/linux-conversions";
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
  fitMetaDescription,
} from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

const HUB_COPY = {
  en: {
    badge: "100% Client-Side · Zero Uploads · Free Forever",
    title: "Free Online Developer & Privacy Tools",
    metaTitle: "Free Online Developer & Privacy Tools",
    description:
      "Fast, privacy-first browser utilities built by dotsuite: .env validator & masker, cURL to Fetch/Python converter, 7-platform social post checker, offline image EXIF stripper & blur, cryptographic password generator, VS Code keybindings builder, cron builder, and 24 Linux file conversion guides.",
    openTool: "Open Tool",
    linuxHeading: "Popular Linux Offline Conversion Guides (DotMorph)",
    linuxAll: "View all 24 conversions →",
  },
  ar: {
    badge: "تعمل 100% في متصفحك · صفر رفع للبيانات · مجانية بالكامل",
    title: "أدوات المطورين والخصوصية المجانية أونلاين",
    metaTitle: "أدوات مجانية أونلاين للمطورين",
    description:
      "أدوات سريعة تشتغل 100% محلياً في متصفحك من dotsuite: فاحص وإخفاء ملفات .env، محوّل cURL إلى كود، فاحص بوستات 7 منصات، مسح EXIF وتشويش الصور، مولّد مفاتيح تشفير، باني اختصارات VS Code، باني Cron، و24 دليل تحويل ملفات للينكس.",
    openTool: "افتح الأداة",
    linuxHeading: "أشهر أدلة تحويل الملفات على لينكس أوفلاين (DotMorph)",
    linuxAll: "عرض كل الـ 24 تحويل ←",
  },
  fr: {
    badge: "100% local dans le navigateur · Zéro envoi · Gratuit",
    title: "Outils gratuits pour développeurs et vie privée",
    metaTitle: "Outils gratuits en ligne pour développeurs",
    description:
      "Utilitaires rapides côté client par dotsuite : validateur .env, convertisseur cURL, vérificateur 7 plateformes, nettoyeur EXIF hors ligne, générateur cryptographique, keybindings VS Code, Cron et 24 guides Linux.",
    openTool: "Ouvrir l'outil",
    linuxHeading: "Guides populaires de conversion hors ligne sur Linux (DotMorph)",
    linuxAll: "Voir les 24 conversions →",
  },
  de: {
    badge: "100% lokal im Browser · Keine Uploads · Kostenlos",
    title: "Kostenlose Online-Entwickler- & Datenschutz-Tools",
    metaTitle: "Kostenlose Online-Tools für Entwickler",
    description:
      "Schnelle Browser-Tools von dotsuite: .env-Validator, cURL-Konverter, 7-Plattform-Post-Checker, Offline-EXIF-Entferner, Passwort-Generator, VS Code Keybindings, Cron-Builder und 24 Linux-Konvertierungsguides.",
    openTool: "Tool öffnen",
    linuxHeading: "Beliebte Offline-Dateikonvertierungen für Linux (DotMorph)",
    linuxAll: "Alle 24 Konvertierungen →",
  },
  ru: {
    badge: "100% в браузере · Без загрузки на сервер · Бесплатно",
    title: "Бесплатные онлайн-инструменты для разработчиков и приватности",
    metaTitle: "Бесплатные онлайн-инструменты для разработчиков",
    description:
      "Быстрые локальные утилиты от dotsuite: валидатор .env, конвертер cURL, проверка постов для 7 платформ, удаление EXIF, генератор ключей, конструктор keybindings VS Code, Cron и 24 гайда Linux.",
    openTool: "Открыть",
    linuxHeading: "Популярные гайды по офлайн-конвертации файлов в Linux (DotMorph)",
    linuxAll: "Все 24 конвертации →",
  },
} as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = normalizeLocale((await params).locale);
  const copy = HUB_COPY[locale] ?? HUB_COPY.en;
  const description = fitMetaDescription(copy.description);
  const ogImage = buildOgImageUrl({
    title: copy.title,
    subtitle: copy.description,
    category: "default",
    brand: "dotsuite.dev",
    locale,
  });

  return {
    title: copy.metaTitle,
    description,
    keywords: [
      "free developer tools online",
      "env file validator",
      "curl to fetch converter",
      "offline exif stripper",
      "cron expression builder",
      "vscode keybindings generator",
      "linux file converter",
      "dotsuite free tools",
    ],
    alternates: buildAlternates(locale, "/free-tools"),
    openGraph: {
      type: "website",
      title: `${copy.metaTitle} | dotsuite`,
      description,
      url: `${SITE_URL}/${locale}/free-tools`,
      siteName: "dotsuite",
      images: [{ url: ogImage, width: 1200, height: 630, alt: copy.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${copy.metaTitle} | dotsuite`,
      description,
      creator: TWITTER_HANDLE,
      site: TWITTER_HANDLE,
      images: [ogImage],
    },
  };
}

export default async function FreeToolsHubPage({ params }: Props) {
  const locale = normalizeLocale((await params).locale);
  const copy = HUB_COPY[locale] ?? HUB_COPY.en;

  const itemList = buildItemListSchema({
    name: copy.title,
    url: `${SITE_URL}/${locale}/free-tools`,
    items: freeTools.map((t) => ({
      name: t.shortName[locale] ?? t.shortName.en,
      url: `${SITE_URL}/${locale}/free-tools/${t.slug}`,
      description: t.description[locale] ?? t.description.en,
    })),
  });

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: copy.title,
    description: copy.description,
    url: `${SITE_URL}/${locale}/free-tools`,
    inLanguage: locale,
    mainEntity: itemList,
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: LOCALIZED_HOME_LABEL[locale], url: `${SITE_URL}/${locale}` },
    { name: copy.title, url: `${SITE_URL}/${locale}/free-tools` },
  ]);

  return (
    <div className="min-h-screen py-14">
      <JsonLd data={[collectionSchema, breadcrumbSchema]} />
      <div className="max-w-6xl mx-auto px-6">
        <header className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-5 text-xs font-semibold rounded-full bg-(--primary)/10 text-(--primary) border border-(--primary)/25">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <span>{copy.badge}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
            {copy.title}
          </h1>
          <p className="text-lg text-(--text-muted) leading-relaxed">{copy.description}</p>
        </header>

        {/* All 8 Free Tools */}
        <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {freeTools.map((tool) => (
            <Link
              key={tool.slug}
              href={`/${locale}/free-tools/${tool.slug}`}
              className="group p-6 rounded-2xl border border-(--card-border) bg-(--card-bg) hover:border-(--primary) hover:-translate-y-1 hover:shadow-lg transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl" aria-hidden="true">
                    {tool.icon}
                  </span>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-(--primary)/10 text-(--primary) border border-(--primary)/20">
                    {tool.productName}
                  </span>
                </div>
                <h2 className="text-xl font-bold mb-2 group-hover:text-(--primary) transition-colors">
                  {tool.shortName[locale] ?? tool.shortName.en}
                </h2>
                <p className="text-sm text-(--text-muted) leading-relaxed">
                  {tool.description[locale] ?? tool.description.en}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-(--card-border)/60 flex items-center justify-between text-xs font-semibold text-(--primary)">
                <span>{copy.openTool}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 rtl:rotate-180 transition-transform" />
              </div>
            </Link>
          ))}
        </section>

        {/* Popular Linux Converter Shortcuts (DotMorph Programmatic Hub) */}
        <section className="p-6 sm:p-8 rounded-2xl border border-(--card-border) bg-(--card-bg)">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <h2 className="text-2xl font-bold">{copy.linuxHeading}</h2>
            <Link
              href={`/${locale}/free-tools/linux-converter`}
              className="text-sm font-semibold text-(--primary) hover:underline shrink-0"
            >
              {copy.linuxAll}
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {linuxConversions.slice(0, 12).map((conv) => (
              <Link
                key={conv.slug}
                href={`/en/free-tools/linux-converter/${conv.slug}`}
                className="p-3.5 rounded-xl border border-(--card-border) bg-(--background) hover:border-(--primary) transition-colors"
              >
                <div className="text-sm font-bold text-(--foreground) mb-0.5">
                  {conv.from} → {conv.to}
                </div>
                <div className="text-xs text-(--text-muted) truncate">{conv.cliTool}</div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
