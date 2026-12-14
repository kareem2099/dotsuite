import Link from "next/link";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import JsonLd from "@/components/JsonLd";
import ProductPricing, { PRICED_PRODUCTS, productTitle } from "@/components/pricing/ProductPricing";
import { products } from "@/config/products";
import { getPublicCatalog } from "@/lib/pricing-catalog";
import { SUPPORT_EMAIL } from "@/lib/support";
import { SITE_URL, TWITTER_HANDLE, LOCALIZED_HOME_LABEL, normalizeLocale, buildAlternates, buildBreadcrumbSchema, buildOgImageUrl, fitMetaDescription } from "@/lib/seo";

// Every product's prices on one page; each product page shows its own section too.
export const revalidate = 300;

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = normalizeLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "PricingPage" });
  const title = t("metaTitle");
  const description = fitMetaDescription(t("intro"));
  const image = buildOgImageUrl({ title: t("pageTitle"), subtitle: description, brand: "dotsuite.dev", locale });
  return {
    title,
    description,
    alternates: buildAlternates(locale, "/pricing"),
    openGraph: {
      type: "website",
      title,
      description,
      url: `${SITE_URL}/${locale}/pricing`,
      siteName: "dotsuite",
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, creator: TWITTER_HANDLE, site: TWITTER_HANDLE, images: [image] },
  };
}

export default async function PricingPage({ params }: Props) {
  const locale = normalizeLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "PricingPage" });
  const plans = await getPublicCatalog();

  // Products with plans in the catalog, the known ones first; a new product in the catalog
  // shows up here on its own.
  const known = Object.keys(PRICED_PRODUCTS);
  const paid = [...new Set(plans.map((p) => p.product))]
    .sort((a, b) => (known.indexOf(a) + 1 || 99) - (known.indexOf(b) + 1 || 99));
  const free = products.filter((p) => !paid.includes(p.slug)).sort((a, b) => a.order - b.order);

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: LOCALIZED_HOME_LABEL[locale], url: `${SITE_URL}/${locale}` },
    { name: t("pageTitle"), url: `${SITE_URL}/${locale}/pricing` },
  ]);

  return (
    <div className="max-w-5xl mx-auto px-6 py-16 space-y-14">
      <JsonLd data={breadcrumbSchema} />
      <header>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{t("pageTitle")}</h1>
        <p className="text-(--text-muted) leading-relaxed max-w-3xl">{t("intro")}</p>
      </header>

      {paid.map((product) => (
        <ProductPricing key={product} product={product} plans={plans} locale={locale} />
      ))}

      <section aria-labelledby="free-products">
        <h2 id="free-products" className="text-2xl font-semibold mb-2">{t("freeTitle")}</h2>
        <p className="text-(--text-muted) leading-relaxed mb-6">{t("freeIntro")}</p>
        <ul className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
          {free.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/${locale}/product/${p.slug}`}
                className="flex justify-between items-center bg-(--card-bg) border border-(--card-border) rounded-xl px-4 py-3 hover:border-(--primary) transition-colors"
              >
                <span className="font-medium">{productTitle(p.slug, locale)}</span>
                <span className="text-sm text-(--text-muted)">{t("free")}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="pricing-notes" className="bg-(--card-bg) border border-(--card-border) rounded-xl p-6">
        <h2 id="pricing-notes" className="text-xl font-semibold mb-3">{t("notesTitle")}</h2>
        <ul className="text-(--text-muted) space-y-2 list-disc list-inside leading-relaxed text-sm">
          <li>{t("noteCurrency")}</li>
          <li>{t("noteCancel")}</li>
          <li>
            {t.rich("noteTerms", {
              terms: (chunks) => <Link className="text-(--primary)! underline! underline-offset-4" href={`/${locale}/terms`}>{chunks}</Link>,
              refund: (chunks) => <Link className="text-(--primary)! underline! underline-offset-4" href={`/${locale}/refund-policy`}>{chunks}</Link>,
            })}
          </li>
          <li>
            {t.rich("noteContact", {
              email: () => <a className="text-(--primary)! underline! underline-offset-4" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>,
            })}
          </li>
        </ul>
      </section>
    </div>
  );
}
