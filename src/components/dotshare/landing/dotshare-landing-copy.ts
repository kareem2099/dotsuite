import type { PrivacyLanguage } from "@/components/privacy/privacy-language";

// Every claim on the DotShare landing page comes from the DotShare repository
// (README.md, WHATS_NEW.md, CHANGELOG.md, docs/). Prices are not written here:
// they come from /api/pricing, the same source as components/pricing/PricingTiers.

export const DOTSHARE_RELEASE = {
  version: "3.8.4",
  cliVersion: "3.2.4",
  date: "2026-12-10",
} as const;

type Item = { title: string; text: string };

export type DotShareLandingCopy = {
  metaTitle: string;
  metaDescription: string;

  eyebrow: string;
  headline: string;
  subheadline: string;
  ctaAgents: string;
  ctaVsCode: string;
  highlights: string[];
  flowLabel: string;
  flow: Item[];

  platformsEyebrow: string;
  platformsTitle: string;
  platformsSub: string;
  platformCols: { platform: string; posts: string; threads: string; images: string; scheduling: string };
  articles: string;
  coverUrl: string;

  howEyebrow: string;
  howTitle: string;
  howSub: string;
  steps: Item[];
  previewShot: { alt: string; caption: string };

  waysEyebrow: string;
  waysTitle: string;
  waysSub: string;
  ways: { agent: Item; terminal: Item; vscode: Item };
  agentPromptLabel: string;
  agentPrompt: string;
  cliShot: { alt: string; caption: string };
  vscodeShot: { alt: string; caption: string };

  trustEyebrow: string;
  trustTitle: string;
  trustSub: string;
  trust: Item[];

  cloudEyebrow: string;
  cloudTitle: string;
  cloudSub: string;
  cloud: Item[];

  newEyebrow: string;
  newTitle: string;
  newSub: string;
  newItems: Item[];
  emailShot: { alt: string; caption: string };
  dashboardShot: { alt: string; caption: string };
  whatsNewLink: string;

  catalogTitle: string;
  catalogCta: string;

  pricingEyebrow: string;
  pricingTitle: string;
  pricingSub: string;
  perMonth: string;
  yearly: string; // {price}
  tierDesc: { free: string; pro: string; max: string };
  featDirect: string;
  featScheduled: string; // {count}
  featImages: string; // {count}
  featWindow: string; // {count}
  featUnlimitedPosts: string;
  featUnlimitedImages: string;
  featVideo: string;
  featPriority: string; // {count}
  featInstant: string;
  featByok: string;
  ctaFree: string;
  ctaPaid: string;
  popular: string;
  pricingNote: string;

  installEyebrow: string;
  installTitle: string;
  installSub: string;
  installTabs: { agents: string; vscode: string; cli: string };
  installNotes: { agents: string; vscode: string; cli: string };
  marketplace: string;
  openVsx: string;
  npm: string;
  copy: string;
  copied: string;

  faqTitle: string;
  faq: { q: string; a: string }[];

  resourcesTitle: string;
  resourcesIntro: string;
  docs: string;
  changelog: string;
  source: string;
  privacy: string;
  terms: string;
  support: string;
};

const en: DotShareLandingCopy = {
  metaTitle: "DotShare — Publish from your AI agent, terminal or VS Code",
  metaDescription:
    "Draft posts for X, LinkedIn, Bluesky, Mastodon, Telegram, Discord and Dev.to from an AI agent (MCP), the terminal or VS Code. Nothing goes out until you approve the exact preview. Free and open source.",

  eyebrow: "MCP server · CLI · VS Code extension",
  headline: "Your agent writes the post. You approve the exact preview.",
  subheadline:
    "DotShare publishes to X, LinkedIn, Bluesky, Mastodon, Telegram, Discord and Dev.to from an AI agent, the terminal or VS Code. Publishing needs the ID of a preview you've seen, and any edit makes a new one.",
  ctaAgents: "Set up for AI agents",
  ctaVsCode: "Install for VS Code",
  highlights: ["Free and open source (Apache 2.0)", "7 platforms", "Keys stay on your machine", "Safe to retry"],
  flowLabel: "How a post goes out",
  flow: [
    { title: "Draft", text: "Your agent, the CLI or VS Code saves it" },
    { title: "Preview", text: "Exact text per account, limits, images, X cost" },
    { title: "You approve", text: "An edit invalidates the preview" },
    { title: "Publish", text: "Receipts and a journal, safe to retry" },
  ],

  platformsEyebrow: "Platforms",
  platformsTitle: "Native posts on seven platforms",
  platformsSub:
    "Threads where the platform has them, LinkedIn's link in the first comment, Dev.to articles, per-account versions and a saved footer for each account.",
  platformCols: { platform: "Platform", posts: "Posts", threads: "Threads", images: "Images", scheduling: "Scheduling" },
  articles: "Articles",
  coverUrl: "Cover URL",

  howEyebrow: "How it works",
  howTitle: "Nothing is published until you've seen it",
  howSub: "Draft → Preview → you approve → Publish. The same steps whether you start from an agent, the terminal or VS Code.",
  steps: [
    {
      title: "1. Draft",
      text: "Ask your agent for a post, or write it yourself. DotShare saves a draft with a version for each account, from one text or a reusable template.",
    },
    {
      title: "2. Preview",
      text: "The preview shows exactly what each account will get: the text, thread parts, character counts against the limit, images and, on X, the cost.",
    },
    {
      title: "3. Approve",
      text: "Publishing needs that preview's ID. Edit anything and the old preview no longer works, so what you approved is what goes out.",
    },
    {
      title: "4. Publish",
      text: "Every publish has a request ID and a journal on disk. If nothing was sent, publish again and DotShare sends only what's missing. Anything that may have been posted is never resent.",
    },
  ],
  previewShot: {
    alt: "A DotShare preview in an AI agent: the text for each account, character counts and the X cost",
    caption: "A preview in your agent: each account's exact text, its limit and the X cost, side by side.",
  },

  waysEyebrow: "One engine, three ways in",
  waysTitle: "The same drafts from your agent, your terminal and your editor",
  waysSub: "Start a draft in your agent, review it in VS Code and publish its saved preview. Drafts, previews and receipts are shared.",
  ways: {
    agent: {
      title: "AI agents (MCP)",
      text: "Works with Claude Code, Codex, Cursor, Antigravity and any MCP client. Setup also installs the DotShare skill, which teaches your agent native posts for each platform.",
    },
    terminal: {
      title: "Terminal (dotshare-cli)",
      text: "Named local accounts for your terminal or CI. Save a draft, preview it, then publish the saved revision with the preview ID.",
    },
    vscode: {
      title: "VS Code",
      text: "The Publishing Library edits the same drafts and templates your agent uses. The extension also writes posts with your own AI key, builds threads and publishes Dev.to articles.",
    },
  },
  agentPromptLabel: "Then ask your agent",
  agentPrompt:
    "Use DotShare to save a draft titled \"My first DotShare post\" for personal-mastodon with the text \"Hello from DotShare!\" and prepare a preview for me to review.",
  cliShot: {
    alt: "dotshare-cli in a terminal checking the connected accounts",
    caption: "dotshare-agent doctor --check-accounts checks every connected account.",
  },
  vscodeShot: {
    alt: "The DotShare Publishing Library in VS Code with a draft and its preview",
    caption: "The Publishing Library in VS Code: the same draft your agent saved, ready to preview and publish.",
  },

  trustEyebrow: "Built to be trusted",
  trustTitle: "Your keys, your approval, no double posts",
  trustSub: "DotShare is meant to be handed to an AI agent, so the safety is in the tool, not in the prompt.",
  trust: [
    {
      title: "Keys stay on your machine",
      text: "The CLI keeps credentials in your OS keyring and the extension in VS Code's SecretStorage. They never pass through tool arguments.",
    },
    {
      title: "Approval is enforced",
      text: "An agent can't publish without a preview ID, and an edited draft needs a new preview.",
    },
    {
      title: "Retries never post twice",
      text: "A request ID and an on-disk journal for every publish. Threads continue from the part that stopped.",
    },
    {
      title: "Encrypted local records",
      text: "Drafts, custom templates and receipts are encrypted with AES-256-GCM, with a key stored in your OS credential store.",
    },
  ],

  cloudEyebrow: "With DotSuite",
  cloudTitle: "Scheduling and X, handled on DotSuite",
  cloudSub:
    "Publishing directly from your machine needs no DotSuite account. Scheduling and X through DotShare's X app run on DotSuite.",
  cloud: [
    {
      title: "Schedule posts",
      text: "Scheduled posts run on DotSuite servers, so your computer doesn't need to stay on. A credential is sent to DotSuite only after you agree, over HTTPS, to your signed-in DotSuite account.",
    },
    {
      title: "X with a monthly budget",
      text: "X charges per post, so X posts through DotShare's X app go through DotSuite and count against your plan's monthly X budget. The preview shows the charge first, and you pay what X actually takes. Your own X app still works with the CLI.",
    },
  ],

  newEyebrow: "New in 3.8.4 · December 10, 2026",
  newTitle: "Know when a scheduled post fails",
  newSub: "VS Code extension 3.8.4 and dotshare-cli 3.2.4.",
  newItems: [
    {
      title: "An email when a post fails",
      text: "DotSuite tells you which platform it missed, why and what to do, with the time in your own time zone. One email per post, never more than five a day.",
    },
    {
      title: "Keys checked before they're kept",
      text: "DotSuite signs in with a synced key first. A refused key, or one for a different account, never replaces the one that works.",
    },
    {
      title: "Connection status on the dashboard",
      text: "Each connection shows its account, its last check and its last scheduled post. VS Code, your agent and doctor --check-accounts show failures too.",
    },
  ],
  emailShot: {
    alt: "The DotSuite email about a scheduled post that failed",
    caption: "The failure email: the platform, the reason and what to do.",
  },
  dashboardShot: {
    alt: "The DotShare connections card on the DotSuite dashboard",
    caption: "Connected accounts on the DotSuite dashboard, with where each key came from and when it was last checked.",
  },
  whatsNewLink: "Full changelog",

  catalogTitle: "Publishing from your AI agent",
  catalogCta: "Explore DotShare",

  pricingEyebrow: "Pricing",
  pricingTitle: "Free to publish. Pay only for DotSuite's cloud.",
  pricingSub:
    "The extension, the CLI and the MCP server are free and open source. Paid plans add more scheduled posts, faster scheduling and more on DotSuite.",
  perMonth: "/month",
  yearly: "or {price} a year (2 months free)",
  tierDesc: {
    free: "Publish directly and try scheduling",
    pro: "For people who schedule every day",
    max: "Instant scheduling and your own key",
  },
  featDirect: "Direct publishing with your own accounts",
  featScheduled: "{count} scheduled posts / month",
  featImages: "{count} scheduled posts with images / month",
  featWindow: "{count}-minute scheduling window",
  featUnlimitedPosts: "Unlimited scheduled posts",
  featUnlimitedImages: "Unlimited posts with images",
  featVideo: "Video posts",
  featPriority: "{count}-minute priority scheduling",
  featInstant: "Exact-time scheduling",
  featByok: "Bring-your-own-key support",
  ctaFree: "Get started",
  ctaPaid: "Choose a plan",
  popular: "Most popular",
  pricingNote: "Prices in USD. Pay monthly or yearly, as a subscription or once, from your DotSuite dashboard.",

  installEyebrow: "Install",
  installTitle: "Up and running in a few commands",
  installSub: "Pick where you want to start. Everything you set up is shared with the others.",
  installTabs: { agents: "AI agents", vscode: "VS Code", cli: "Terminal" },
  installNotes: {
    agents:
      "Needs Node.js 22.12+ and an unlocked OS credential store. Use codex, cursor, antigravity or generic instead of claude. Prefer not to install? npx -y dotshare-cli starts the MCP server.",
    vscode:
      "Or search DotShare in the Extensions view. Requires VS Code 1.90 or later. On Open VSX for VSCodium, Cursor and Windsurf.",
    cli: "Save a draft, preview it, then publish the saved revision with the preview ID.",
  },
  marketplace: "VS Code Marketplace",
  openVsx: "Open VSX",
  npm: "npm",
  copy: "Copy",
  copied: "Copied",

  faqTitle: "Questions",
  faq: [
    {
      q: "Is DotShare free?",
      a: "Yes. DotShare is open source under Apache 2.0, and publishing directly with your own accounts and AI keys is free. Only DotSuite cloud services, such as higher scheduling limits, are paid.",
    },
    {
      q: "Which AI agents does it work with?",
      a: "Claude Code, Codex, Cursor, Antigravity and any MCP client. dotshare-agent setup connects the MCP server and installs the DotShare skill for your agent.",
    },
    {
      q: "Where are my keys stored?",
      a: "On your machine: the CLI and MCP server use your OS keyring, and the VS Code extension uses VS Code's encrypted SecretStorage. A credential reaches DotSuite only if you choose to schedule with it, after you agree.",
    },
    {
      q: "What happens if a publish fails?",
      a: "If DotShare can prove nothing was sent, the draft is marked Failed with the reason, and publishing again sends only what's missing. If a post may have gone out, it's never resent automatically.",
    },
    {
      q: "Can I schedule posts for later?",
      a: "Yes, with a free DotSuite account. Scheduled posts run on DotSuite servers, and you get an email if one fails.",
    },
    {
      q: "Does it work in VSCodium, Cursor or Windsurf?",
      a: "Yes. Install it from Open VSX (freerave.dotshare).",
    },
  ],

  resourcesTitle: "Docs, source and legal",
  resourcesIntro: "Guides for agents and the CLI, the full changelog, and how DotShare handles your data.",
  docs: "Documentation",
  changelog: "Changelog",
  source: "Source on GitHub",
  privacy: "DotShare privacy policy",
  terms: "Terms of service",
  support: "Support",
};

