import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { products as staticProducts } from "@/config/products";
import { getFreeToolForProduct } from "@/config/free-tools";
import { getProductDetails } from "@/lib/productData";
import ProductClient from "./ProductClient";
import ProductPricing, { PRICED_PRODUCTS } from "@/components/pricing/ProductPricing";
import { getPublicCatalog } from "@/lib/pricing-catalog";
import JsonLd from "@/components/JsonLd";
import {
  LOCALES,
  SITE_URL,
  TWITTER_HANDLE,
  LOCALIZED_HOME_LABEL,
  LOCALIZED_PRODUCTS_LABEL,
  LOCALIZED_CATEGORY_LABELS,
  normalizeLocale,
  buildAlternates,
  buildOgImageUrl,
  buildLocalizedProductSeoDescription,
  buildSoftwareApplicationSchema,
  buildBreadcrumbSchema,
  type RealReviewSchemaInput,
} from "@/lib/seo";

// Products with their own landing page under /product/<slug>/page.tsx.
const DEDICATED_PAGES = new Set(["dotshare", "dotghostboard"]);

// ─── generateStaticParams — pre-render all product+locale combos ──────────────
export async function generateStaticParams() {
  return staticProducts.filter((product) => !DEDICATED_PAGES.has(product.slug)).flatMap((product) =>
    LOCALES.map((locale) => ({
      locale,
      slug: product.slug,
    }))
  );
}

// ─── generateMetadata ─────────────────────────────────────────────────────────
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale = normalizeLocale(rawLocale);

  const product = staticProducts.find((p) => p.slug === slug);
  if (!product) return {};

  const translation = product.translations[locale] ?? product.translations.en;
  const title = translation.title;
  const description = translation.description;
  const categoryLabel = LOCALIZED_CATEGORY_LABELS[locale][product.category];
  const isExtension = product.category === "vscode";

  // Root layout template appends `| dotsuite` automatically — do NOT duplicate it here
  const pageTitle = translation.seoTitle ?? `${title} — ${categoryLabel}`;
  const seoDescription =
    translation.seoDescription ??
    buildLocalizedProductSeoDescription(locale, description, product.category, product.price > 0);

  const keywords = (
    isExtension
      ? [
          title,
          `${title} VS Code`,
          `${title} extension`,
          `${title} download`,
          categoryLabel,
          "VS Code extension",
          "Open VSX",
          "developer productivity",
        ]
      : [title, `${title} download`, `${title} GitHub`, categoryLabel]
  )
    .concat(product.keywords ?? [], ["dotsuite", "open source developer tools"])
    .filter(Boolean);

  const ogImageUrl = buildOgImageUrl({
    title,
    subtitle: description,
    category: product.category,
    brand: "dotsuite.dev",
    locale,
  });

  return {
    title: pageTitle,
    description: seoDescription,
    keywords,
    alternates: buildAlternates(locale, `/product/${slug}`),
    openGraph: {
      type: "website",
      title: `${pageTitle} | dotsuite`,
      description: seoDescription,
      url: `${SITE_URL}/${locale}/product/${slug}`,
      siteName: "dotsuite",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${title} — ${categoryLabel} by dotsuite`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${pageTitle} | dotsuite`,
      description: seoDescription,
      creator: TWITTER_HANDLE,
      site: TWITTER_HANDLE,
      images: [ogImageUrl],
    },
  };
}

// ─── Safe server-side real reviews fetch (never crashes static builds) ────────
interface InitialReviewRow {
  _id: string;
  rating: number;
  comment: string;
  createdAt: string;
  userId: { _id: string; name: string; image?: string };
}

