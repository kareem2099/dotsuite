import { blogPosts } from "@/config/blog-posts";
import { comparisons } from "@/config/comparisons";
import { SITE_URL, SITE_NAME } from "@/lib/seo";

export const revalidate = 3600;

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const items = [
    ...blogPosts.map((post) => ({
      title: post.title,
      link: `${SITE_URL}/en/blog/${post.slug}`,
      description: post.description,
      pubDate: new Date(post.publishedAt).toUTCString(),
      category: post.category,
    })),
    ...comparisons.map((guide) => ({
      title: guide.title,
      link: `${SITE_URL}/en/compare/${guide.slug}`,
      description: guide.description,
      pubDate: new Date(guide.publishedAt).toUTCString(),
      category: "Comparisons",
    })),
  ].sort((a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime());

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_NAME)} — Developer Tools, Guides &amp; Comparisons</title>
    <link>${SITE_URL}/en/blog</link>
    <description>Open-source VS Code extensions, Linux &amp; Python utilities, MCP servers, and engineering guides from DotSuite.</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml"/>
${items
  .map(
    (item) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.link)}</link>
      <guid isPermaLink="true">${escapeXml(item.link)}</guid>
      <description>${escapeXml(item.description)}</description>
      <category>${escapeXml(item.category)}</category>
      <pubDate>${item.pubDate}</pubDate>
    </item>`
  )
  .join("\n")}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=3600",
    },
  });
}