const ar: DotShareLandingCopy = {
  metaTitle: "DotShare — انشر من الـ AI agent أو الطرفية أو VS Code",
  metaDescription:
    "اكتب منشورات لـ X وLinkedIn وBluesky وMastodon وTelegram وDiscord وDev.to من AI agent عبر MCP أو من الطرفية أو VS Code. لا يُنشر شيء قبل أن توافق على المعاينة نفسها. مجاني ومفتوح المصدر.",

  eyebrow: "خادم MCP · سطر أوامر · إضافة VS Code",
  headline: "الـ agent يكتب المنشور، وأنت توافق على المعاينة نفسها.",
  subheadline:
    "DotShare ينشر على X وLinkedIn وBluesky وMastodon وTelegram وDiscord وDev.to من AI agent أو من الطرفية أو من VS Code. النشر يحتاج معرّف معاينة رأيتها بنفسك، وأي تعديل يُنشئ معاينة جديدة.",
  ctaAgents: "إعداد للـ AI agents",
  ctaVsCode: "تثبيت في VS Code",
  highlights: ["مجاني ومفتوح المصدر (Apache 2.0)", "7 منصات", "مفاتيحك تبقى على جهازك", "إعادة المحاولة آمنة"],
  flowLabel: "كيف يخرج المنشور",
  flow: [
    { title: "مسودة", text: "يحفظها الـ agent أو سطر الأوامر أو VS Code" },
    { title: "معاينة", text: "النص لكل حساب، الحدود، الصور، وتكلفة X" },
    { title: "موافقتك", text: "أي تعديل يُلغي المعاينة" },
    { title: "نشر", text: "إيصالات وسجل، وإعادة محاولة آمنة" },
  ],

  platformsEyebrow: "المنصات",
  platformsTitle: "منشورات أصلية على سبع منصات",
  platformsSub:
    "سلاسل حيث تدعمها المنصة، ورابط LinkedIn في أول تعليق، ومقالات Dev.to، ونسخة لكل حساب، وتذييل محفوظ لكل حساب.",
  platformCols: { platform: "المنصة", posts: "منشورات", threads: "سلاسل", images: "صور", scheduling: "جدولة" },
  articles: "مقالات",
  coverUrl: "رابط الغلاف",

  howEyebrow: "كيف يعمل",
  howTitle: "لا يُنشر شيء قبل أن تراه",
  howSub: "مسودة ← معاينة ← موافقتك ← نشر. نفس الخطوات سواء بدأت من الـ agent أو الطرفية أو VS Code.",
  steps: [
    {
      title: "1. مسودة",
      text: "اطلب من الـ agent منشورًا أو اكتبه بنفسك. يحفظ DotShare مسودة بنسخة لكل حساب، من نص واحد أو من قالب قابل لإعادة الاستخدام.",
    },
    {
      title: "2. معاينة",
      text: "تعرض المعاينة بالضبط ما سيصل لكل حساب: النص، وأجزاء السلسلة، وعدد الأحرف مقابل الحد، والصور، وعلى X التكلفة.",
    },
    {
      title: "3. موافقة",
      text: "النشر يحتاج معرّف تلك المعاينة. عدّل أي شيء وتتوقف المعاينة القديمة، فما وافقت عليه هو ما يُنشر.",
    },
    {
      title: "4. نشر",
      text: "لكل عملية نشر معرّف طلب وسجل على القرص. إذا لم يُرسل شيء، انشر مرة أخرى ويرسل DotShare الناقص فقط. وما قد يكون نُشر لا يُعاد إرساله أبدًا.",
    },
  ],
  previewShot: {
    alt: "معاينة DotShare داخل AI agent: النص لكل حساب وعدد الأحرف وتكلفة X",
    caption: "معاينة داخل الـ agent: نص كل حساب وحده وتكلفة X جنبًا إلى جنب.",
  },

  waysEyebrow: "محرك واحد وثلاث طرق",
  waysTitle: "نفس المسودات من الـ agent والطرفية والمحرر",
  waysSub: "ابدأ مسودة في الـ agent، وراجعها في VS Code، وانشر معاينتها المحفوظة. المسودات والمعاينات والإيصالات مشتركة.",
  ways: {
    agent: {
      title: "AI agents عبر MCP",
      text: "يعمل مع Claude Code وCodex وCursor وAntigravity وأي عميل MCP. الإعداد يثبّت أيضًا مهارة DotShare التي تعلّم الـ agent كتابة منشور مناسب لكل منصة.",
    },
    terminal: {
      title: "الطرفية (dotshare-cli)",
      text: "حسابات محلية بأسماء للطرفية أو CI. احفظ مسودة، وعاينها، ثم انشر النسخة المحفوظة بمعرّف المعاينة.",
    },
    vscode: {
      title: "VS Code",
      text: "مكتبة النشر تعدّل نفس المسودات والقوالب التي يستخدمها الـ agent. والإضافة تكتب أيضًا منشورات بمفتاح الذكاء الاصطناعي الخاص بك، وتبني السلاسل، وتنشر مقالات Dev.to.",
    },
  },
  agentPromptLabel: "ثم اطلب من الـ agent",
  agentPrompt:
    "Use DotShare to save a draft titled \"My first DotShare post\" for personal-mastodon with the text \"Hello from DotShare!\" and prepare a preview for me to review.",
  cliShot: {
    alt: "dotshare-cli في الطرفية يفحص الحسابات المتصلة",
    caption: "الأمر dotshare-agent doctor --check-accounts يفحص كل حساب متصل.",
  },
  vscodeShot: {
    alt: "مكتبة النشر في DotShare داخل VS Code مع مسودة ومعاينتها",
    caption: "مكتبة النشر في VS Code: نفس المسودة التي حفظها الـ agent، جاهزة للمعاينة والنشر.",
  },

  trustEyebrow: "مصمم ليُوثق به",
  trustTitle: "مفاتيحك، وموافقتك، وبلا نشر مكرر",
  trustSub: "DotShare مصمم ليُسلَّم لـ AI agent، لذلك الأمان داخل الأداة نفسها وليس في التعليمات.",
  trust: [
    {
      title: "المفاتيح على جهازك",
      text: "سطر الأوامر يحفظ بيانات الدخول في مخزن مفاتيح النظام، والإضافة في SecretStorage الخاص بـ VS Code. ولا تمر أبدًا عبر معاملات الأدوات.",
    },
    {
      title: "الموافقة إلزامية",
      text: "لا يستطيع الـ agent النشر بدون معرّف معاينة، والمسودة المعدّلة تحتاج معاينة جديدة.",
    },
    {
      title: "إعادة المحاولة لا تنشر مرتين",
      text: "معرّف طلب وسجل على القرص لكل عملية نشر. والسلاسل تكمل من الجزء الذي توقفت عنده.",
    },
    {
      title: "سجلات محلية مشفرة",
      text: "المسودات والقوالب الخاصة والإيصالات مشفرة بـ AES-256-GCM، بمفتاح محفوظ في مخزن بيانات الدخول في نظامك.",
    },
  ],

  cloudEyebrow: "مع DotSuite",
  cloudTitle: "الجدولة وX تتم على DotSuite",
  cloudSub: "النشر المباشر من جهازك لا يحتاج حساب DotSuite. الجدولة والنشر على X عبر تطبيق DotShare يعملان على DotSuite.",
  cloud: [
    {
      title: "جدولة المنشورات",
      text: "المنشورات المجدولة تعمل على خوادم DotSuite، فلا يلزم أن يبقى جهازك مفتوحًا. لا تُرسل أي بيانات دخول إلى DotSuite إلا بعد موافقتك، عبر HTTPS، إلى حسابك المسجّل.",
    },
    {
      title: "X بميزانية شهرية",
      text: "X يحاسب على كل منشور، لذلك منشورات X عبر تطبيق DotShare تمر عبر DotSuite وتُخصم من ميزانية X الشهرية في خطتك. المعاينة تعرض التكلفة أولًا، وتدفع ما يخصمه X فعلًا. ويظل تطبيق X الخاص بك يعمل مع سطر الأوامر.",
    },
  ],

  newEyebrow: "الجديد في 3.8.4 · 10 ديسمبر 2026",
  newTitle: "اعرف متى يفشل منشور مجدول",
  newSub: "إضافة VS Code 3.8.4 وdotshare-cli 3.2.4.",
  newItems: [
    {
      title: "بريد عند فشل منشور",
      text: "يخبرك DotSuite بالمنصة التي فاتته، والسبب، وما يجب فعله، بالوقت في منطقتك الزمنية. رسالة واحدة لكل منشور، وبحد أقصى خمس رسائل في اليوم.",
    },
    {
      title: "المفاتيح تُفحص قبل حفظها",
      text: "يسجّل DotSuite الدخول بالمفتاح المُزامن أولًا. المفتاح المرفوض أو التابع لحساب آخر لا يحل أبدًا محل المفتاح الذي يعمل.",
    },
    {
      title: "حالة الاتصال في لوحة التحكم",
      text: "كل اتصال يعرض حسابه وآخر فحص وآخر منشور مجدول. ويعرض VS Code والـ agent والأمر doctor --check-accounts حالات الفشل أيضًا.",
    },
  ],
  emailShot: {
    alt: "رسالة DotSuite عن منشور مجدول فشل",
    caption: "رسالة الفشل: المنصة والسبب وما يجب فعله.",
  },
  dashboardShot: {
    alt: "بطاقة اتصالات DotShare في لوحة تحكم DotSuite",
    caption: "الحسابات المتصلة في لوحة DotSuite، مع مصدر كل مفتاح وآخر مرة تم فحصه.",
  },
  whatsNewLink: "سجل التغييرات كاملًا",

  catalogTitle: "النشر من الـ AI agent",
  catalogCta: "استكشف DotShare",

  pricingEyebrow: "الأسعار",
  pricingTitle: "النشر مجاني. تدفع فقط مقابل سحابة DotSuite.",
  pricingSub:
    "الإضافة وسطر الأوامر وخادم MCP مجانية ومفتوحة المصدر. الخطط المدفوعة تضيف منشورات مجدولة أكثر وجدولة أسرع ومزايا أخرى على DotSuite.",
  perMonth: "/شهريًا",
  yearly: "أو {price} سنويًا (شهران مجانًا)",
  tierDesc: {
    free: "انشر مباشرة وجرّب الجدولة",
    pro: "لمن يجدول كل يوم",
    max: "جدولة فورية ومفتاحك الخاص",
  },
  featDirect: "نشر مباشر بحساباتك",
  featScheduled: "{count} منشور مجدول شهريًا",
  featImages: "{count} منشور مجدول بالصور شهريًا",
  featWindow: "نافذة جدولة {count} دقيقة",
  featUnlimitedPosts: "منشورات مجدولة بلا حد",
  featUnlimitedImages: "منشورات بالصور بلا حد",
  featVideo: "منشورات فيديو",
  featPriority: "جدولة بأولوية كل {count} دقائق",
  featInstant: "جدولة في الوقت المحدد بالضبط",
  featByok: "دعم استخدام مفتاحك الخاص",
  ctaFree: "ابدأ الآن",
  ctaPaid: "اختر خطة",
  popular: "الأكثر اختيارًا",
  pricingNote: "الأسعار بالدولار الأمريكي. ادفع شهريًا أو سنويًا، كاشتراك أو مرة واحدة، من لوحة تحكم DotSuite.",

  installEyebrow: "التثبيت",
  installTitle: "جاهز في بضعة أوامر",
  installSub: "اختر من أين تبدأ. كل ما تعدّه مشترك بين الطرق الثلاث.",
  installTabs: { agents: "AI agents", vscode: "VS Code", cli: "الطرفية" },
  installNotes: {
    agents:
      "يحتاج Node.js 22.12+ ومخزن بيانات دخول مفتوح في النظام. استخدم codex أو cursor أو antigravity أو generic بدل claude. لا تريد التثبيت؟ الأمر npx -y dotshare-cli يشغّل خادم MCP مباشرة.",
    vscode: "أو ابحث عن DotShare في نافذة الإضافات. يتطلب VS Code 1.90 أو أحدث. ومتاح على Open VSX لـ VSCodium وCursor وWindsurf.",
    cli: "احفظ مسودة، وعاينها، ثم انشر النسخة المحفوظة بمعرّف المعاينة.",
  },
  marketplace: "VS Code Marketplace",
  openVsx: "Open VSX",
  npm: "npm",
  copy: "نسخ",
  copied: "تم النسخ",

  faqTitle: "أسئلة",
  faq: [
    {
      q: "هل DotShare مجاني؟",
      a: "نعم. DotShare مفتوح المصدر برخصة Apache 2.0، والنشر المباشر بحساباتك ومفاتيح الذكاء الاصطناعي الخاصة بك مجاني. فقط خدمات DotSuite السحابية، مثل حدود الجدولة الأعلى، مدفوعة.",
    },
    {
      q: "مع أي AI agents يعمل؟",
      a: "Claude Code وCodex وCursor وAntigravity وأي عميل MCP. الأمر dotshare-agent setup يوصل خادم MCP ويثبّت مهارة DotShare للـ agent.",
    },
    {
      q: "أين تُحفظ مفاتيحي؟",
      a: "على جهازك: سطر الأوامر وخادم MCP يستخدمان مخزن مفاتيح النظام، وإضافة VS Code تستخدم SecretStorage المشفر. لا تصل أي بيانات دخول إلى DotSuite إلا إذا اخترت الجدولة بها، وبعد موافقتك.",
    },
    {
      q: "ماذا يحدث إذا فشل النشر؟",
      a: "إذا استطاع DotShare إثبات أن شيئًا لم يُرسل، تُعلَّم المسودة بأنها فشلت مع السبب، والنشر مرة أخرى يرسل الناقص فقط. وإذا كان المنشور ربما خرج، فلا يُعاد إرساله تلقائيًا أبدًا.",
    },
    {
      q: "هل أستطيع جدولة المنشورات؟",
      a: "نعم، بحساب DotSuite مجاني. المنشورات المجدولة تعمل على خوادم DotSuite، وتصلك رسالة إذا فشل أحدها.",
    },
    {
      q: "هل يعمل في VSCodium أو Cursor أو Windsurf؟",
      a: "نعم. ثبّته من Open VSX باسم freerave.dotshare.",
    },
  ],

  resourcesTitle: "التوثيق والمصدر والشروط",
  resourcesIntro: "أدلة للـ agents وسطر الأوامر، وسجل التغييرات كاملًا، وكيف يتعامل DotShare مع بياناتك.",
  docs: "التوثيق",
  changelog: "سجل التغييرات",
  source: "الكود المصدري على GitHub",
  privacy: "سياسة خصوصية DotShare",
  terms: "شروط الخدمة",
  support: "الدعم",
};

