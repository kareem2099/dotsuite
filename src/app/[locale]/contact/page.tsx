import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import ContactForm from "@/components/contact/ContactForm";
import ContactInfo from "@/components/contact/ContactInfo";
import JsonLd from "@/components/JsonLd";
import {
  SITE_URL,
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
  const t = await getTranslations({ locale, namespace: "Contact" });

  const title = t("title");
  const description = t("subtitle");
  const ogImage = buildOgImageUrl({
    title,
    subtitle: description,
    brand: "dotsuite.dev",
    locale,
  });

  return {
    title,
    description,
    alternates: buildAlternates(locale, "/contact"),
    openGraph: {
      type: "website",
      title,
      description,
      url: `${SITE_URL}/${locale}/contact`,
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

export default async function Contact({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const t = await getTranslations({ locale, namespace: "Contact" });

  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: t("title"),
    description: t("subtitle"),
    url: `${SITE_URL}/${locale}/contact`,
    inLanguage: locale,
    mainEntity: { "@id": `${SITE_URL}/#organization` },
  };
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: LOCALIZED_HOME_LABEL[locale], url: `${SITE_URL}/${locale}` },
    { name: t("title"), url: `${SITE_URL}/${locale}/contact` },
  ]);

  return (
    <div className="min-h-screen">
      <JsonLd data={[contactSchema, breadcrumbSchema]} />
      <section className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">{t("title")}</h1>
        <p className="text-xl text-(--text-muted) max-w-2xl mx-auto">{t("subtitle")}</p>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="grid md:grid-cols-2 gap-12">
          <ContactForm />
          <ContactInfo />
        </div>
      </section>
    </div>
  );
}
