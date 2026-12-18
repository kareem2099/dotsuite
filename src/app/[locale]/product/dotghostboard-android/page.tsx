import type { Metadata } from "next";
import DotGhostBoardAndroidLanding from "@/components/mobile/DotGhostBoardAndroidLanding";
import { mobileProductMetadata } from "@/components/mobile/MobileProduct";
import { ghostAndroidCopy } from "@/components/dotghostboard/dotghostboard-landing-copy";
import { getPrivacyLanguage } from "@/components/privacy/privacy-language";
import JsonLd from "@/components/JsonLd";
import {
  SITE_URL,
  LOCALIZED_HOME_LABEL,
  LOCALIZED_PRODUCTS_LABEL,
  normalizeLocale,
  buildMobileApplicationSchema,
  buildBreadcrumbSchema,
  fitMetaDescription,
} from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).locale;
  const base = mobileProductMetadata("dotghostboard", locale);
  const copy = ghostAndroidCopy[getPrivacyLanguage(locale)];
  const description = fitMetaDescription(copy.metaDescription);
  const socialTitle = `${copy.metaTitle} | dotsuite`;

  return {
    ...base,
    title: copy.metaTitle,
    description,
    keywords: [
      "DotGhostBoard Android",
      "encrypted clipboard Android",
      "clipboard manager Android",
      "password vault Android",
      "privacy keyboard Android",
      "offline password manager",
      "SQLCipher",
      "dotsuite",
    ],
    openGraph: { ...base.openGraph, title: socialTitle, description },
    twitter: { ...base.twitter, title: socialTitle, description },
  };
}

export default async function Page({ params }: Props) {
  const locale = normalizeLocale((await params).locale);
  const copy = ghostAndroidCopy[getPrivacyLanguage(locale)];

  const appSchema = buildMobileApplicationSchema("dotghostboard", locale);
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: LOCALIZED_HOME_LABEL[locale], url: `${SITE_URL}/${locale}` },
    { name: LOCALIZED_PRODUCTS_LABEL[locale], url: `${SITE_URL}/${locale}/product` },
    { name: "DotGhostBoard for Android", url: `${SITE_URL}/${locale}/product/dotghostboard-android` },
  ]);
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: copy.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <JsonLd data={[appSchema, breadcrumbSchema, faqSchema]} />
      <DotGhostBoardAndroidLanding locale={locale} />
    </>
  );
}