const de: DotShareLandingCopy = {
  metaTitle: "DotShare — Veröffentlichen aus KI-Agent, Terminal oder VS Code",
  metaDescription:
    "Beiträge für X, LinkedIn, Bluesky, Mastodon, Telegram, Discord und Dev.to aus einem KI-Agenten (MCP), dem Terminal oder VS Code. Nichts geht raus, bevor du die genaue Vorschau freigibst. Kostenlos und Open Source.",

  eyebrow: "MCP-Server · CLI · VS-Code-Erweiterung",
  headline: "Dein Agent schreibt den Beitrag. Du gibst die genaue Vorschau frei.",
  subheadline:
    "DotShare veröffentlicht auf X, LinkedIn, Bluesky, Mastodon, Telegram, Discord und Dev.to aus einem KI-Agenten, dem Terminal oder VS Code. Zum Veröffentlichen braucht es die ID einer Vorschau, die du gesehen hast, und jede Änderung erzeugt eine neue.",
  ctaAgents: "Für KI-Agenten einrichten",
  ctaVsCode: "In VS Code installieren",
  highlights: ["Kostenlos und Open Source (Apache 2.0)", "7 Plattformen", "Schlüssel bleiben auf deinem Rechner", "Sicher wiederholbar"],
  flowLabel: "So geht ein Beitrag raus",
  flow: [
    { title: "Entwurf", text: "Gespeichert von Agent, CLI oder VS Code" },
    { title: "Vorschau", text: "Genauer Text pro Konto, Limits, Bilder, X-Kosten" },
    { title: "Freigabe", text: "Eine Änderung macht die Vorschau ungültig" },
    { title: "Veröffentlichen", text: "Belege und Journal, sicher wiederholbar" },
  ],

  platformsEyebrow: "Plattformen",
  platformsTitle: "Native Beiträge auf sieben Plattformen",
  platformsSub:
    "Threads, wo die Plattform sie kennt, der Link bei LinkedIn im ersten Kommentar, Dev.to-Artikel, Versionen pro Konto und eine gespeicherte Signatur pro Konto.",
  platformCols: { platform: "Plattform", posts: "Beiträge", threads: "Threads", images: "Bilder", scheduling: "Planung" },
  articles: "Artikel",
  coverUrl: "Cover-URL",

  howEyebrow: "So funktioniert es",
  howTitle: "Nichts wird veröffentlicht, bevor du es gesehen hast",
  howSub: "Entwurf → Vorschau → Freigabe → Veröffentlichen. Dieselben Schritte, ob du im Agenten, im Terminal oder in VS Code beginnst.",
  steps: [
    {
      title: "1. Entwurf",
      text: "Bitte deinen Agenten um einen Beitrag oder schreib ihn selbst. DotShare speichert einen Entwurf mit einer Version pro Konto, aus einem Text oder einer wiederverwendbaren Vorlage.",
    },
    {
      title: "2. Vorschau",
      text: "Die Vorschau zeigt genau, was jedes Konto bekommt: den Text, Thread-Teile, Zeichen im Verhältnis zum Limit, Bilder und bei X die Kosten.",
    },
    {
      title: "3. Freigabe",
      text: "Zum Veröffentlichen braucht es die ID dieser Vorschau. Änderst du etwas, gilt die alte Vorschau nicht mehr. Was du freigegeben hast, geht raus.",
    },
    {
      title: "4. Veröffentlichen",
      text: "Jede Veröffentlichung hat eine Request-ID und ein Journal auf der Festplatte. Wurde nichts gesendet, veröffentlichst du erneut und DotShare sendet nur, was fehlt. Was schon gepostet sein könnte, wird nie erneut gesendet.",
    },
  ],
  previewShot: {
    alt: "Eine DotShare-Vorschau in einem KI-Agenten: Text pro Konto, Zeichenzahl und X-Kosten",
    caption: "Eine Vorschau im Agenten: der genaue Text pro Konto, sein Limit und die X-Kosten nebeneinander.",
  },

  waysEyebrow: "Eine Engine, drei Wege",
  waysTitle: "Dieselben Entwürfe aus Agent, Terminal und Editor",
  waysSub: "Beginne einen Entwurf im Agenten, prüfe ihn in VS Code und veröffentliche die gespeicherte Vorschau. Entwürfe, Vorschauen und Belege sind geteilt.",
  ways: {
    agent: {
      title: "KI-Agenten (MCP)",
      text: "Funktioniert mit Claude Code, Codex, Cursor, Antigravity und jedem MCP-Client. Die Einrichtung installiert auch den DotShare-Skill, der deinem Agenten native Beiträge für jede Plattform beibringt.",
    },
    terminal: {
      title: "Terminal (dotshare-cli)",
      text: "Benannte lokale Konten für Terminal oder CI. Entwurf speichern, Vorschau ansehen, dann die gespeicherte Revision mit der Vorschau-ID veröffentlichen.",
    },
    vscode: {
      title: "VS Code",
      text: "Die Publishing Library bearbeitet dieselben Entwürfe und Vorlagen wie dein Agent. Die Erweiterung schreibt außerdem Beiträge mit deinem eigenen KI-Schlüssel, baut Threads und veröffentlicht Dev.to-Artikel.",
    },
  },
  agentPromptLabel: "Dann frag deinen Agenten",
  agentPrompt:
    "Use DotShare to save a draft titled \"My first DotShare post\" for personal-mastodon with the text \"Hello from DotShare!\" and prepare a preview for me to review.",
  cliShot: {
    alt: "dotshare-cli im Terminal prüft die verbundenen Konten",
    caption: "dotshare-agent doctor --check-accounts prüft jedes verbundene Konto.",
  },
  vscodeShot: {
    alt: "Die DotShare Publishing Library in VS Code mit einem Entwurf und seiner Vorschau",
    caption: "Die Publishing Library in VS Code: derselbe Entwurf, den dein Agent gespeichert hat, bereit für Vorschau und Veröffentlichung.",
  },

  trustEyebrow: "Gebaut für Vertrauen",
  trustTitle: "Deine Schlüssel, deine Freigabe, keine Doppelposts",
  trustSub: "DotShare ist dafür gemacht, einem KI-Agenten übergeben zu werden. Die Sicherheit steckt im Tool, nicht im Prompt.",
  trust: [
    {
      title: "Schlüssel bleiben lokal",
      text: "Die CLI speichert Zugangsdaten im Schlüsselbund des Betriebssystems, die Erweiterung im SecretStorage von VS Code. Sie laufen nie über Tool-Argumente.",
    },
    {
      title: "Freigabe ist Pflicht",
      text: "Ein Agent kann ohne Vorschau-ID nicht veröffentlichen, und ein geänderter Entwurf braucht eine neue Vorschau.",
    },
    {
      title: "Wiederholen postet nie doppelt",
      text: "Eine Request-ID und ein Journal auf der Festplatte für jede Veröffentlichung. Threads machen beim abgebrochenen Teil weiter.",
    },
    {
      title: "Verschlüsselte lokale Daten",
      text: "Entwürfe, eigene Vorlagen und Belege sind mit AES-256-GCM verschlüsselt, mit einem Schlüssel im Anmeldedatenspeicher deines Systems.",
    },
  ],

  cloudEyebrow: "Mit DotSuite",
  cloudTitle: "Planung und X laufen über DotSuite",
  cloudSub:
    "Direktes Veröffentlichen von deinem Rechner braucht kein DotSuite-Konto. Geplante Beiträge und X über die X-App von DotShare laufen auf DotSuite.",
  cloud: [
    {
      title: "Beiträge planen",
      text: "Geplante Beiträge laufen auf DotSuite-Servern, dein Rechner muss nicht anbleiben. Zugangsdaten gehen erst nach deiner Zustimmung an DotSuite, über HTTPS, an dein angemeldetes Konto.",
    },
    {
      title: "X mit Monatsbudget",
      text: "X berechnet pro Beitrag, daher laufen X-Beiträge über die X-App von DotShare über DotSuite und zählen gegen das monatliche X-Budget deines Plans. Die Vorschau zeigt die Kosten vorher, und du zahlst, was X tatsächlich abbucht. Deine eigene X-App funktioniert weiter mit der CLI.",
    },
  ],

  newEyebrow: "Neu in 3.8.4 · 10. Dezember 2026",
  newTitle: "Erfahre, wenn ein geplanter Beitrag fehlschlägt",
  newSub: "VS-Code-Erweiterung 3.8.4 und dotshare-cli 3.2.4.",
  newItems: [
    {
      title: "Eine E-Mail bei Fehlschlag",
      text: "DotSuite sagt dir, welche Plattform verpasst wurde, warum und was zu tun ist, mit der Uhrzeit in deiner Zeitzone. Eine E-Mail pro Beitrag, höchstens fünf am Tag.",
    },
    {
      title: "Schlüssel werden vorher geprüft",
      text: "DotSuite meldet sich zuerst mit einem synchronisierten Schlüssel an. Ein abgelehnter Schlüssel oder einer für ein anderes Konto ersetzt nie den, der funktioniert.",
    },
    {
      title: "Verbindungsstatus im Dashboard",
      text: "Jede Verbindung zeigt ihr Konto, die letzte Prüfung und den letzten geplanten Beitrag. VS Code, dein Agent und doctor --check-accounts zeigen Fehler ebenfalls.",
    },
  ],
  emailShot: {
    alt: "Die DotSuite-E-Mail zu einem fehlgeschlagenen geplanten Beitrag",
    caption: "Die Fehler-E-Mail: Plattform, Grund und was zu tun ist.",
  },
  dashboardShot: {
    alt: "Die DotShare-Verbindungskarte im DotSuite-Dashboard",
    caption: "Verbundene Konten im DotSuite-Dashboard, mit der Herkunft jedes Schlüssels und seiner letzten Prüfung.",
  },
  whatsNewLink: "Vollständiges Changelog",

  catalogTitle: "Veröffentlichen aus deinem KI-Agenten",
  catalogCta: "DotShare entdecken",

  pricingEyebrow: "Preise",
  pricingTitle: "Veröffentlichen ist kostenlos. Du zahlst nur für die DotSuite-Cloud.",
  pricingSub:
    "Erweiterung, CLI und MCP-Server sind kostenlos und Open Source. Bezahlte Pläne bringen mehr geplante Beiträge, schnellere Planung und mehr auf DotSuite.",
  perMonth: "/Monat",
  yearly: "oder {price} pro Jahr (2 Monate gratis)",
  tierDesc: {
    free: "Direkt veröffentlichen und Planung testen",
    pro: "Für alle, die täglich planen",
    max: "Sofortige Planung und eigener Schlüssel",
  },
  featDirect: "Direktes Veröffentlichen mit deinen Konten",
  featScheduled: "{count} geplante Beiträge / Monat",
  featImages: "{count} geplante Beiträge mit Bildern / Monat",
  featWindow: "{count}-Minuten-Planungsfenster",
  featUnlimitedPosts: "Unbegrenzt geplante Beiträge",
  featUnlimitedImages: "Unbegrenzt Beiträge mit Bildern",
  featVideo: "Video-Beiträge",
  featPriority: "{count}-Minuten-Prioritätsplanung",
  featInstant: "Planung auf die genaue Uhrzeit",
  featByok: "Unterstützung für eigene Schlüssel",
  ctaFree: "Loslegen",
  ctaPaid: "Plan wählen",
  popular: "Am beliebtesten",
  pricingNote: "Preise in USD. Monatlich oder jährlich, als Abo oder einmalig, in deinem DotSuite-Dashboard.",

  installEyebrow: "Installation",
  installTitle: "In wenigen Befehlen startklar",
  installSub: "Wähle, wo du anfängst. Alles, was du einrichtest, teilen sich alle drei Wege.",
  installTabs: { agents: "KI-Agenten", vscode: "VS Code", cli: "Terminal" },
  installNotes: {
    agents:
      "Benötigt Node.js 22.12+ und einen entsperrten Anmeldedatenspeicher. Statt claude geht auch codex, cursor, antigravity oder generic. Ohne Installation: npx -y dotshare-cli startet den MCP-Server.",
    vscode: "Oder such in der Erweiterungsansicht nach DotShare. Benötigt VS Code 1.90 oder neuer. Auf Open VSX für VSCodium, Cursor und Windsurf.",
    cli: "Entwurf speichern, Vorschau ansehen, dann die gespeicherte Revision mit der Vorschau-ID veröffentlichen.",
  },
  marketplace: "VS Code Marketplace",
  openVsx: "Open VSX",
  npm: "npm",
  copy: "Kopieren",
  copied: "Kopiert",

  faqTitle: "Fragen",
  faq: [
    {
      q: "Ist DotShare kostenlos?",
      a: "Ja. DotShare ist Open Source unter Apache 2.0, und direktes Veröffentlichen mit deinen eigenen Konten und KI-Schlüsseln ist kostenlos. Nur DotSuite-Cloud-Dienste wie höhere Planungslimits kosten Geld.",
    },
    {
      q: "Mit welchen KI-Agenten funktioniert es?",
      a: "Claude Code, Codex, Cursor, Antigravity und jeder MCP-Client. dotshare-agent setup verbindet den MCP-Server und installiert den DotShare-Skill für deinen Agenten.",
    },
    {
      q: "Wo werden meine Schlüssel gespeichert?",
      a: "Auf deinem Rechner: CLI und MCP-Server nutzen den Schlüsselbund des Systems, die VS-Code-Erweiterung den verschlüsselten SecretStorage. Zugangsdaten erreichen DotSuite nur, wenn du damit planen willst, und erst nach deiner Zustimmung.",
    },
    {
      q: "Was passiert, wenn eine Veröffentlichung fehlschlägt?",
      a: "Kann DotShare beweisen, dass nichts gesendet wurde, wird der Entwurf mit Grund als fehlgeschlagen markiert, und erneutes Veröffentlichen sendet nur, was fehlt. Könnte ein Beitrag rausgegangen sein, wird er nie automatisch erneut gesendet.",
    },
    {
      q: "Kann ich Beiträge planen?",
      a: "Ja, mit einem kostenlosen DotSuite-Konto. Geplante Beiträge laufen auf DotSuite-Servern, und du bekommst eine E-Mail, wenn einer fehlschlägt.",
    },
    {
      q: "Funktioniert es in VSCodium, Cursor oder Windsurf?",
      a: "Ja. Installiere es über Open VSX (freerave.dotshare).",
    },
  ],

  resourcesTitle: "Doku, Quellcode und Rechtliches",
  resourcesIntro: "Anleitungen für Agenten und die CLI, das vollständige Changelog und wie DotShare mit deinen Daten umgeht.",
  docs: "Dokumentation",
  changelog: "Changelog",
  source: "Quellcode auf GitHub",
  privacy: "DotShare-Datenschutzerklärung",
  terms: "Nutzungsbedingungen",
  support: "Support",
};

