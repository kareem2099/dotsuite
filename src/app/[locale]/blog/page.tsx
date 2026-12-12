import Link from "next/link";
import type { Metadata } from "next";
import { blogPosts } from "@/config/blog-posts";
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
      ? "المدونة والأدلة الهندسية"
      : "Engineering Blog & Developer Guides";
  const description =
    locale === "ar"
      ? "مقالات وأدلة عملية حول إضافات VS Code، أدوات لينكس و Python، سيرفرات MCP للذكاء الاصطناعي، وأمن الكود من فريق DotSuite."
      : "Practical engineering guides on VS Code API testing, MCP servers for AI agents, offline Linux utilities, and secret leak prevention by DotSuite.";
  const ogImage = buildOgImageUrl({
    title,
    subtitle: description,
    category: "blog",
    brand: "dotsuite.dev",
    locale,
  });

  return {
    title,
    description,
    alternates: buildAlternates(locale, "/blog"),
    openGraph: {
      type: "website",
      title: `${title} | dotsuite`,
      description,
      url: `${SITE_URL}/${locale}/blog`,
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

export default async function BlogIndexPage({ params }: Props) {
  const locale = normalizeLocale((await params).locale);
  const title =
    locale === "ar"
      ? "المدونة والأدلة الهندسية"
      : "Engineering Blog & Developer Guides";

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: title,
    url: `${SITE_URL}/${locale}/blog`,
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
  const listSchema = buildItemListSchema({
    name: title,
    url: `${SITE_URL}/${locale}/blog`,
    items: blogPosts.map((p) => ({
      name: p.title,
      url: `${SITE_URL}/en/blog/${p.slug}`,
      description: p.description,
    })),
  });
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: LOCALIZED_HOME_LABEL[locale], url: `${SITE_URL}/${locale}` },
    { name: title, url: `${SITE_URL}/${locale}/blog` },
  ]);

  return (
    <div className="min-h-screen py-14">
      <JsonLd data={[blogSchema, listSchema, breadcrumbSchema]} />
      <div className="max-w-5xl mx-auto px-6">
        <header className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-(--primary) block mb-3">
              DotSuite Engineering
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
              {title}
            </h1>
            <p className="text-lg text-(--text-muted) leading-relaxed">
              {locale === "ar"
                ? "أدلة عملية ومقالات تقنية حول أدوات المطورين، VS Code، لينكس، والذكاء الاصطناعي."
                : "Deep dives, tutorials, and practical workflows for VS Code, Linux, security, and AI coding agents."}
            </p>
          </div>
          <a
            href="/rss.xml"
            className="px-4 py-2 text-xs font-semibold rounded-lg border border-(--card-border) bg-(--card-bg) hover:border-(--primary) hover:text-(--primary) transition-colors self-start sm:self-auto"
          >
            RSS Feed ↗
          </a>
        </header>

        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {blogPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/${locale}/blog/${post.slug}`}
              className="group p-6 rounded-xl border border-(--card-border) bg-(--card-bg) hover:border-(--primary) hover:-translate-y-0.5 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-(--text-muted) mb-3">
                  <span className="px-2.5 py-0.5 rounded-full bg-(--primary)/10 text-(--primary) font-semibold">
                    {post.category}
                  </span>
                  <span>
                    {post.publishedAt} · {post.readingTimeMinutes} min read
                  </span>
                </div>
                <h2 className="text-xl font-bold mb-2 group-hover:text-(--primary) transition-colors">
                  {post.title}
                </h2>
                <p className="text-sm text-(--text-muted) leading-relaxed">
                  {post.description}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {post.tags.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] px-2 py-0.5 rounded border border-(--card-border) text-(--text-muted)"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>

        {/* Cross-link to Personal Blog on freerave.dev */}
        <aside className="mb-14 p-6 rounded-2xl border border-(--primary)/30 bg-(--card-bg) flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-(--primary) mb-1">
              {locale === "ar" ? "مدونة المؤسّس الشخصية" : "Founder's Personal Blog"}
            </p>
            <h2 className="text-lg font-bold mb-1">
              {locale === "ar"
                ? "عايز تقرأ باقي المقالات التقنية ومقالات Dev.to؟"
                : "Looking for 60+ general dev articles & Dev.to posts?"}
            </h2>
            <p className="text-sm text-(--text-muted)">
              {locale === "ar"
                ? "هنا بننشر أدلة استخدام منتجات DotSuite فقط — وباقي المقالات والشروحات الشخصية موجودة كاملة على freerave.dev."
                : "This hub focuses exclusively on DotSuite product workflows. Read the full personal engineering blog and Dev.to archive on freerave.dev."}
            </p>
          </div>
          <a
            href="https://freerave.dev"
            target="_blank"
            rel="noopener"
            className="px-5 py-2.5 rounded-xl bg-(--primary) text-(--background) text-sm font-semibold hover:bg-(--primary-hover) transition-colors shrink-0"
          >
            {locale === "ar" ? "زيارة freerave.dev ↗" : "Visit freerave.dev ↗"}
          </a>
        </aside>

        {/* Cross-link to Comparisons */}
        <section className="pt-10 border-t border-(--card-border)">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-2xl font-bold">
              {locale === "ar" ? "أدلة المقارنة" : "Tool Comparisons"}
            </h2>
            <Link
              href={`/${locale}/compare`}
              className="text-sm text-(--primary) hover:underline font-medium"
            >
              {locale === "ar" ? "عرض الكل ←" : "View all →"}
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {comparisons.slice(0, 3).map((guide) => (
              <Link
                key={guide.slug}
                href={`/${locale}/compare/${guide.slug}`}
                className="p-4 rounded-xl border border-(--card-border) bg-(--card-bg) hover:border-(--primary) transition-colors"
              >
                <p className="text-xs font-semibold text-(--primary) mb-1">
                  {guide.productName} vs {guide.competitorA}
                </p>
                <p className="text-sm font-semibold">{guide.title}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
