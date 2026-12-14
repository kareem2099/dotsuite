import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import JsonLd from "@/components/JsonLd";
import { getPrivacyLanguage, privacyLanguages, privacyLanguageNames } from "@/components/privacy/privacy-language";
import { legalPaths, legalTexts, type LegalDoc } from "@/content/legal";
import {
  SITE_URL,
  TWITTER_HANDLE,
  LOCALIZED_HOME_LABEL,
  buildAlternates,
  buildOgImageUrl,
  buildBreadcrumbSchema,
  fitMetaDescription,
} from "@/lib/seo";

/**
 * The general Terms, Refund Policy and Privacy Policy: Markdown from content/legal, one
 * file per language, with a language switcher. The global `a { color: inherit }` sits
 * outside Tailwind's layers, so link colours here need !important.
 */

export function legalMetadata(doc: LegalDoc, locale: string): Metadata {
  const language = getPrivacyLanguage(locale);
  const { title } = legalTexts[language][doc];
  const description = fitMetaDescription(legalTexts[language][doc].description);
  const url = `${SITE_URL}/${language}${legalPaths[doc]}`;
  const ogImage = buildOgImageUrl({
    title,
    subtitle: description,
    brand: "dotsuite.dev",
    locale: language,
  });
  return {
    title,
    description,
    alternates: buildAlternates(language, legalPaths[doc]),
    openGraph: {
      type: "article",
      title: `${title} | dotsuite`,
      description,
      url,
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

const linkClass = "text-(--primary)! underline! underline-offset-4 break-words";

export default function LegalDocument({ doc, locale, children }: { doc: LegalDoc; locale: string; children?: ReactNode }) {
  const language = getPrivacyLanguage(locale);
  const texts = legalTexts[language];
  const { title, body } = texts[doc];
  const path = legalPaths[doc];
  const breadcrumb = buildBreadcrumbSchema([
    { name: LOCALIZED_HOME_LABEL[language], url: `${SITE_URL}/${language}` },
    { name: title, url: `${SITE_URL}/${language}${path}` },
  ]);
  const related = (["terms", "refund", "privacy"] as const).filter((other) => other !== doc);

  return (
    <div lang={language} dir={language === "ar" ? "rtl" : "ltr"} className="min-h-screen py-12 sm:py-16">
      <JsonLd data={breadcrumb} />
      <div className="max-w-4xl mx-auto px-5 sm:px-6">
        <header className="mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 break-words [hyphens:auto]">{title}</h1>
          <p className="text-sm text-(--text-muted) mb-6">{texts.updated}</p>
          <nav aria-label={texts.languages} className="flex flex-wrap gap-2">
            {privacyLanguages.map((other) => (
              <Link key={other} href={`/${other}${path}`} hrefLang={other} lang={other}
                aria-current={language === other ? "page" : undefined}
                className={`rounded-full border px-4 py-2 text-sm ${language === other ? "border-(--primary) text-(--primary)" : "border-(--card-border) text-(--text-muted) hover:text-(--primary)"}`}>
                {privacyLanguageNames[other]}
              </Link>
            ))}
          </nav>
          {texts.translationNote && <p className="text-sm text-(--text-muted) mt-6">{texts.translationNote}</p>}
        </header>

        <article className="rounded-2xl border border-(--card-border) bg-(--card-bg) p-5 sm:p-8 [overflow-wrap:anywhere]">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              h2: ({ children }) => <h2 className="text-xl sm:text-2xl font-semibold mt-9 first:mt-0 mb-4 leading-relaxed">{children}</h2>,
              p: ({ children }) => <p className="text-(--text-muted) leading-8 mb-4">{children}</p>,
              ul: ({ children }) => <ul className="list-disc ps-6 text-(--text-muted) space-y-2 mb-4 leading-7">{children}</ul>,
              strong: ({ children }) => <strong className="font-semibold text-(--foreground)">{children}</strong>,
              table: ({ children }) => (
                <div className="overflow-x-auto mb-5 rounded-lg border border-(--card-border)">
                  <table className="w-full text-sm text-start border-collapse">{children}</table>
                </div>
              ),
              th: ({ children }) => <th className="text-start font-semibold p-3 border-b border-(--card-border) align-top">{children}</th>,
              td: ({ children }) => <td className="text-(--text-muted) p-3 border-b border-(--card-border) align-top leading-6">{children}</td>,
              a: ({ href = "", children }) =>
                href.startsWith("/") ? (
                  <Link href={href} className={linkClass}>{children}</Link>
                ) : (
                  <a href={href} className={linkClass} {...(href.startsWith("http") ? { rel: "noopener noreferrer", target: "_blank" } : {})}>{children}</a>
                ),
            }}
          >
            {body.replaceAll("{locale}", language)}
          </ReactMarkdown>
        </article>

        {children}

        <nav aria-label={title} className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {related.map((other) => (
            <Link key={other} href={`/${language}${legalPaths[other]}`} className={linkClass}>{texts[other].title}</Link>
          ))}
          <Link href={`/${language}/pricing`} className={linkClass}>{texts.pricingLabel}</Link>
        </nav>
      </div>
    </div>
  );
}