async function getInitialProductReviews(productId: string): Promise<{
  reviews: InitialReviewRow[];
  avgRating: number;
  numReviews: number;
}> {
  if (!process.env.DATABASE_URL) {
    return { reviews: [], avgRating: 0, numReviews: 0 };
  }
  try {
    const { connectDB } = await import("@/lib/postgres");
    const Review = (await import("@/models/Review")).default;
    await connectDB();
    const [rawReviews, stats] = await Promise.all([
      Review.find({ productId })
        .populate("userId", "name image")
        .sort({ createdAt: -1 })
        .limit(10),
      Review.ratingStats({ productId }),
    ]);

    const reviews: InitialReviewRow[] = (rawReviews as unknown as Array<Record<string, unknown>>).map(
      (r) => {
        const u = (r.userId && typeof r.userId === "object" ? r.userId : {}) as Record<
          string,
          unknown
        >;
        return {
          _id: String(r._id ?? ""),
          rating: Number(r.rating ?? 0),
          comment: String(r.comment ?? ""),
          createdAt: r.createdAt ? new Date(String(r.createdAt)).toISOString() : "",
          userId: {
            _id: String(u._id ?? ""),
            name: String(u.name ?? "Developer"),
            ...(u.image ? { image: String(u.image) } : {}),
          },
        };
      }
    );

    return {
      reviews,
      avgRating: Math.round((stats.avgRating || 0) * 10) / 10,
      numReviews: stats.numReviews || 0,
    };
  } catch {
    return { reviews: [], avgRating: 0, numReviews: 0 };
  }
}

// ─── Server Component ─────────────────────────────────────────────────────────
export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale = normalizeLocale(rawLocale);

  const product = staticProducts.find((p) => p.slug === slug);
  if (!product) notFound();

  const [productData, reviewData] = await Promise.all([
    getProductDetails(slug),
    getInitialProductReviews(product._id),
  ]);
  if (!productData) notFound();

  const translation = product.translations[locale] ?? product.translations.en;
  const ogImageUrl = buildOgImageUrl({
    title: translation.title,
    subtitle: translation.description,
    category: product.category,
    brand: "dotsuite.dev",
    locale,
  });

  const schemaReviews: RealReviewSchemaInput[] = reviewData.reviews.map((r) => ({
    authorName: r.userId.name,
    rating: r.rating,
    comment: r.comment,
    createdAt: r.createdAt,
  }));

  const softwareAppSchema = buildSoftwareApplicationSchema({
    product,
    locale,
    version: productData.github?.version,
    ogImageUrl,
    ratingStats:
      reviewData.numReviews > 0
        ? { avgRating: reviewData.avgRating, numReviews: reviewData.numReviews }
        : null,
    reviews: schemaReviews,
  });

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: LOCALIZED_HOME_LABEL[locale], url: `${SITE_URL}/${locale}` },
    { name: LOCALIZED_PRODUCTS_LABEL[locale], url: `${SITE_URL}/${locale}/product` },
    { name: translation.title, url: `${SITE_URL}/${locale}/product/${product.slug}` },
  ]);

  // Compute related products server-side for instant SSR internal linking
  const relatedProducts = staticProducts
    .filter((p) => p.category === product.category && p._id !== product._id)
    .slice(0, 3);
  const companionTool = getFreeToolForProduct(slug);

  return (
    <>
      <JsonLd data={[softwareAppSchema, breadcrumbSchema]} />

      {(slug === "dotghostboard" || companionTool) && (
        <nav className="mx-auto max-w-5xl px-6 pt-6 flex flex-wrap items-center justify-between gap-3 text-sm">
          {slug === "dotghostboard" ? (
            <Link className="underline hover:text-(--primary)" href={`/${locale}/product/dotghostboard-android`}>
              {locale === "ar" ? "نسخة DotGhostBoard لأندرويد" : "DotGhostBoard for Android"}
            </Link>
          ) : (
            <span />
          )}
          {companionTool && (
            <Link
              href={`/${locale}/free-tools/${companionTool.slug}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-(--primary)/35 bg-(--primary)/10 text-(--primary) font-semibold text-xs hover:bg-(--primary) hover:text-(--background) transition-colors"
            >
              <span aria-hidden="true">{companionTool.icon}</span>
              <span>
                {locale === "ar"
                  ? `جرّب الأداة المجانية: ${companionTool.shortName.ar}`
                  : `Try Free Online Tool: ${companionTool.shortName[locale] ?? companionTool.shortName.en}`}
              </span>
              <span aria-hidden="true">→</span>
            </Link>
          )}
        </nav>
      )}
      <ProductClient
        initialData={productData}
        initialReviews={reviewData.reviews}
        initialAverageRating={reviewData.avgRating}
        initialTotalReviews={reviewData.numReviews}
        relatedProducts={relatedProducts}
        locale={locale}
        slug={slug}
      />
      {slug in PRICED_PRODUCTS && (
        <div className="max-w-6xl mx-auto px-6 pb-16">
          <ProductPricing product={slug} plans={await getPublicCatalog()} locale={locale} />
        </div>
      )}
    </>
  );
}
