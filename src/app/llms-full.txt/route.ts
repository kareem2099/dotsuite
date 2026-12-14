import { products } from "@/config/products";
import { mobileApps, mobileAppIds, mobileProductPath } from "@/config/mobile-apps";
import { mobileAppCopy } from "@/config/mobile-app-copy";
import { comparisons } from "@/config/comparisons";
import { blogPosts } from "@/config/blog-posts";
import { freeTools } from "@/config/free-tools";
import { linuxConversions } from "@/config/linux-conversions";
import { docsHref, getDocsIndex } from "@/lib/productDocs";
import { SITE_URL, TOTAL_PRODUCTS_COUNT } from "@/lib/seo";
import { SUPPORT_EMAIL } from "@/lib/support";

export const revalidate = 3600;

export async function GET() {
  const docsMap = new Map<string, Array<{ title: string; url: string }>>();
  const withDocs = products.filter((p) => p.docsBranch && p.githubRepo);
  const results = await Promise.allSettled(
    withDocs.map(async (p) => ({
      slug: p.slug,
      index: await getDocsIndex(p.githubRepo, p.docsBranch!),
    }))
  );
  for (const r of results) {
    if (r.status === "fulfilled" && r.value.index) {
      const idx = r.value.index;
      docsMap.set(
        r.value.slug,
        idx.sections.flatMap((s) =>
          s.pages.map((pg) => ({
            title: `${s.title}: ${pg.title}`,
            url: `${SITE_URL}${docsHref("en", r.value.slug, idx, pg.slug)}`,
          }))
        )
      );
    }
  }

  const sections: string[] = [
    "# dotsuite — Complete Product & Documentation Dossier",
    "",
    `> dotsuite (${SITE_URL}) is an open-source developer tools studio founded by Kareem (FreeRave), building ${TOTAL_PRODUCTS_COUNT} products spanning VS Code extensions, Linux/Python desktop & security utilities, AI/MCP tooling, and offline-first Android apps — downloaded 13,000+ times worldwide.`,
    "",
    `Support: ${SUPPORT_EMAIL} | GitHub: https://github.com/kareem2099 | License: Apache-2.0`,
    "",
    "---",
    "",
    "## 1. Developer Tools & VS Code Extensions",
    "",
  ];

  for (const p of products) {
    sections.push(`### ${p.translations.en.title}`);
    sections.push(`- URL: ${SITE_URL}/en/product/${p.slug}`);
    sections.push(`- Category: ${p.category}`);
    sections.push(`- Platforms: ${p.platforms ?? "Windows, macOS, Linux"}`);
    sections.push(`- License: ${p.license ?? "Apache-2.0"}`);
    sections.push(`- Price: ${p.price > 0 ? `$${p.price} USD` : "Free"}${p.hasLicense ? " (optional Pro plans)" : ""}`);
    sections.push(`- GitHub: https://github.com/${p.githubRepo}`);
    if (p.extensionId) {
      sections.push(`- VS Code Marketplace: https://marketplace.visualstudio.com/items?itemName=FreeRave.${p.extensionId}`);
      sections.push(`- Open VSX: https://open-vsx.org/extension/freerave/${p.extensionId}`);
    }
    if (p.openDesktopUrl) sections.push(`- OpenDesktop: ${p.openDesktopUrl}`);
    if (p.serviceUrl) sections.push(`- Live Web Service: ${p.serviceUrl}`);
    sections.push(`- Description: ${p.translations.en.description}`);
    if (p.keywords?.length) sections.push(`- Capabilities / Keywords: ${p.keywords.join(", ")}`);
    const docPages = docsMap.get(p.slug);
    if (docPages?.length) {
      sections.push("- Documentation pages:");
      for (const d of docPages) {
        sections.push(`  - [${d.title}](${d.url})`);
      }
    }
    sections.push("");
  }

  sections.push("---", "", "## 2. Offline-First Android Applications", "");

  for (const id of mobileAppIds) {
    const app = mobileApps[id];
    const copy = mobileAppCopy.en.apps[id];
    sections.push(`### ${app.name}`);
    sections.push(`- URL: ${SITE_URL}${mobileProductPath("en", id)}`);
    sections.push(`- Category: ${copy.category}`);
    if (app.packageId) {
      sections.push(`- Google Play: https://play.google.com/store/apps/details?id=${app.packageId}`);
    }
    if (app.repository) {
      sections.push(`- GitHub: https://github.com/${app.repository}`);
    }
    sections.push(`- Summary: ${copy.intro}`);
    sections.push("- Key Features:");
    for (const [title, desc] of copy.features) {
      sections.push(`  - **${title}**: ${desc}`);
    }
    sections.push("");
  }

  sections.push("---", "", "## 3. Comparisons & Alternatives", "");
  for (const c of comparisons) {
    sections.push(`### ${c.title}`);
    sections.push(`- URL: ${SITE_URL}/en/compare/${c.slug}`);
    sections.push(`- Summary: ${c.summary}`);
    for (const faq of c.faqs) {
      sections.push(`- Q: ${faq.q}`);
      sections.push(`  A: ${faq.a}`);
    }
    sections.push("");
  }

  sections.push("---", "", "## 4. Engineering Guides", "");
  for (const b of blogPosts) {
    sections.push(`### ${b.title}`);
    sections.push(`- URL: ${SITE_URL}/en/blog/${b.slug}`);
    sections.push(`- Published: ${b.publishedAt} | Category: ${b.category}`);
    sections.push(`- Summary: ${b.description}`);
    sections.push("");
  }

  sections.push("---", "", "## 5. Free Browser Utilities & Linux Conversion Guides", "");
  for (const t of freeTools) {
    sections.push(`### ${t.title.en}`);
    sections.push(`- URL: ${SITE_URL}/en/free-tools/${t.slug}`);
    sections.push(`- Companion Product: ${t.productName} (${SITE_URL}/en/product/${t.productSlug})`);
    sections.push(`- Summary: ${t.description.en}`);
    sections.push("");
  }
  sections.push("### Linux Offline File Conversion Guides (DotMorph)");
  for (const c of linuxConversions) {
    sections.push(`- [${c.from} → ${c.to} on Linux](${SITE_URL}/en/free-tools/linux-converter/${c.slug}): \`${c.cliCommand}\``);
  }
  sections.push("");

  return new Response(sections.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=3600",
    },
  });
}
