import { products } from "@/config/products";
import { mobileApps, mobileAppIds, mobileProductPath } from "@/config/mobile-apps";
import { mobileAppCopy } from "@/config/mobile-app-copy";
import { toolCategories } from "@/config/tool-categories";
import { comparisons } from "@/config/comparisons";
import { blogPosts } from "@/config/blog-posts";
import { freeTools } from "@/config/free-tools";
import { linuxConversions } from "@/config/linux-conversions";
import { SITE_URL, TOTAL_PRODUCTS_COUNT } from "@/lib/seo";
import { SUPPORT_EMAIL } from "@/lib/support";

export const revalidate = 3600;

export async function GET() {
  const vscodeProducts = products.filter((p) => p.category === "vscode");
  const pythonProducts = products.filter((p) => p.category === "python");

  const lines: string[] = [
    "# dotsuite",
    "",
    `> dotsuite builds ${TOTAL_PRODUCTS_COUNT} open-source VS Code extensions, privacy-first Linux & Python utilities, and offline-first Android apps, downloaded 13,000+ times worldwide.`,
    "",
    `- Website: ${SITE_URL}`,
    `- Full Context: ${SITE_URL}/llms-full.txt`,
    `- Sitemap: ${SITE_URL}/sitemap.xml`,
    `- RSS Feed: ${SITE_URL}/rss.xml`,
    `- Founder & Portfolio: https://freerave.dev`,
    `- GitHub: https://github.com/kareem2099`,
    `- Support: ${SUPPORT_EMAIL}`,
    "- Languages: English (en), Arabic (ar), French (fr), German (de), Russian (ru)",
    "",
    "## Tool Categories",
    ...toolCategories.map(
      (c) => `- [${c.copy.en.title}](${SITE_URL}/en/tools/${c.slug}): ${c.copy.en.description}`
    ),
    "",
    "## VS Code Extensions",
    ...vscodeProducts.map(
      (p) =>
        `- [${p.translations.en.title}](${SITE_URL}/en/product/${p.slug}): ${p.translations.en.description}${
          p.docsBranch ? ` ([Docs](${SITE_URL}/en/product/${p.slug}/docs))` : ""
        }`
    ),
    "",
    "## Linux & Python Developer Utilities",
    ...pythonProducts.map(
      (p) => `- [${p.translations.en.title}](${SITE_URL}/en/product/${p.slug}): ${p.translations.en.description}`
    ),
    "",
    "## Offline-First Android Apps",
    ...mobileAppIds.map((id) => {
      const app = mobileApps[id];
      const copy = mobileAppCopy.en.apps[id];
      return `- [${app.name}](${SITE_URL}${mobileProductPath("en", id)}): ${copy.intro}`;
    }),
    "",
    "## Free Online Developer & Privacy Tools (100% Client-Side)",
    `- [Free Tools Hub](${SITE_URL}/en/free-tools): Zero-upload browser utilities for developers & Linux users`,
    ...freeTools.map(
      (t) => `- [${t.shortName.en}](${SITE_URL}/en/free-tools/${t.slug}): ${t.description.en}`
    ),
    `- [24 Linux Offline File Conversion Guides](${SITE_URL}/en/free-tools/linux-converter): ${linuxConversions.map((c) => `${c.from} to ${c.to}`).join(", ")}`,
    "",
    "## Comparisons & Alternatives",
    ...comparisons.map((c) => `- [${c.title}](${SITE_URL}/en/compare/${c.slug}): ${c.description}`),
    "",
    "## Engineering Guides & Blog",
    ...blogPosts.map((b) => `- [${b.title}](${SITE_URL}/en/blog/${b.slug}): ${b.description}`),
    "",
    "## Policies & Support",
    `- [About dotsuite](${SITE_URL}/en/about)`,
    `- [Contact Support](${SITE_URL}/en/contact)`,
    `- [Privacy Policy](${SITE_URL}/en/privacy)`,
    `- [Terms of Service](${SITE_URL}/en/terms)`,
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=3600",
    },
  });
}
