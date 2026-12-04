import DotShredzillaLanding from "@/components/mobile/DotShredzillaLanding";
import { mobileProductMetadata } from "@/components/mobile/MobileProduct";
import JsonLd from "@/components/JsonLd";
import {
  SITE_URL,
  LOCALIZED_HOME_LABEL,
  LOCALIZED_PRODUCTS_LABEL,
  normalizeLocale,
  buildMobileApplicationSchema,
  buildBreadcrumbSchema,
} from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  return mobileProductMetadata("dotshredzilla", (await params).locale);
}

export default async function Page({ params }: Props) {
  const locale = normalizeLocale((await params).locale);

  const appSchema = buildMobileApplicationSchema("dotshredzilla", locale);
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: LOCALIZED_HOME_LABEL[locale], url: `${SITE_URL}/${locale}` },
    { name: LOCALIZED_PRODUCTS_LABEL[locale], url: `${SITE_URL}/${locale}/product` },
    { name: "DotShredzilla", url: `${SITE_URL}/${locale}/product/dotshredzilla` },
  ]);
  const videoSchema = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: "DotShredzilla — Offline Android Workout Tracker Demo",
    description:
      "Walkthrough of DotShredzilla on Android: set logging, muscle heatmaps, rest-pause timers, warm-up calculators, and personal records.",
    thumbnailUrl: [`${SITE_URL}/products/dotshredzilla/home.webp`],
    contentUrl: `${SITE_URL}/products/dotshredzilla/demo.mp4`,
    uploadDate: "2026-10-01T00:00:00Z",
    publisher: { "@id": `${SITE_URL}/#organization` },
  };

  return (
    <>
      <JsonLd data={[appSchema, breadcrumbSchema, videoSchema]} />
      <DotShredzillaLanding locale={locale} />
    </>
  );
}
