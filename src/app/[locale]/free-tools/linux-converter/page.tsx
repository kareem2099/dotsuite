import Link from "next/link";
import type { Metadata } from "next";
import { getFreeTool } from "@/config/free-tools";
import { linuxConversions, type ConversionGroup } from "@/config/linux-conversions";
import FreeToolShell from "@/components/free-tools/FreeToolShell";
import JsonLd from "@/components/JsonLd";
import {
  SITE_URL,
  TWITTER_HANDLE,
  normalizeLocale,
  buildAlternates,
  buildOgImageUrl,
  buildItemListSchema,
} from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

const GROUP_LABELS: Record<ConversionGroup, { en: string; ar: string }> = {
  images: { en: "Image Conversions (HEIC, WebP, SVG, AVIF, PNG, ICO, TIFF)", ar: "تحويل الصور (HEIC, WebP, SVG, AVIF, PNG, ICO, TIFF)" },
  documents: { en: "PDF, Office & E-Book Conversions (PDF, DOCX, Markdown, PPTX, XLSX, EPUB)", ar: "تحويل PDF وملفات Office والكتب (PDF, DOCX, Markdown, PPTX, XLSX, EPUB)" },
  "video-audio": { en: "Video & Audio Conversions (MOV, MP4, MKV, GIF, FLAC, WAV, MP3)", ar: "تحويل الفيديو والصوت (MOV, MP4, MKV, GIF, FLAC, WAV, MP3)" },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = normalizeLocale((await params).locale);
  const tool = getFreeTool("linux-converter")!;
  const title = tool.metaTitle[locale] ?? tool.metaTitle.en;
  const description = tool.metaDescription?.[locale] ?? tool.description[locale] ?? tool.description.en;
  const ogImage = buildOgImageUrl({
    title: tool.shortName[locale] ?? tool.shortName.en,
    subtitle: description,
    category: "python",
    brand: "dotsuite.dev",
    locale,
  });

  return {
    title,
    description,
    keywords: tool.keywords,
    alternates: buildAlternates(locale, "/free-tools/linux-converter"),
    openGraph: {
      type: "website",
      title: `${title} | dotsuite`,
      description,
      url: `${SITE_URL}/${locale}/free-tools/linux-converter`,
      siteName: "dotsuite",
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

export default async function LinuxConverterHubPage({ params }: Props) {
  const locale = normalizeLocale((await params).locale);
  const isAr = locale === "ar";
  const tool = getFreeTool("linux-converter")!;

  const listSchema = buildItemListSchema({
    name: tool.title[locale] ?? tool.title.en,
    url: `${SITE_URL}/${locale}/free-tools/linux-converter`,
    items: linuxConversions.map((c) => ({
      name: c.title,
      url: `${SITE_URL}/en/free-tools/linux-converter/${c.slug}`,
      description: c.description,
    })),
  });

  const groups: ConversionGroup[] = ["images", "documents", "video-audio"];

  return (
    <FreeToolShell tool={tool} locale={locale}>
      <JsonLd data={listSchema} />
      <div className="space-y-10">
        {groups.map((group) => {
          const items = linuxConversions.filter((c) => c.group === group);
          return (
            <section key={group}>
              <h2 className="text-xl font-bold mb-4">
                {isAr ? GROUP_LABELS[group].ar : GROUP_LABELS[group].en}
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {items.map((conv) => (
                  <Link
                    key={conv.slug}
                    href={`/en/free-tools/linux-converter/${conv.slug}`}
                    className="group p-5 rounded-xl border border-(--card-border) bg-(--card-bg) hover:border-(--primary) hover:-translate-y-0.5 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-base font-extrabold text-(--foreground) group-hover:text-(--primary) transition-colors">
                          {conv.from} → {conv.to}
                        </span>
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-(--background) border border-(--card-border) text-(--text-muted)">
                          {conv.cliTool.split(" ")[0]}
                        </span>
                      </div>
                      <p className="text-xs text-(--text-muted) leading-relaxed line-clamp-2">
                        {conv.description}
                      </p>
                    </div>
                    <code
                      dir="ltr"
                      className="mt-4 block text-[11px] font-mono text-(--primary) truncate bg-(--background) px-2.5 py-1.5 rounded-lg border border-(--card-border)"
                    >
                      $ {conv.cliCommand}
                    </code>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </FreeToolShell>
  );
}
