import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { blogPosts, getBlogPost } from "@/config/blog-posts";
import { products } from "@/config/products";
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
  return blogPosts.flatMap((post) =>
    LOCALES.map((locale) => ({ locale, slug: post.slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};

  const canonical = `${SITE_URL}/en/blog/${post.slug}`;
  const metaDescription = post.metaDescription ?? post.description;
  const ogImage = buildOgImageUrl({
    title: post.title,
    subtitle: post.description,
    category: "blog",
    brand: "dotsuite.dev",
    locale: "en",
  });

  return {
    title: post.metaTitle ?? post.title,
    description: metaDescription,
    keywords: post.tags,
    alternates: { canonical },
    openGraph: {
      type: "article",
      title: `${post.title} | dotsuite`,
      description: metaDescription,
      url: canonical,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: ["https://github.com/kareem2099"],
      tags: post.tags,
      images: [{ url: ogImage, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | dotsuite`,
      description: metaDescription,
      creator: TWITTER_HANDLE,
      site: TWITTER_HANDLE,
      images: [ogImage],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { locale: rawLocale, slug } = await params;
  const locale = normalizeLocale(rawLocale);
  const post = getBlogPost(slug);
  if (!post) notFound();

  const canonical = `${SITE_URL}/en/blog/${post.slug}`;
  const ogImage = buildOgImageUrl({
    title: post.title,
    subtitle: post.description,
    category: "blog",
    brand: "dotsuite.dev",
    locale: "en",
  });

  const relatedProduct = products.find((p) => p.slug === post.relatedProductSlug);
  const wordCount = post.sections
    .flatMap((s) => [s.heading, ...s.paragraphs, ...(s.bullets ?? [])])
    .join(" ")
    .split(/\s+/).length;

  const schemas = [
    buildBlogPostingSchema({
      headline: post.title,
      description: post.description,
      url: canonical,
      image: ogImage,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
      keywords: post.tags,
      locale: "en",
      wordCount,
    }),
    buildBreadcrumbSchema([
      { name: LOCALIZED_HOME_LABEL[locale], url: `${SITE_URL}/${locale}` },
      { name: "Blog", url: `${SITE_URL}/${locale}/blog` },
      { name: post.title, url: canonical },
    ]),
  ];

  const otherPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <article className="min-h-screen py-14">
      <JsonLd data={schemas} />
      <div className="max-w-3xl mx-auto px-6">
        <nav aria-label="Breadcrumb" className="text-sm text-(--text-muted) mb-6 flex items-center gap-2 flex-wrap">
          <Link href={`/${locale}`} className="hover:text-(--primary)">
            {LOCALIZED_HOME_LABEL[locale]}
          </Link>
          <span aria-hidden="true">/</span>
          <Link href={`/${locale}/blog`} className="hover:text-(--primary)">
            Blog
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-(--foreground) truncate max-w-xs">{post.title}</span>
        </nav>

        <header className="mb-10 pb-8 border-b border-(--card-border)">
          <div className="flex flex-wrap items-center gap-3 text-xs text-(--text-muted) mb-4">
            <span className="px-2.5 py-1 rounded-full bg-(--primary)/10 text-(--primary) font-semibold">
              {post.category}
            </span>
            <time dateTime={post.publishedAt}>Published {post.publishedAt}</time>
            <span>·</span>
            <span>{post.readingTimeMinutes} min read</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight mb-4">
            {post.title}
          </h1>
          <p className="text-lg text-(--text-muted) leading-relaxed">{post.description}</p>
        </header>

        <div className="space-y-10">
          {post.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="text-2xl font-bold">{section.heading}</h2>
              {section.paragraphs.map((p) => (
                <p key={p} className="text-(--text-muted) leading-8">
                  {p}
                </p>
              ))}
              {section.code && (
                <pre className="p-4 rounded-xl bg-[#0d1117] text-[#e6edf3] border border-(--card-border) overflow-x-auto text-sm font-mono leading-relaxed">
                  <code>{section.code.snippet}</code>
                </pre>
              )}
              {section.bullets && (
                <ul className="list-disc ps-6 space-y-2 text-(--text-muted) leading-7">
                  {section.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Related Product CTA */}
        {relatedProduct && (
          <aside className="mt-12 p-6 sm:p-8 rounded-2xl border border-(--primary)/30 bg-(--card-bg) flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-(--primary) mb-1">
                Featured Tool
              </p>
              <h2 className="text-xl font-bold mb-1">
                {(relatedProduct.translations[locale] ?? relatedProduct.translations.en).title}
              </h2>
              <p className="text-sm text-(--text-muted)">
                {(relatedProduct.translations[locale] ?? relatedProduct.translations.en).description}
              </p>
            </div>
            <Link
              href={`/${locale}/product/${relatedProduct.slug}`}
              className="px-6 py-3 rounded-xl bg-(--primary) text-(--background) font-semibold hover:bg-(--primary-hover) transition-colors shrink-0"
            >
              View Tool →
            </Link>
          </aside>
        )}

        {/* More Guides */}
        <section className="mt-14 pt-10 border-t border-(--card-border)">
          <h2 className="text-xl font-bold mb-4">More Engineering Guides</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {otherPosts.map((other) => (
              <Link
                key={other.slug}
                href={`/en/blog/${other.slug}`}
                className="p-4 rounded-xl border border-(--card-border) bg-(--card-bg) hover:border-(--primary) transition-colors"
              >
                <p className="text-xs text-(--primary) font-semibold mb-1">{other.category}</p>
                <p className="text-sm font-semibold line-clamp-2">{other.title}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
