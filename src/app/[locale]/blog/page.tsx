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

const BLOG_INDEX_COPY: Record<string, Record<"title" | "description" | "subtitle" | "founderLabel" | "founderTitle" | "founderBody" | "visit" | "comparisons" | "viewAll", string>> = {
  en: {
    title: "Engineering Blog & Developer Guides",
    description: "Practical engineering guides on VS Code API testing, MCP servers for AI agents, offline Linux utilities, and secret leak prevention by dotsuite.",
    subtitle: "Deep dives, tutorials, and practical workflows for VS Code, Linux, security, and AI coding agents.",
    founderLabel: "Founder's Personal Blog",
    founderTitle: "Looking for 60+ general dev articles & Dev.to posts?",
    founderBody: "This hub focuses exclusively on dotsuite product workflows. Read the full personal engineering blog and Dev.to archive on freerave.dev.",
    visit: "Visit freerave.dev ↗",
    comparisons: "Tool Comparisons",
    viewAll: "View all →",
  },
  ar: {
    title: "المدونة والأدلة الهندسية",
    description: "مقالات وأدلة عملية حول إضافات VS Code، أدوات لينكس و Python، سيرفرات MCP للذكاء الاصطناعي، وأمن الكود من فريق dotsuite.",
    subtitle: "أدلة عملية ومقالات تقنية حول أدوات المطورين، VS Code، لينكس، والذكاء الاصطناعي.",
    founderLabel: "مدونة المؤسّس الشخصية",
    founderTitle: "عايز تقرأ باقي المقالات التقنية ومقالات Dev.to؟",
    founderBody: "هنا بننشر أدلة استخدام منتجات dotsuite فقط — وباقي المقالات والشروحات الشخصية موجودة كاملة على freerave.dev.",
    visit: "زيارة freerave.dev ↗",
    comparisons: "أدلة المقارنة",
    viewAll: "عرض الكل ←",
  },
  fr: {
    title: "Blog technique et guides pour développeurs",
    description: "Guides pratiques de dotsuite : tests d'API dans VS Code, serveurs MCP pour agents IA, outils Linux hors ligne et prévention des fuites de secrets.",
    subtitle: "Analyses, tutoriels et workflows pratiques pour VS Code, Linux, la sécurité et les agents IA (articles en anglais).",
    founderLabel: "Blog personnel du fondateur",
    founderTitle: "Plus de 60 articles et posts Dev.to ?",
    founderBody: "Ce hub couvre uniquement les workflows des produits dotsuite. Le blog personnel complet et l'archive Dev.to sont sur freerave.dev.",
    visit: "Visiter freerave.dev ↗",
    comparisons: "Comparatifs d'outils",
    viewAll: "Tout voir →",
  },
  de: {
    title: "Engineering-Blog & Entwickler-Guides",
    description: "Praxis-Guides zu API-Tests in VS Code, MCP-Servern für KI-Agenten, Offline-Linux-Tools und dem Schutz vor Secret-Leaks, von dotsuite.",
    subtitle: "Deep Dives, Tutorials und praktische Workflows für VS Code, Linux, Sicherheit und KI-Agenten (Artikel auf Englisch).",
    founderLabel: "Persönlicher Blog des Gründers",
    founderTitle: "Über 60 weitere Artikel und Dev.to-Posts?",
    founderBody: "Dieser Bereich behandelt nur Workflows mit dotsuite-Produkten. Der vollständige persönliche Blog und das Dev.to-Archiv liegen auf freerave.dev.",
    visit: "freerave.dev besuchen ↗",
    comparisons: "Tool-Vergleiche",
    viewAll: "Alle ansehen →",
  },
  ru: {
    title: "Инженерный блог и гайды для разработчиков",
    description: "Практические гайды по тестированию API в VS Code, MCP-серверам для ИИ-агентов, офлайн-утилитам Linux и защите от утечек секретов от dotsuite.",
    subtitle: "Разборы, туториалы и практические сценарии для VS Code, Linux, безопасности и ИИ-агентов (статьи на английском).",
    founderLabel: "Личный блог основателя",
    founderTitle: "Ищете 60+ статей и постов с Dev.to?",
    founderBody: "Здесь только сценарии работы с продуктами dotsuite. Полный личный блог и архив Dev.to — на freerave.dev.",
    visit: "Открыть freerave.dev ↗",
    comparisons: "Сравнения инструментов",
    viewAll: "Смотреть все →",
  },
};


export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = normalizeLocale((await params).locale);
  const { title, description } = BLOG_INDEX_COPY[locale] ?? BLOG_INDEX_COPY.en;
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
  const copy = BLOG_INDEX_COPY[locale] ?? BLOG_INDEX_COPY.en;
  const title = copy.title;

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
              dotsuite engineering
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
              {title}
            </h1>
            <p className="text-lg text-(--text-muted) leading-relaxed">
              {copy.subtitle}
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
              href={`/en/blog/${post.slug}`}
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
              {copy.founderLabel}
            </p>
            <h2 className="text-lg font-bold mb-1">
              {copy.founderTitle}
            </h2>
            <p className="text-sm text-(--text-muted)">
              {copy.founderBody}
            </p>
          </div>
          <a
            href="https://freerave.dev"
            target="_blank"
            rel="noopener"
            className="px-5 py-2.5 rounded-xl bg-(--primary) text-(--background) text-sm font-semibold hover:bg-(--primary-hover) transition-colors shrink-0"
          >
            {copy.visit}
          </a>
        </aside>

        {/* Cross-link to Comparisons */}
        <section className="pt-10 border-t border-(--card-border)">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-2xl font-bold">
              {copy.comparisons}
            </h2>
            <Link
              href={`/${locale}/compare`}
              className="text-sm text-(--primary) hover:underline font-medium"
            >
              {copy.viewAll}
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {comparisons.slice(0, 3).map((guide) => (
              <Link
                key={guide.slug}
                href={`/en/compare/${guide.slug}`}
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
