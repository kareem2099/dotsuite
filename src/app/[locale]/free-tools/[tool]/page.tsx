import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { interactiveFreeTools, getFreeTool, type InteractiveToolSlug } from "@/config/free-tools";
import FreeToolShell from "@/components/free-tools/FreeToolShell";
import EnvValidatorTool from "@/components/free-tools/EnvValidatorTool";
import CurlConverterTool from "@/components/free-tools/CurlConverterTool";
import SocialPostCheckerTool from "@/components/free-tools/SocialPostCheckerTool";
import ImagePrivacyTool from "@/components/free-tools/ImagePrivacyTool";
import PasswordGeneratorTool from "@/components/free-tools/PasswordGeneratorTool";
import VscodeShortcutsTool from "@/components/free-tools/VscodeShortcutsTool";
import CronBuilderTool from "@/components/free-tools/CronBuilderTool";
import {
  LOCALES,
  SITE_URL,
  TWITTER_HANDLE,
  normalizeLocale,
  buildAlternates,
  buildOgImageUrl,
} from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string; tool: string }>;
};

export async function generateStaticParams() {
  return interactiveFreeTools.flatMap((t) =>
    LOCALES.map((locale) => ({ locale, tool: t.slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale, tool: slug } = await params;
  const locale = normalizeLocale(rawLocale);
  const config = getFreeTool(slug);
  if (!config || config.slug === "linux-converter") return {};

  const title = config.metaTitle[locale] ?? config.metaTitle.en;
  const description = config.metaDescription?.[locale] ?? config.description[locale] ?? config.description.en;
  const ogImage = buildOgImageUrl({
    title: config.shortName[locale] ?? config.shortName.en,
    subtitle: description,
    category: config.ogCategory,
    brand: "dotsuite.dev",
    locale,
  });

  return {
    title,
    description,
    keywords: config.keywords,
    alternates: buildAlternates(locale, `/free-tools/${config.slug}`),
    openGraph: {
      type: "website",
      title: `${title} | dotsuite`,
      description,
      url: `${SITE_URL}/${locale}/free-tools/${config.slug}`,
      siteName: "dotsuite",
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

function renderInteractiveTool(slug: InteractiveToolSlug, locale: string) {
  switch (slug) {
    case "env-validator":
      return <EnvValidatorTool locale={locale} />;
    case "curl-converter":
      return <CurlConverterTool locale={locale} />;
    case "social-post-checker":
      return <SocialPostCheckerTool locale={locale} />;
    case "image-privacy":
      return <ImagePrivacyTool locale={locale} />;
    case "password-generator":
      return <PasswordGeneratorTool locale={locale} />;
    case "vscode-shortcuts":
      return <VscodeShortcutsTool locale={locale} />;
    case "cron-builder":
      return <CronBuilderTool locale={locale} />;
  }
}

export default async function InteractiveFreeToolPage({ params }: Props) {
  const { locale: rawLocale, tool: slug } = await params;
  const locale = normalizeLocale(rawLocale);
  const config = getFreeTool(slug);
  if (!config || config.slug === "linux-converter") notFound();

  return (
    <FreeToolShell tool={config} locale={locale}>
      {renderInteractiveTool(config.slug, locale)}
    </FreeToolShell>
  );
}
