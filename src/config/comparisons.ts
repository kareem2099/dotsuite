export interface ComparisonRow {
  feature: string;
  dotsuite: string;
  competitorA: string;
  competitorB: string;
}

export interface ComparisonGuide {
  slug: string;
  productSlug: string;
  productIsMobile?: boolean;
  productName: string;
  competitorA: string;
  competitorB: string;
  publishedAt: string;
  updatedAt: string;
  title: string;
  metaTitle: string;
  description: string;
  /** Shorter meta description (about 155 characters); falls back to description */
  metaDescription?: string;
  summary: string;
  keywords: string[];
  rows: ComparisonRow[];
  whenToChooseDotSuite: string[];
  whenToChooseAlternatives: string[];
  faqs: Array<{ q: string; a: string }>;
}

export const comparisons: ComparisonGuide[] = [
  {
    slug: "dotfetch-vs-postman",
    productSlug: "dotfetch",
    productName: "DotFetch",
    competitorA: "Postman",
    competitorB: "Thunder Client",
    publishedAt: "2026-10-15",
    updatedAt: "2026-11-28",
    title: "DotFetch vs Postman & Thunder Client (2026 Comparison)",
    metaTitle: "DotFetch vs Postman & Thunder Client (VS Code)",
    metaDescription:
      "Compare DotFetch, Postman and Thunder Client for API testing in VS Code: offline collections, scripts, tests, Git-friendly storage and pricing.",
    description:
      "Compare DotFetch, Postman, and Thunder Client for API testing in VS Code: offline collections, pre-request scripts, automated tests, Git-friendly storage, and pricing.",
    summary:
      "If you want a fast, open-source HTTP client inside VS Code with environments, JavaScript scripts, and assertions — without mandatory cloud accounts or paywalled Git sync — here is how DotFetch compares against Postman and Thunder Client.",
    keywords: [
      "DotFetch vs Postman",
      "Postman alternative VS Code",
      "Thunder Client alternative",
      "open source VS Code HTTP client",
      "offline API testing VS Code",
    ],
    rows: [
      {
        feature: "Runs natively inside VS Code",
        dotsuite: "Yes (zero context switching)",
        competitorA: "Separate Electron app (heavy) + extension",
        competitorB: "Yes",
      },
      {
        feature: "Open Source (Apache 2.0)",
        dotsuite: "100% Open Source",
        competitorA: "Closed source",
        competitorB: "Closed source",
      },
      {
        feature: "Requires Cloud Account",
        dotsuite: "No — fully local & offline",
        competitorA: "Yes (cloud sync required for most features)",
        competitorB: "Optional (paid tiers for team/Git sync)",
      },
      {
        feature: "Environments & Variables",
        dotsuite: "Included free",
        competitorA: "Included",
        competitorB: "Included (advanced sync paid)",
      },
      {
        feature: "Pre-request Scripts & Automated Tests",
        dotsuite: "Included free",
        competitorA: "Included",
        competitorB: "Limited on free tier",
      },
      {
        feature: "RAM Footprint",
        dotsuite: "Lightweight inside existing VS Code",
        competitorA: "High (standalone Electron runtime)",
        competitorB: "Lightweight",
      },
      {
        feature: "Open VSX (Cursor / VSCodium)",
        dotsuite: "Available on Marketplace & Open VSX",
        competitorA: "Limited",
        competitorB: "Marketplace only",
      },
    ],
    whenToChooseDotSuite: [
      "You want an open-source Postman alternative directly inside VS Code, Cursor, or VSCodium.",
      "You need environments, scripting, and response assertions without paying per seat or signing into a cloud account.",
      "You work with private/internal APIs and refuse to sync request collections to third-party servers.",
    ],
    whenToChooseAlternatives: [
      "Your enterprise already standardizes on Postman Flows, hosted mock servers, and Postman API governance.",
      "You specifically need Postman's standalone GUI outside of a code editor for non-developer QA teams.",
    ],
    faqs: [
      {
        q: "Can DotFetch replace Postman for daily backend and frontend development?",
        a: "Yes. DotFetch covers REST requests, environments, chained variables, pre-request scripts, and automated test assertions directly inside VS Code with zero cloud lock-in.",
      },
      {
        q: "Does DotFetch send my API keys or requests to any server?",
        a: "No. DotFetch runs locally inside your editor and only sends requests directly to the endpoints you configure.",
      },
    ],
  },
  {
    slug: "dotmorph-linux-file-converter",
    productSlug: "dotmorph",
    productName: "DotMorph",
    competitorA: "Online Converters (CloudConvert)",
    competitorB: "Manual CLI (ffmpeg / ImageMagick)",
    publishedAt: "2026-10-20",
    updatedAt: "2026-11-28",
    title: "DotMorph vs Online Converters & Manual CLI on Linux",
    metaTitle: "DotMorph vs Online Converters & CLI on Linux",
    metaDescription:
      "DotMorph vs web converters and raw ffmpeg/ImageMagick on Linux: 440+ conversions, a radial menu, Nautilus and GNOME Wayland support, fully offline.",
    description:
      "Compare DotMorph against web converters and raw ffmpeg/ImageMagick commands on Linux: 440+ conversions, radial menu UX, Nautilus integration, GNOME Wayland support, and 100% offline privacy.",
    summary:
      "Converting PDF to PNG, HEIC to JPG, MOV to MP4, or DOCX to PDF on Linux usually means memorizing CLI flags or uploading sensitive files to ad-heavy websites. DotMorph brings 440+ local conversions to a radial menu, hotkey, or Nautilus right-click.",
    keywords: [
      "best Linux file converter",
      "offline file converter Linux",
      "Nautilus right click convert",
      "PDF to PNG Linux",
      "HEIC to JPG Linux",
      "GNOME Wayland file converter",
    ],
    rows: [
      {
        feature: "Privacy (Offline Processing)",
        dotsuite: "100% local — files never leave your PC",
        competitorA: "Uploaded to third-party servers",
        competitorB: "100% local",
      },
      {
        feature: "Supported Conversions",
        dotsuite: "440+ (images, PDF, SVG, video, audio, Office)",
        competitorA: "200+ (rate & file-size limits on free plan)",
        competitorB: "Unlimited, but requires separate tools & flags",
      },
      {
        feature: "Speed & File Size Limits",
        dotsuite: "Instant local CPU speed, no size caps",
        competitorA: "Upload/download wait + strict MB limits",
        competitorB: "Instant local speed",
      },
      {
        feature: "File Manager Integration",
        dotsuite: "Nautilus right-click, hotkey & screen-edge dock",
        competitorA: "Manual browser upload",
        competitorB: "Terminal only",
      },
      {
        feature: "GNOME Wayland Support",
        dotsuite: "Built natively for GNOME Wayland",
        competitorA: "Browser-based",
        competitorB: "Terminal",
      },
      {
        feature: "Cost & License",
        dotsuite: "Free & Open Source (Apache 2.0)",
        competitorA: "Freemium / subscription",
        competitorB: "Free & Open Source",
      },
    ],
    whenToChooseDotSuite: [
      "You convert PDFs, screenshots, HEIC photos, SVGs, videos, or Office docs on Linux and want 1-second radial-menu speed.",
      "You handle confidential documents, invoices, or client media that cannot be uploaded to online converters.",
      "You love the power of local Linux tools without Googling ffmpeg/ImageMagick flags every week.",
    ],
    whenToChooseAlternatives: [
      "You are writing automated headless server CI pipelines where raw CLI scripts are preferred.",
      "You are on a locked-down Chromebook or public computer where installing local software is not possible.",
    ],
    faqs: [
      {
        q: "How many conversion formats does DotMorph support?",
        a: "DotMorph supports over 440 conversion paths across images (PNG, JPG, WebP, AVIF, HEIC, SVG), documents (PDF, DOCX, Markdown), video (MP4, MOV, GIF, WebM), and audio.",
      },
      {
        q: "Is DotMorph free for commercial and personal use?",
        a: "Yes. DotMorph is licensed under Apache 2.0 and completely free to use offline with no watermarks or daily quotas.",
      },
    ],
  },
  {
    slug: "dotaegis-vs-trufflehog",
    productSlug: "dotaegis",
    productName: "DotAegis",
    competitorA: "TruffleHog",
    competitorB: "Gitleaks",
    publishedAt: "2026-10-25",
    updatedAt: "2026-11-28",
    title: "DotAegis vs TruffleHog & Gitleaks — Secret Detection Compared",
    metaTitle: "DotAegis vs TruffleHog & Gitleaks: Secret Scanning",
    description:
      "Compare DotAegis, TruffleHog, and Gitleaks for detecting leaked API keys, tokens, and credentials with fewer false positives using AI context analysis.",
    summary:
      "Regex-only secret scanners flood teams with noisy false positives on test fixtures and placeholder keys. DotAegis combines deterministic pattern matching with AI contextual analysis to catch real credential leaks before they reach Git.",
    keywords: [
      "DotAegis vs TruffleHog",
      "Gitleaks alternative",
      "AI secret detection",
      "prevent API key leaks Git",
      "credential leak scanner Python",
    ],
    rows: [
      {
        feature: "Context-Aware AI Verification",
        dotsuite: "Yes — reduces false positives on dummy/test keys",
        competitorA: "Live API verification (online checks)",
        competitorB: "Regex & entropy rules only",
      },
      {
        feature: "Web Scanner & Instant Testing",
        dotsuite: "Yes (aegis.dotsuite.dev + Python CLI)",
        competitorA: "CLI & Enterprise SaaS",
        competitorB: "CLI & GitHub Action",
      },
      {
        feature: "Open Source",
        dotsuite: "Yes (Apache 2.0)",
        competitorA: "AGPL-3.0 / Commercial",
        competitorB: "MIT / Commercial",
      },
      {
        feature: "Ease of Setup for Solo & Small Teams",
        dotsuite: "Instant web scan or lightweight Python tool",
        competitorA: "CLI binary / Docker",
        competitorB: "CLI binary / TOML rules",
      },
    ],
    whenToChooseDotSuite: [
      "You want AI-assisted secret detection that distinguishes real production credentials from mock test strings.",
      "You want both an instant hosted scanner (aegis.dotsuite.dev) and open-source Python tooling under Apache 2.0.",
    ],
    whenToChooseAlternatives: [
      "You need deep multi-year Git history scanning across thousands of enterprise repositories with automated cloud provider verification.",
    ],
    faqs: [
      {
        q: "Does DotAegis replace pre-commit hooks?",
        a: "DotAegis works great alongside pre-commit hooks and CI checks, giving you fast AI-assisted triage on suspicious tokens and keys.",
      },
    ],
  },
  {
    slug: "dotshare-vs-buffer",
    productSlug: "dotshare",
    productName: "DotShare",
    competitorA: "Buffer",
    competitorB: "Typefully",
    publishedAt: "2026-11-01",
    updatedAt: "2026-11-28",
    title: "DotShare vs Buffer & Typefully — Developer Social Publishing & MCP",
    metaTitle: "DotShare vs Buffer & Typefully for Developers",
    metaDescription:
      "Compare DotShare, Buffer and Typefully for building in public: a VS Code extension, an MCP server for Claude Code and Cursor, and 7 platforms.",
    description:
      "Compare DotShare, Buffer, and Typefully for developer marketing and building in public: VS Code integration, MCP server for Claude Code & Cursor, and 7 platforms in one command.",
    summary:
      "Developers build in public inside their IDE and terminal — not in bloated marketing dashboards. DotShare lets you draft and publish to X, LinkedIn, Bluesky, Mastodon, Dev.to, Telegram, and Discord directly from VS Code or any AI agent via MCP.",
    keywords: [
      "DotShare vs Buffer",
      "MCP social media server",
      "publish to LinkedIn X from VS Code",
      "developer build in public tool",
      "Claude Code MCP publish",
    ],
    rows: [
      {
        feature: "Publish directly from VS Code",
        dotsuite: "Yes — native VS Code extension",
        competitorA: "Web app only",
        competitorB: "Web app only",
      },
      {
        feature: "MCP Server & AI Agent Skill",
        dotsuite: "Built-in (Claude Code, Cursor, Codex, Antigravity)",
        competitorA: "No native MCP workflow",
        competitorB: "No native MCP workflow",
      },
      {
        feature: "Developer Platforms (Dev.to, Discord, Telegram)",
        dotsuite: "All 7 platforms included (X, LinkedIn, Bluesky, Mastodon, Dev.to, Telegram, Discord)",
        competitorA: "No Dev.to / Discord / Telegram",
        competitorB: "Focused mainly on X, LinkedIn, Bluesky",
      },
      {
        feature: "Open-Source Client",
        dotsuite: "Yes (GitHub)",
        competitorA: "Closed source",
        competitorB: "Closed source",
      },
    ],
    whenToChooseDotSuite: [
      "You want your AI coding agent (Claude Code, Cursor, Antigravity) to draft release announcements from git commits and publish to 7 platforms after your approval.",
      "You publish developer updates to Dev.to, Discord, and Telegram alongside X, LinkedIn, Bluesky, and Mastodon.",
    ],
    whenToChooseAlternatives: [
      "You manage a large non-technical marketing team that needs multi-step agency approval workflows and Instagram/Pinterest visual calendars.",
    ],
    faqs: [
      {
        q: "Can DotShare publish automatically from an AI agent?",
        a: "Yes. DotShare exposes an MCP server and agent skill so AI assistants can draft, schedule, and publish posts across 7 platforms with your connected accounts.",
      },
    ],
  },
  {
    slug: "dotshredzilla-vs-hevy",
    productSlug: "dotshredzilla",
    productIsMobile: true,
    productName: "DotShredzilla",
    competitorA: "Hevy",
    competitorB: "Strong",
    publishedAt: "2026-11-10",
    updatedAt: "2026-12-08",
    title: "DotShredzilla vs Hevy & Strong — Offline-First Android Workout Tracker",
    metaTitle: "DotShredzilla vs Hevy & Strong: Android Gym Tracker",
    metaDescription:
      "DotShredzilla vs Hevy and Strong on Android: offline logging, unlimited routines, Smart Deload, lock-screen timer, muscle heatmaps, no subscription.",
    description:
      "Compare DotShredzilla, Hevy, and Strong on Android: offline-first logging, unlimited routines, Smart Deload, My Supplements, lock-screen timer, muscle heatmaps, and zero subscriptions.",
    summary:
      "Many gym trackers cap your routines at 3–4 unless you pay a monthly subscription. DotShredzilla is built for Android lifters who want unlimited routines, offline-first logging that syncs when signal returns, lock-screen set logging, Smart Deload, daily supplement tracking, and optional one-time Pro with zero recurring bills.",
    keywords: [
      "DotShredzilla vs Hevy",
      "Strong app alternative Android",
      "offline gym tracker Android",
      "free workout log Android",
      "weightlifting tracker no subscription",
    ],
    rows: [
      {
        feature: "Unlimited Routines & Sets Free",
        dotsuite: "Yes — no 3–4 routine cap",
        competitorA: "Capped at 4 routines on free tier",
        competitorB: "Capped at 3 routines on free tier",
      },
      {
        feature: "Zero Subscriptions",
        dotsuite: "Free core + optional one-time Pro or rewarded ads",
        competitorA: "Monthly / annual subscription (or high lifetime)",
        competitorB: "Monthly / annual subscription",
      },
      {
        feature: "Offline-First Gym Logging",
        dotsuite: "Yes — logs seamlessly offline & syncs automatically",
        competitorA: "Cloud-first",
        competitorB: "Local + cloud sync",
      },
      {
        feature: "Smart Deload & Daily Supplements",
        dotsuite: "Built-in (Deload planner + supplement reminders & sync)",
        competitorA: "No",
        competitorB: "No",
      },
      {
        feature: "Lock-Screen Set Logging & Rest Timer",
        dotsuite: "Built-in",
        competitorA: "Rest timer notification",
        competitorB: "Rest timer notification",
      },
      {
        feature: "Muscle Volume Heatmaps & Strength Standards",
        dotsuite: "Built-in (Pro one-time or rewarded ad hours)",
        competitorA: "Partial (Pro subscription)",
        competitorB: "Basic charts (Pro subscription)",
      },
      {
        feature: "Rest-Pause, Warm-up Plans & 5 Languages",
        dotsuite: "Built-in (EN, AR, DE, FR, RU)",
        competitorA: "Warm-up sets supported",
        competitorB: "Warm-up calculator (Pro)",
      },
      {
        feature: "Open-Source Code",
        dotsuite: "Apache 2.0 on GitHub",
        competitorA: "Closed source",
        competitorB: "Closed source",
      },
    ],
    whenToChooseDotSuite: [
      "You want unlimited workout routines, lock-screen logging, Smart Deload, and daily supplement tracking on Android without monthly subscriptions.",
      "You lift in gyms with spotty signal and want fast offline-first logging with automatic cloud sync across devices.",
    ],
    whenToChooseAlternatives: [
      "You want a social fitness feed to follow friends' workouts on both iOS and Android.",
    ],
    faqs: [
      {
        q: "Where can I download DotShredzilla?",
        a: "DotShredzilla is available directly on Google Play for Android devices.",
      },
    ],
  },
];

export function getComparison(slug: string): ComparisonGuide | undefined {
  return comparisons.find((c) => c.slug === slug);
}
