import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, Sparkles, Terminal } from "lucide-react";
import { linuxConversions, getLinuxConversion } from "@/config/linux-conversions";
import CopyCommandButton from "@/components/free-tools/CopyCommandButton";
import JsonLd from "@/components/JsonLd";
import {
  LOCALES,
  SITE_URL,
  TWITTER_HANDLE,
  LOCALIZED_HOME_LABEL,
  normalizeLocale,
  buildOgImageUrl,
  buildBreadcrumbSchema,
} from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export async function generateStaticParams() {
  return linuxConversions.flatMap((c) =>
    LOCALES.map((locale) => ({ locale, slug: c.slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getLinuxConversion(slug);
  if (!guide) return {};

  // Guides are written in English: canonical points to /en/free-tools/linux-converter/[slug]
  const canonical = `${SITE_URL}/en/free-tools/linux-converter/${guide.slug}`;
  const metaDescription = guide.metaDescription ?? guide.description;
  const ogImage = buildOgImageUrl({
    title: `${guide.from} → ${guide.to} on Linux`,
    subtitle: guide.description,
    category: "python",
    brand: "DotMorph · dotsuite.dev",
    locale: "en",
  });

  return {
    title: guide.metaTitle,
    description: metaDescription,
    keywords: guide.keywords,
    alternates: { canonical },
    openGraph: {
      type: "article",
      title: `${guide.metaTitle} | dotsuite`,
      description: metaDescription,
      url: canonical,
      siteName: "dotsuite",
      images: [{ url: ogImage, width: 1200, height: 630, alt: guide.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${guide.metaTitle} | dotsuite`,
      description: metaDescription,
      creator: TWITTER_HANDLE,
      site: TWITTER_HANDLE,
      images: [ogImage],
    },
  };
}

export default async function LinuxConversionDetailPage({ params }: Props) {
  const { locale: rawLocale, slug } = await params;
  const locale = normalizeLocale(rawLocale);
  const guide = getLinuxConversion(slug);
  if (!guide) notFound();

  const canonical = `${SITE_URL}/en/free-tools/linux-converter/${guide.slug}`;
  const withDotMorph = guide.dotmorph !== false;

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: guide.title,
    description: guide.description,
    tool: [
      { "@type": "HowToTool", name: guide.cliTool },
      ...(withDotMorph ? [{ "@type": "HowToTool", name: "DotMorph" }] : []),
    ],
    step: [
      {
        "@type": "HowToStep",
        name: `Install ${guide.cliTool} on Linux`,
        text: `On Ubuntu/Debian run: ${guide.installUbuntu}. On Fedora run: ${guide.installFedora}. On Arch run: ${guide.installArch}.`,
      },
      {
        "@type": "HowToStep",
        name: `Convert ${guide.from} to ${guide.to} offline`,
        text: `Run the command: ${guide.cliCommand}`,
      },
      ...(withDotMorph
        ? [
            {
              "@type": "HowToStep",
              name: "Or convert with one right-click using DotMorph",
              text: `Install DotMorph for Linux to convert ${guide.from} to ${guide.to} (one of its 440+ conversions) from the right-click menu of Nautilus, Dolphin, Thunar or Nemo, a hotkey, or a screen-edge dock.`,
            },
          ]
        : []),
    ],
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: LOCALIZED_HOME_LABEL[locale], url: `${SITE_URL}/${locale}` },
    { name: "Free Tools", url: `${SITE_URL}/${locale}/free-tools` },
    { name: "Linux Converter", url: `${SITE_URL}/${locale}/free-tools/linux-converter` },
    { name: `${guide.from} → ${guide.to}`, url: canonical },
  ]);

  const schemas: Array<Record<string, unknown>> = [howToSchema, breadcrumbSchema];

  if (guide.faqs.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: guide.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    });
  }

  const related = linuxConversions
    .filter((c) => c.slug !== guide.slug && c.group === guide.group)
    .slice(0, 6);

  return (
    <article className="min-h-screen py-12">
      <JsonLd data={schemas} />
      <div className="max-w-4xl mx-auto px-6">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="text-sm text-(--text-muted) mb-6 flex items-center gap-2 flex-wrap"
        >
          <Link href={`/${locale}`} className="hover:text-(--primary)">
            {LOCALIZED_HOME_LABEL[locale]}
          </Link>
          <span aria-hidden="true">/</span>
          <Link href={`/${locale}/free-tools`} className="hover:text-(--primary)">
            Free Tools
          </Link>
          <span aria-hidden="true">/</span>
          <Link href={`/${locale}/free-tools/linux-converter`} className="hover:text-(--primary)">
            Linux Converter
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-(--foreground) font-medium">
            {guide.from} → {guide.to}
          </span>
        </nav>

        <header className="mb-10">
          <span className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-(--primary)/10 text-(--primary) border border-(--primary)/25 mb-4">
            100% Offline Linux Guide · {guide.cliTool}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
            {guide.title}
          </h1>
          <p className="text-lg text-(--text-muted) leading-relaxed">{guide.description}</p>
        </header>

        {/* Option 1: Instant One-Click with DotMorph (only where DotMorph can do it) */}
        {withDotMorph ? (
        <section className="mb-10 p-6 sm:p-8 rounded-2xl border border-(--primary)/40 bg-gradient-to-br from-(--primary)/10 via-(--card-bg) to-(--card-bg)">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-(--primary) mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                Fastest Offline Method (No Terminal Needed)
              </div>
              <h2 className="text-xl sm:text-2xl font-bold mb-2">
                Convert {guide.from} to {guide.to} in One Right-Click with DotMorph
              </h2>
              <p className="text-sm text-(--text-muted) leading-relaxed max-w-xl">
                Right-click any {guide.from} file in Nautilus, Dolphin, Thunar or Nemo (or use a hotkey or the screen-edge dock) and pick{" "}
                <strong className="text-(--foreground)">{guide.to}</strong> from DotMorph&apos;s radial menu. Free, Apache-2.0 open source, 440+ conversions, zero cloud uploads.
              </p>
            </div>
            <Link
              href={`/${locale}/product/dotmorph`}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-(--primary) text-(--background) font-semibold hover:bg-(--primary-hover) transition-colors shrink-0"
            >
              <span>Get DotMorph Free</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>
        </section>
        ) : guide.dotmorphNote ? (
          <p className="mb-10 text-sm text-(--text-muted) leading-relaxed">
            {guide.dotmorphNote}{" "}
            <Link href={`/${locale}/product/dotmorph`} className="text-(--primary) hover:underline">
              Get DotMorph
            </Link>
          </p>
        ) : null}

        {/* Option 2: Terminal CLI Command */}
        <section className="mb-10 space-y-5">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Terminal className="w-5 h-5 text-(--primary)" />
            <span>Convert {guide.from} to {guide.to} via Linux Terminal</span>
          </h2>

          {/* Single file command */}
          <div className="rounded-xl border border-(--card-border) bg-(--card-bg) overflow-hidden">
            <div className="px-4 py-2.5 border-b border-(--card-border) flex items-center justify-between text-xs font-semibold text-(--text-muted)">
              <span>Single file ({guide.cliTool})</span>
              <CopyCommandButton command={guide.cliCommand} />
            </div>
            <pre dir="ltr" className="p-4 overflow-x-auto font-mono text-sm text-(--foreground)">
              <code>{guide.cliCommand}</code>
            </pre>
          </div>

          {/* Batch folder command */}
          <div className="rounded-xl border border-(--card-border) bg-(--card-bg) overflow-hidden">
            <div className="px-4 py-2.5 border-b border-(--card-border) flex items-center justify-between text-xs font-semibold text-(--text-muted)">
              <span>Batch convert entire folder</span>
              <CopyCommandButton command={guide.batchCommand} />
            </div>
            <pre dir="ltr" className="p-4 overflow-x-auto font-mono text-sm text-(--foreground)">
              <code>{guide.batchCommand}</code>
            </pre>
          </div>

          {/* Distro Install Commands */}
          <div className="grid sm:grid-cols-3 gap-3">
            {[
              { distro: "Ubuntu / Debian", cmd: guide.installUbuntu },
              { distro: "Fedora", cmd: guide.installFedora },
              { distro: "Arch Linux", cmd: guide.installArch },
            ].map((item) => (
              <div key={item.distro} className="p-4 rounded-xl border border-(--card-border) bg-(--card-bg)">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-(--primary)">{item.distro}</span>
                  <CopyCommandButton command={item.cmd} label="Copy" />
                </div>
                <code dir="ltr" className="block text-xs font-mono text-(--text-muted) break-all">
                  {item.cmd}
                </code>
              </div>
            ))}
          </div>
        </section>

        {/* Context & Pro Tip */}
        <section className="mb-10 grid md:grid-cols-2 gap-5">
          <div className="p-5 rounded-xl border border-(--card-border) bg-(--card-bg)">
            <h2 className="text-base font-bold mb-2">When to convert {guide.from} to {guide.to}</h2>
            <p className="text-sm text-(--text-muted) leading-relaxed">{guide.whenToUse}</p>
          </div>
          <div className="p-5 rounded-xl border border-(--card-border) bg-(--card-bg)">
            <h2 className="text-base font-bold mb-2">Pro Tip</h2>
            <p className="text-sm text-(--text-muted) leading-relaxed">{guide.proTip}</p>
          </div>
        </section>

        {/* FAQs */}
        {guide.faqs.length > 0 && (
          <section className="mb-12" aria-labelledby="conv-faq">
            <h2 id="conv-faq" className="text-2xl font-bold mb-4">Frequently Asked Questions</h2>
            <div className="space-y-3">
              {guide.faqs.map((faq) => (
                <details key={faq.q} open className="p-5 rounded-xl border border-(--card-border) bg-(--card-bg)">
                  <summary className="font-semibold cursor-pointer">{faq.q}</summary>
                  <p className="mt-2.5 text-sm text-(--text-muted) leading-relaxed">{faq.a}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* Related Conversions */}
        <section className="pt-10 border-t border-(--card-border)">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Related Linux Conversion Guides</h2>
            <Link href={`/${locale}/free-tools/linux-converter`} className="text-sm text-(--primary) hover:underline">
              All 24 guides →
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/en/free-tools/linux-converter/${item.slug}`}
                className="p-4 rounded-xl border border-(--card-border) bg-(--card-bg) hover:border-(--primary) transition-colors"
              >
                <div className="font-bold text-sm mb-1">
                  {item.from} → {item.to}
                </div>
                <div className="text-xs text-(--text-muted)">{item.cliTool}</div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