const fr: DotShareLandingCopy = {
  metaTitle: "DotShare — Publiez depuis votre agent IA, le terminal ou VS Code",
  metaDescription:
    "Rédigez des publications pour X, LinkedIn, Bluesky, Mastodon, Telegram, Discord et Dev.to depuis un agent IA (MCP), le terminal ou VS Code. Rien ne part avant que vous approuviez l'aperçu exact. Gratuit et open source.",

  eyebrow: "Serveur MCP · CLI · Extension VS Code",
  headline: "Votre agent rédige. Vous approuvez l'aperçu exact.",
  subheadline:
    "DotShare publie sur X, LinkedIn, Bluesky, Mastodon, Telegram, Discord et Dev.to depuis un agent IA, le terminal ou VS Code. Publier exige l'identifiant d'un aperçu que vous avez vu, et toute modification en crée un nouveau.",
  ctaAgents: "Configurer pour les agents IA",
  ctaVsCode: "Installer dans VS Code",
  highlights: ["Gratuit et open source (Apache 2.0)", "7 plateformes", "Vos clés restent sur votre machine", "Relance sans risque"],
  flowLabel: "Comment part une publication",
  flow: [
    { title: "Brouillon", text: "Enregistré par l'agent, la CLI ou VS Code" },
    { title: "Aperçu", text: "Texte exact par compte, limites, images, coût X" },
    { title: "Votre accord", text: "Une modification invalide l'aperçu" },
    { title: "Publication", text: "Reçus et journal, relance sans risque" },
  ],

  platformsEyebrow: "Plateformes",
  platformsTitle: "Des publications natives sur sept plateformes",
  platformsSub:
    "Des fils là où la plateforme les gère, le lien LinkedIn en premier commentaire, des articles Dev.to, une version par compte et une signature enregistrée pour chaque compte.",
  platformCols: { platform: "Plateforme", posts: "Posts", threads: "Fils", images: "Images", scheduling: "Planification" },
  articles: "Articles",
  coverUrl: "URL de couverture",

  howEyebrow: "Fonctionnement",
  howTitle: "Rien n'est publié avant que vous l'ayez vu",
  howSub: "Brouillon → Aperçu → votre accord → Publication. Les mêmes étapes, que vous partiez d'un agent, du terminal ou de VS Code.",
  steps: [
    {
      title: "1. Brouillon",
      text: "Demandez une publication à votre agent ou écrivez-la vous-même. DotShare enregistre un brouillon avec une version par compte, à partir d'un texte ou d'un modèle réutilisable.",
    },
    {
      title: "2. Aperçu",
      text: "L'aperçu montre exactement ce que chaque compte recevra : le texte, les parties du fil, les caractères par rapport à la limite, les images et, sur X, le coût.",
    },
    {
      title: "3. Accord",
      text: "Publier exige l'identifiant de cet aperçu. Modifiez quoi que ce soit et l'ancien aperçu ne fonctionne plus : ce que vous avez approuvé est ce qui part.",
    },
    {
      title: "4. Publication",
      text: "Chaque publication a un identifiant de requête et un journal sur disque. Si rien n'a été envoyé, publiez à nouveau et DotShare n'envoie que ce qui manque. Ce qui a pu être publié n'est jamais renvoyé.",
    },
  ],
  previewShot: {
    alt: "Un aperçu DotShare dans un agent IA : le texte de chaque compte, le nombre de caractères et le coût X",
    caption: "Un aperçu dans votre agent : le texte exact de chaque compte, sa limite et le coût X, côte à côte.",
  },

  waysEyebrow: "Un moteur, trois accès",
  waysTitle: "Les mêmes brouillons depuis votre agent, votre terminal et votre éditeur",
  waysSub: "Commencez un brouillon dans votre agent, relisez-le dans VS Code et publiez son aperçu enregistré. Brouillons, aperçus et reçus sont partagés.",
  ways: {
    agent: {
      title: "Agents IA (MCP)",
      text: "Fonctionne avec Claude Code, Codex, Cursor, Antigravity et tout client MCP. L'installation ajoute aussi le skill DotShare, qui apprend à votre agent à écrire des publications natives pour chaque plateforme.",
    },
    terminal: {
      title: "Terminal (dotshare-cli)",
      text: "Des comptes locaux nommés pour votre terminal ou votre CI. Enregistrez un brouillon, prévisualisez-le, puis publiez la révision enregistrée avec l'identifiant de l'aperçu.",
    },
    vscode: {
      title: "VS Code",
      text: "La Publishing Library modifie les mêmes brouillons et modèles que votre agent. L'extension rédige aussi des publications avec votre propre clé IA, construit des fils et publie des articles Dev.to.",
    },
  },
  agentPromptLabel: "Puis demandez à votre agent",
  agentPrompt:
    "Use DotShare to save a draft titled \"My first DotShare post\" for personal-mastodon with the text \"Hello from DotShare!\" and prepare a preview for me to review.",
  cliShot: {
    alt: "dotshare-cli dans un terminal vérifie les comptes connectés",
    caption: "dotshare-agent doctor --check-accounts vérifie chaque compte connecté.",
  },
  vscodeShot: {
    alt: "La Publishing Library de DotShare dans VS Code avec un brouillon et son aperçu",
    caption: "La Publishing Library dans VS Code : le même brouillon que votre agent a enregistré, prêt à prévisualiser et publier.",
  },

  trustEyebrow: "Conçu pour la confiance",
  trustTitle: "Vos clés, votre accord, aucun doublon",
  trustSub: "DotShare est fait pour être confié à un agent IA : la sécurité est dans l'outil, pas dans le prompt.",
  trust: [
    {
      title: "Les clés restent chez vous",
      text: "La CLI garde les identifiants dans le trousseau du système, l'extension dans le SecretStorage de VS Code. Ils ne passent jamais par les arguments des outils.",
    },
    {
      title: "L'accord est obligatoire",
      text: "Un agent ne peut pas publier sans identifiant d'aperçu, et un brouillon modifié exige un nouvel aperçu.",
    },
    {
      title: "Relancer ne publie jamais deux fois",
      text: "Un identifiant de requête et un journal sur disque pour chaque publication. Les fils reprennent à la partie interrompue.",
    },
    {
      title: "Données locales chiffrées",
      text: "Brouillons, modèles personnalisés et reçus sont chiffrés en AES-256-GCM, avec une clé stockée dans le gestionnaire d'identifiants du système.",
    },
  ],

  cloudEyebrow: "Avec DotSuite",
  cloudTitle: "Planification et X, gérés par DotSuite",
  cloudSub:
    "Publier directement depuis votre machine ne demande aucun compte DotSuite. La planification et X via l'app X de DotShare passent par DotSuite.",
  cloud: [
    {
      title: "Planifier des publications",
      text: "Les publications planifiées tournent sur les serveurs DotSuite : votre ordinateur peut rester éteint. Un identifiant n'est envoyé à DotSuite qu'après votre accord, en HTTPS, vers votre compte connecté.",
    },
    {
      title: "X avec un budget mensuel",
      text: "X facture chaque publication : les posts X via l'app X de DotShare passent par DotSuite et sont décomptés du budget X mensuel de votre offre. L'aperçu montre le coût d'abord, et vous payez ce que X prélève réellement. Votre propre app X fonctionne toujours avec la CLI.",
    },
  ],

  newEyebrow: "Nouveau dans la 3.8.4 · 10 décembre 2026",
  newTitle: "Soyez prévenu quand une publication planifiée échoue",
  newSub: "Extension VS Code 3.8.4 et dotshare-cli 3.2.4.",
  newItems: [
    {
      title: "Un e-mail en cas d'échec",
      text: "DotSuite vous dit quelle plateforme a été manquée, pourquoi et quoi faire, avec l'heure dans votre fuseau. Un e-mail par publication, cinq par jour au maximum.",
    },
    {
      title: "Les clés vérifiées avant d'être gardées",
      text: "DotSuite se connecte d'abord avec la clé synchronisée. Une clé refusée, ou d'un autre compte, ne remplace jamais celle qui fonctionne.",
    },
    {
      title: "L'état des connexions sur le tableau de bord",
      text: "Chaque connexion affiche son compte, sa dernière vérification et sa dernière publication planifiée. VS Code, votre agent et doctor --check-accounts signalent aussi les échecs.",
    },
  ],
  emailShot: {
    alt: "L'e-mail DotSuite au sujet d'une publication planifiée échouée",
    caption: "L'e-mail d'échec : la plateforme, la raison et quoi faire.",
  },
  dashboardShot: {
    alt: "La carte des connexions DotShare sur le tableau de bord DotSuite",
    caption: "Les comptes connectés sur le tableau de bord DotSuite, avec l'origine de chaque clé et sa dernière vérification.",
  },
  whatsNewLink: "Journal des modifications complet",

  catalogTitle: "Publier depuis votre agent IA",
  catalogCta: "Découvrir DotShare",

  pricingEyebrow: "Tarifs",
  pricingTitle: "Publier est gratuit. Vous ne payez que le cloud DotSuite.",
  pricingSub:
    "L'extension, la CLI et le serveur MCP sont gratuits et open source. Les offres payantes ajoutent plus de publications planifiées, une planification plus rapide et plus encore sur DotSuite.",
  perMonth: "/mois",
  yearly: "ou {price} par an (2 mois offerts)",
  tierDesc: {
    free: "Publiez directement et essayez la planification",
    pro: "Pour qui planifie chaque jour",
    max: "Planification instantanée et votre propre clé",
  },
  featDirect: "Publication directe avec vos comptes",
  featScheduled: "{count} publications planifiées / mois",
  featImages: "{count} publications planifiées avec images / mois",
  featWindow: "Fenêtre de planification de {count} minutes",
  featUnlimitedPosts: "Publications planifiées illimitées",
  featUnlimitedImages: "Publications avec images illimitées",
  featVideo: "Publications vidéo",
  featPriority: "Planification prioritaire toutes les {count} minutes",
  featInstant: "Planification à l'heure exacte",
  featByok: "Prise en charge de votre propre clé",
  ctaFree: "Commencer",
  ctaPaid: "Choisir une offre",
  popular: "Le plus choisi",
  pricingNote: "Prix en USD. Paiement mensuel ou annuel, en abonnement ou en une fois, depuis votre tableau de bord DotSuite.",

  installEyebrow: "Installation",
  installTitle: "Opérationnel en quelques commandes",
  installSub: "Choisissez par où commencer. Tout ce que vous configurez est partagé avec les autres.",
  installTabs: { agents: "Agents IA", vscode: "VS Code", cli: "Terminal" },
  installNotes: {
    agents:
      "Nécessite Node.js 22.12+ et un gestionnaire d'identifiants déverrouillé. Remplacez claude par codex, cursor, antigravity ou generic. Sans installation : npx -y dotshare-cli lance le serveur MCP.",
    vscode: "Ou cherchez DotShare dans la vue Extensions. Nécessite VS Code 1.90 ou plus récent. Sur Open VSX pour VSCodium, Cursor et Windsurf.",
    cli: "Enregistrez un brouillon, prévisualisez-le, puis publiez la révision enregistrée avec l'identifiant de l'aperçu.",
  },
  marketplace: "VS Code Marketplace",
  openVsx: "Open VSX",
  npm: "npm",
  copy: "Copier",
  copied: "Copié",

  faqTitle: "Questions",
  faq: [
    {
      q: "DotShare est-il gratuit ?",
      a: "Oui. DotShare est open source sous licence Apache 2.0, et publier directement avec vos comptes et vos clés IA est gratuit. Seuls les services cloud DotSuite, comme des limites de planification plus élevées, sont payants.",
    },
    {
      q: "Avec quels agents IA fonctionne-t-il ?",
      a: "Claude Code, Codex, Cursor, Antigravity et tout client MCP. dotshare-agent setup connecte le serveur MCP et installe le skill DotShare pour votre agent.",
    },
    {
      q: "Où sont stockées mes clés ?",
      a: "Sur votre machine : la CLI et le serveur MCP utilisent le trousseau du système, l'extension VS Code le SecretStorage chiffré. Un identifiant n'arrive chez DotSuite que si vous choisissez de planifier avec, après votre accord.",
    },
    {
      q: "Que se passe-t-il si une publication échoue ?",
      a: "Si DotShare peut prouver que rien n'est parti, le brouillon est marqué en échec avec la raison, et publier à nouveau n'envoie que ce qui manque. Si une publication a pu partir, elle n'est jamais renvoyée automatiquement.",
    },
    {
      q: "Puis-je planifier des publications ?",
      a: "Oui, avec un compte DotSuite gratuit. Les publications planifiées tournent sur les serveurs DotSuite, et vous recevez un e-mail si l'une échoue.",
    },
    {
      q: "Fonctionne-t-il dans VSCodium, Cursor ou Windsurf ?",
      a: "Oui. Installez-le depuis Open VSX (freerave.dotshare).",
    },
  ],

  resourcesTitle: "Docs, code source et mentions légales",
  resourcesIntro: "Des guides pour les agents et la CLI, le journal des modifications complet et la façon dont DotShare traite vos données.",
  docs: "Documentation",
  changelog: "Journal des modifications",
  source: "Code source sur GitHub",
  privacy: "Politique de confidentialité de DotShare",
  terms: "Conditions d'utilisation",
  support: "Support",
};

