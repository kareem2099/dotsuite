export interface BlogSection {
  heading: string;
  paragraphs: string[];
  code?: { lang: string; snippet: string };
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  /** Shorter <title> for search results; falls back to title */
  metaTitle?: string;
  description: string;
  /** Shorter meta description (about 155 characters); falls back to description */
  metaDescription?: string;
  publishedAt: string;
  updatedAt: string;
  readingTimeMinutes: number;
  category: "VS Code" | "Linux & Python" | "AI & MCP" | "Security";
  tags: string[];
  relatedProductSlug: string;
  sections: BlogSection[];
}

/**
 * Canonical engineering articles hosted on dotsuite.dev.
 * When cross-posting to Dev.to or Medium, set `canonical_url` to:
 *   https://dotsuite.dev/en/blog/<slug>
 * so all SEO authority and backlinks consolidate back to dotsuite.dev.
 */
export const blogPosts: BlogPost[] = [
  {
    slug: "test-rest-apis-inside-vscode-without-postman",
    metaTitle: "Test REST APIs in VS Code Without Postman",
    metaDescription:
      "Test REST APIs, chain auth tokens across environments and run assertions inside VS Code with open-source DotFetch, with no Postman or cloud account.",
    title: "How to Test REST APIs Inside VS Code Without Postman or Cloud Accounts",
    description:
      "A practical workflow for testing REST APIs, chaining auth tokens across environments, and running response assertions directly inside VS Code using open-source DotFetch.",
    publishedAt: "2026-10-12",
    updatedAt: "2026-11-28",
    readingTimeMinutes: 5,
    category: "VS Code",
    tags: ["VS Code", "HTTP Client", "API Testing", "DotFetch", "Open Source"],
    relatedProductSlug: "dotfetch",
    sections: [
      {
        heading: "Why Switching Out of VS Code Slows Down API Development",
        paragraphs: [
          "Every time you alt-tab from your editor to a standalone API client, you lose editor context, burn hundreds of megabytes of RAM on a second Electron instance, and risk syncing staging tokens to a cloud account you never asked for.",
          "With DotFetch, your requests, environment variables, pre-request scripts, and automated tests live side-by-side with your backend routes inside VS Code, Cursor, or VSCodium.",
        ],
      },
      {
        heading: "Setting Up Local Environments and Chained Auth Tokens",
        paragraphs: [
          "Instead of copy-pasting Bearer tokens between requests after every login, define a Dev/Staging environment and capture the token automatically in a post-response script.",
        ],
        code: {
          lang: "javascript",
          snippet: `// Post-response script in DotFetch
const body = df.response.json();
df.test("Login returns 200 with access token", () => {
  df.expect(df.response.status).toBe(200);
  df.expect(body.accessToken).toBeTruthy();
});
df.env.set("AUTH_TOKEN", body.accessToken);`,
        },
      },
      {
        heading: "Zero-Friction Team Collaboration via Git",
        paragraphs: [
          "Because DotFetch does not lock collections behind a proprietary cloud workspace, you can store sanitized request definitions right in your repository and review API changes in the same Pull Request as your endpoint code.",
        ],
        bullets: [
          "Keep secrets in local-only environment overrides (never committed to Git).",
          "Run automated status, schema, and latency assertions before opening a PR.",
          "Works identically in VS Code, VSCodium, and Cursor via Open VSX.",
        ],
      },
    ],
  },
  {
    slug: "publish-release-notes-from-ai-agents-with-mcp",
    metaTitle: "Publish Release Notes from Claude Code via MCP",
    metaDescription:
      "Turn release tags into posts for X, LinkedIn, Bluesky, Mastodon, Dev.to, Telegram and Discord from Claude Code or Cursor with DotShare's MCP server.",
    title: "Publish Developer Release Notes to 7 Platforms Directly from Claude Code & Cursor via MCP",
    description:
      "Turn git release tags into tailored posts for X, LinkedIn, Bluesky, Mastodon, Dev.to, Telegram, and Discord from inside your IDE or AI coding agent using DotShare's MCP server.",
    publishedAt: "2026-10-28",
    updatedAt: "2026-11-28",
    readingTimeMinutes: 6,
    category: "AI & MCP",
    tags: ["MCP", "AI Agents", "Claude Code", "Cursor", "DotShare", "Build in Public"],
    relatedProductSlug: "dotshare",
    sections: [
      {
        heading: "The Shipping-to-Distribution Gap",
        paragraphs: [
          "Indie developers and open-source maintainers spend weeks polishing a release, tag v1.8.0, and then spend less than two minutes sharing it — because rewriting the announcement for X character limits, LinkedIn formatting, Bluesky, Mastodon, Dev.to, Telegram, and Discord is tedious.",
          "DotShare closes that gap by bringing multi-platform publishing directly into VS Code and exposing an MCP (Model Context Protocol) server that AI agents like Claude Code, Cursor, Codex, and Antigravity can call safely.",
        ],
      },
      {
        heading: "Connecting DotShare to Your AI Agent",
        paragraphs: [
          "Once you connect your social accounts in the DotSuite dashboard and configure the DotShare MCP server, you can ask your coding agent to summarize your latest git diff and draft platform-specific posts in one turn.",
        ],
        bullets: [
          "Tailor copy per platform (short punchy thread for X/Bluesky, technical breakdown for LinkedIn/Dev.to).",
          "Preview and approve drafts before publishing or scheduling.",
          "Track post status and delivery history directly from your DotSuite dashboard.",
        ],
      },
      {
        heading: "Canonical SEO Tip for Developer Blogs",
        paragraphs: [
          "When publishing long-form release deep dives to Dev.to via DotShare, always publish the original article on your own domain first and include the canonical URL. Search engines will credit your domain while you still capture Dev.to's community discovery.",
        ],
      },
    ],
  },
  {
    slug: "offline-linux-file-conversion-440-formats-wayland",
    metaTitle: "Offline File Conversion on Linux: 440+ Formats",
    title: "Offline File Conversion on Linux (GNOME Wayland): 440+ Conversions Without Uploading Private Files",
    description:
      "How DotMorph replaces fragile CLI one-liners and privacy-invading web converters with a radial menu, Nautilus integration, and screen-edge dock on Linux.",
    publishedAt: "2026-11-05",
    updatedAt: "2026-11-28",
    readingTimeMinutes: 5,
    category: "Linux & Python",
    tags: ["Linux", "GNOME", "Wayland", "Nautilus", "DotMorph", "Privacy"],
    relatedProductSlug: "dotmorph",
    sections: [
      {
        heading: "Stop Uploading Private PDFs and Photos to Random Web Converters",
        paragraphs: [
          "Contracts, ID scans, client mockups, and iPhone HEIC photos often end up on ad-supported online conversion sites simply because remembering the right ImageMagick, LibreOffice, or ffmpeg flags takes too long.",
          "DotMorph eliminates that tradeoff on Linux: select one or more files in Nautilus (or trigger the hotkey / screen-edge dock), pick the target format from a fast radial menu, and convert locally in seconds.",
        ],
      },
      {
        heading: "Everyday Workflows DotMorph Automates",
        paragraphs: [
          "DotMorph ships with over 440 conversion paths covering the formats developers, designers, and Linux desktop users touch every day:",
        ],
        bullets: [
          "Images: HEIC to JPG, SVG to PNG/PDF, PNG/JPG to WebP or AVIF.",
          "Documents: DOCX to PDF, Markdown to PDF, PDF compression, PDF to PNG pages.",
          "Media: MOV to MP4, Video to optimized GIF, audio extraction and transcoding.",
        ],
      },
    ],
  },
  {
    slug: "prevent-api-key-leaks-with-ai-secret-detection",
    metaTitle: "Prevent API Key Leaks in Git with AI Detection",
    metaDescription:
      "Why regex-only scanners cause alert fatigue, how DotAegis adds AI context to deterministic rules, and a checklist to keep secrets out of your repos.",
    title: "Preventing API Key & Credential Leaks in Git Repositories with AI Secret Detection",
    description:
      "Why regex-only scanners trigger alert fatigue, how to combine deterministic rules with AI context analysis using DotAegis, and a practical checklist to secure your repositories.",
    publishedAt: "2026-11-18",
    updatedAt: "2026-11-28",
    readingTimeMinutes: 6,
    category: "Security",
    tags: ["Security", "DevSecOps", "Secret Detection", "DotAegis", "Python"],
    relatedProductSlug: "dotaegis",
    sections: [
      {
        heading: "Why Exposed Keys Are Compromised in Under 60 Seconds",
        paragraphs: [
          "Automated bots continuously watch public GitHub push events for AWS keys, OpenAI/Gemini tokens, Stripe secrets, and database URIs. Even if you force-push a commit two minutes later, the credential should already be considered compromised.",
        ],
      },
      {
        heading: "Reducing False Positives with Contextual AI Scanning",
        paragraphs: [
          "Traditional entropy scanners flag harmless fixture hashes, i18n keys, and documentation examples — causing developers to disable the check completely. DotAegis pairs high-signal pattern detection with AI contextual scoring so you focus on real leaks.",
        ],
        bullets: [
          "Keep environment files isolated and verified with DotEnvy inside VS Code.",
          "Scan suspicious diffs or configs immediately via DotAegis before pushing.",
          "Rotate compromised keys immediately and enable secret-scanning alerts on GitHub.",
        ],
      },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