const ru: DotShareLandingCopy = {
  metaTitle: "DotShare — публикуйте из ИИ-агента, терминала или VS Code",
  metaDescription:
    "Готовьте посты для X, LinkedIn, Bluesky, Mastodon, Telegram, Discord и Dev.to из ИИ-агента (MCP), терминала или VS Code. Ничего не уходит, пока вы не одобрите точный предпросмотр. Бесплатно и с открытым исходным кодом.",

  eyebrow: "MCP-сервер · CLI · расширение VS Code",
  headline: "Агент пишет пост. Вы одобряете точный предпросмотр.",
  subheadline:
    "DotShare публикует в X, LinkedIn, Bluesky, Mastodon, Telegram, Discord и Dev.to из ИИ-агента, терминала или VS Code. Для публикации нужен ID предпросмотра, который вы видели, а любая правка создаёт новый.",
  ctaAgents: "Настроить для ИИ-агентов",
  ctaVsCode: "Установить в VS Code",
  highlights: ["Бесплатно и open source (Apache 2.0)", "7 платформ", "Ключи остаются на вашем компьютере", "Безопасный повтор"],
  flowLabel: "Как выходит пост",
  flow: [
    { title: "Черновик", text: "Сохраняет агент, CLI или VS Code" },
    { title: "Предпросмотр", text: "Точный текст для каждого аккаунта, лимиты, изображения, цена в X" },
    { title: "Ваше одобрение", text: "Правка отменяет предпросмотр" },
    { title: "Публикация", text: "Квитанции и журнал, безопасный повтор" },
  ],

  platformsEyebrow: "Платформы",
  platformsTitle: "Нативные посты на семи платформах",
  platformsSub:
    "Треды там, где они есть, ссылка LinkedIn в первом комментарии, статьи Dev.to, отдельные версии для аккаунтов и сохранённая подпись для каждого аккаунта.",
  platformCols: { platform: "Платформа", posts: "Посты", threads: "Треды", images: "Фото", scheduling: "Расписание" },
  articles: "Статьи",
  coverUrl: "URL обложки",

  howEyebrow: "Как это работает",
  howTitle: "Ничего не публикуется, пока вы это не увидели",
  howSub: "Черновик → предпросмотр → ваше одобрение → публикация. Одни и те же шаги из агента, терминала или VS Code.",
  steps: [
    {
      title: "1. Черновик",
      text: "Попросите агента написать пост или напишите сами. DotShare сохраняет черновик с версией для каждого аккаунта, из одного текста или переиспользуемого шаблона.",
    },
    {
      title: "2. Предпросмотр",
      text: "Предпросмотр показывает, что именно получит каждый аккаунт: текст, части треда, число символов относительно лимита, изображения и, для X, стоимость.",
    },
    {
      title: "3. Одобрение",
      text: "Для публикации нужен ID этого предпросмотра. Измените что угодно — и старый предпросмотр перестанет работать, поэтому уходит именно то, что вы одобрили.",
    },
    {
      title: "4. Публикация",
      text: "У каждой публикации есть ID запроса и журнал на диске. Если ничего не ушло, опубликуйте снова — DotShare отправит только недостающее. То, что могло быть опубликовано, никогда не отправляется повторно.",
    },
  ],
  previewShot: {
    alt: "Предпросмотр DotShare в ИИ-агенте: текст для каждого аккаунта, число символов и цена в X",
    caption: "Предпросмотр в агенте: точный текст каждого аккаунта, его лимит и цена в X рядом.",
  },

  waysEyebrow: "Один движок, три входа",
  waysTitle: "Одни и те же черновики из агента, терминала и редактора",
  waysSub: "Начните черновик в агенте, проверьте его в VS Code и опубликуйте сохранённый предпросмотр. Черновики, предпросмотры и квитанции общие.",
  ways: {
    agent: {
      title: "ИИ-агенты (MCP)",
      text: "Работает с Claude Code, Codex, Cursor, Antigravity и любым MCP-клиентом. Установка также добавляет навык DotShare, который учит агента писать нативные посты для каждой платформы.",
    },
    terminal: {
      title: "Терминал (dotshare-cli)",
      text: "Именованные локальные аккаунты для терминала или CI. Сохраните черновик, посмотрите предпросмотр и опубликуйте сохранённую ревизию с ID предпросмотра.",
    },
    vscode: {
      title: "VS Code",
      text: "Publishing Library редактирует те же черновики и шаблоны, что и агент. Расширение также пишет посты с вашим ключом ИИ, собирает треды и публикует статьи Dev.to.",
    },
  },
  agentPromptLabel: "Затем попросите агента",
  agentPrompt:
    "Use DotShare to save a draft titled \"My first DotShare post\" for personal-mastodon with the text \"Hello from DotShare!\" and prepare a preview for me to review.",
  cliShot: {
    alt: "dotshare-cli в терминале проверяет подключённые аккаунты",
    caption: "dotshare-agent doctor --check-accounts проверяет каждый подключённый аккаунт.",
  },
  vscodeShot: {
    alt: "Publishing Library DotShare в VS Code с черновиком и его предпросмотром",
    caption: "Publishing Library в VS Code: тот же черновик, что сохранил агент, готов к предпросмотру и публикации.",
  },

  trustEyebrow: "Сделано для доверия",
  trustTitle: "Ваши ключи, ваше одобрение, без дублей",
  trustSub: "DotShare рассчитан на то, чтобы его доверили ИИ-агенту, поэтому безопасность заложена в инструмент, а не в промпт.",
  trust: [
    {
      title: "Ключи на вашем компьютере",
      text: "CLI хранит учётные данные в системной связке ключей, расширение — в SecretStorage VS Code. Они никогда не передаются через аргументы инструментов.",
    },
    {
      title: "Одобрение обязательно",
      text: "Агент не может опубликовать без ID предпросмотра, а изменённому черновику нужен новый предпросмотр.",
    },
    {
      title: "Повтор не публикует дважды",
      text: "ID запроса и журнал на диске для каждой публикации. Треды продолжаются с той части, где остановились.",
    },
    {
      title: "Зашифрованные локальные данные",
      text: "Черновики, свои шаблоны и квитанции зашифрованы AES-256-GCM, ключ хранится в системном хранилище учётных данных.",
    },
  ],

  cloudEyebrow: "С DotSuite",
  cloudTitle: "Планирование и X — через DotSuite",
  cloudSub:
    "Для прямой публикации с вашего компьютера аккаунт DotSuite не нужен. Запланированные посты и X через приложение X от DotShare работают на DotSuite.",
  cloud: [
    {
      title: "Планируйте посты",
      text: "Запланированные посты выполняются на серверах DotSuite, компьютер можно выключить. Учётные данные отправляются в DotSuite только после вашего согласия, по HTTPS, в ваш аккаунт.",
    },
    {
      title: "X с месячным бюджетом",
      text: "X берёт плату за каждый пост, поэтому посты через приложение X от DotShare идут через DotSuite и списываются с месячного бюджета X вашего тарифа. Предпросмотр сначала показывает стоимость, а платите вы ровно то, что списал X. Своё приложение X по-прежнему работает с CLI.",
    },
  ],

  newEyebrow: "Новое в 3.8.4 · 10 декабря 2026",
  newTitle: "Узнавайте, когда запланированный пост не вышел",
  newSub: "Расширение VS Code 3.8.4 и dotshare-cli 3.2.4.",
  newItems: [
    {
      title: "Письмо при сбое",
      text: "DotSuite сообщает, на какой платформе пост не вышел, почему и что делать, со временем в вашем часовом поясе. Одно письмо на пост, не больше пяти в день.",
    },
    {
      title: "Ключи проверяются перед сохранением",
      text: "DotSuite сначала входит с синхронизированным ключом. Отклонённый ключ или ключ другого аккаунта никогда не заменяет рабочий.",
    },
    {
      title: "Статус подключений в панели",
      text: "Каждое подключение показывает аккаунт, последнюю проверку и последний запланированный пост. Сбои видны и в VS Code, и агенту, и в doctor --check-accounts.",
    },
  ],
  emailShot: {
    alt: "Письмо DotSuite о запланированном посте, который не вышел",
    caption: "Письмо о сбое: платформа, причина и что делать.",
  },
  dashboardShot: {
    alt: "Карточка подключений DotShare в панели DotSuite",
    caption: "Подключённые аккаунты в панели DotSuite: откуда взят каждый ключ и когда он проверялся.",
  },
  whatsNewLink: "Полный список изменений",

  catalogTitle: "Публикация из ИИ-агента",
  catalogCta: "Подробнее о DotShare",

  pricingEyebrow: "Цены",
  pricingTitle: "Публикация бесплатна. Платите только за облако DotSuite.",
  pricingSub:
    "Расширение, CLI и MCP-сервер бесплатны и открыты. Платные тарифы добавляют больше запланированных постов, более быстрое планирование и другое на DotSuite.",
  perMonth: "/мес",
  yearly: "или {price} в год (2 месяца бесплатно)",
  tierDesc: {
    free: "Публикуйте напрямую и попробуйте планирование",
    pro: "Для тех, кто планирует каждый день",
    max: "Мгновенное планирование и свой ключ",
  },
  featDirect: "Прямая публикация с ваших аккаунтов",
  featScheduled: "{count} запланированных постов / мес",
  featImages: "{count} запланированных постов с изображениями / мес",
  featWindow: "Окно планирования {count} мин",
  featUnlimitedPosts: "Безлимитные запланированные посты",
  featUnlimitedImages: "Безлимитные посты с изображениями",
  featVideo: "Видеопосты",
  featPriority: "Приоритетное планирование каждые {count} мин",
  featInstant: "Публикация точно в срок",
  featByok: "Поддержка собственного ключа",
  ctaFree: "Начать",
  ctaPaid: "Выбрать тариф",
  popular: "Самый популярный",
  pricingNote: "Цены в USD. Оплата помесячно или за год, подпиской или разово, в панели DotSuite.",

  installEyebrow: "Установка",
  installTitle: "Готово за несколько команд",
  installSub: "Выберите, с чего начать. Всё, что вы настроите, общее для всех трёх способов.",
  installTabs: { agents: "ИИ-агенты", vscode: "VS Code", cli: "Терминал" },
  installNotes: {
    agents:
      "Нужны Node.js 22.12+ и разблокированное системное хранилище учётных данных. Вместо claude можно codex, cursor, antigravity или generic. Без установки: npx -y dotshare-cli запускает MCP-сервер.",
    vscode: "Или найдите DotShare в панели расширений. Нужен VS Code 1.90 или новее. Есть в Open VSX для VSCodium, Cursor и Windsurf.",
    cli: "Сохраните черновик, посмотрите предпросмотр и опубликуйте сохранённую ревизию с ID предпросмотра.",
  },
  marketplace: "VS Code Marketplace",
  openVsx: "Open VSX",
  npm: "npm",
  copy: "Копировать",
  copied: "Скопировано",

  faqTitle: "Вопросы",
  faq: [
    {
      q: "DotShare бесплатный?",
      a: "Да. DotShare распространяется под Apache 2.0, а прямая публикация с вашими аккаунтами и ключами ИИ бесплатна. Платные только облачные сервисы DotSuite, например более высокие лимиты планирования.",
    },
    {
      q: "С какими ИИ-агентами он работает?",
      a: "Claude Code, Codex, Cursor, Antigravity и любой MCP-клиент. dotshare-agent setup подключает MCP-сервер и устанавливает навык DotShare для агента.",
    },
    {
      q: "Где хранятся мои ключи?",
      a: "На вашем компьютере: CLI и MCP-сервер используют системную связку ключей, расширение VS Code — зашифрованный SecretStorage. Учётные данные попадают в DotSuite, только если вы решите планировать посты с ними, и после вашего согласия.",
    },
    {
      q: "Что будет, если публикация не удалась?",
      a: "Если DotShare может доказать, что ничего не ушло, черновик помечается как неудачный с причиной, а повторная публикация отправит только недостающее. Если пост мог выйти, он никогда не отправляется повторно автоматически.",
    },
    {
      q: "Можно ли планировать посты?",
      a: "Да, с бесплатным аккаунтом DotSuite. Запланированные посты выполняются на серверах DotSuite, а при сбое вы получите письмо.",
    },
    {
      q: "Работает ли он в VSCodium, Cursor или Windsurf?",
      a: "Да. Установите его из Open VSX (freerave.dotshare).",
    },
  ],

  resourcesTitle: "Документация, исходники и правовая информация",
  resourcesIntro: "Руководства для агентов и CLI, полный список изменений и то, как DotShare обращается с вашими данными.",
  docs: "Документация",
  changelog: "Список изменений",
  source: "Исходный код на GitHub",
  privacy: "Политика конфиденциальности DotShare",
  terms: "Условия использования",
  support: "Поддержка",
};

export const dotShareLandingCopy: Record<PrivacyLanguage, DotShareLandingCopy> = { en, ar, de, fr, ru };
