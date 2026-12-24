import type { SiteLocale } from "@/lib/seo";
import type { MobileAppId } from "@/config/mobile-apps";

export type ToolCategorySlug =
  | "vscode-extensions"
  | "python-linux-tools"
  | "android-apps"
  | "ai-developer-tools";

export interface CategoryFaq {
  q: string;
  a: string;
}

export interface CategoryLocaleCopy {
  title: string;
  metaTitle: string;
  description: string;
  /** Shorter meta description (about 155 characters); falls back to description */
  metaDescription?: string;
  intro: string;
  /** Optional explainer sections shown between the products and the FAQ */
  guide?: Array<{ title: string; paragraphs: string[] }>;
  keywords: string[];
  faqs: CategoryFaq[];
}

export interface ToolCategory {
  slug: ToolCategorySlug;
  ogCategory: "vscode" | "python" | "android" | "default";
  productSlugs: string[];
  mobileAppIds?: MobileAppId[];
  updatedAt: string;
  copy: Record<SiteLocale, CategoryLocaleCopy>;
}

export const toolCategories: ToolCategory[] = [
  {
    slug: "vscode-extensions",
    ogCategory: "vscode",
    productSlugs: [
      "dotfetch",
      "dotshare",
      "codetune",
      "dotcommand",
      "dotenvy",
      "dotreadme",
      "dotsense",
    ],
    updatedAt: "2026-11-28",
    copy: {
      en: {
        title: "Free & Open-Source VS Code Extensions",
        metaTitle: "Best Open-Source VS Code Extensions for Developers",
        description:
          "7 fast, privacy-first VS Code extensions by dotsuite: in-editor HTTP client (DotFetch), multi-platform social publisher (DotShare), .env manager (DotEnvy), README studio, command shortcuts, and more.",
        metaDescription:
          "Privacy-first VS Code extensions by dotsuite: an HTTP client (DotFetch), a social publisher (DotShare), a .env manager (DotEnvy), a README studio and more.",
        intro:
          "Every dotsuite extension is engineered to keep you inside VS Code with zero telemetry bloat. Install from the VS Code Marketplace or Open VSX in seconds.",
        keywords: [
          "VS Code extensions",
          "open source VS Code extensions",
          "VS Code HTTP client",
          "DotFetch",
          "DotShare",
          "DotEnvy",
          "CodeTune",
          "Open VSX extensions",
        ],
        faqs: [
          {
            q: "Are dotsuite VS Code extensions free and open source?",
            a: "Yes. All dotsuite VS Code extensions are open source under Apache 2.0 and free to install from both the Visual Studio Marketplace and Open VSX Registry.",
          },
          {
            q: "Do they work in Cursor, VSCodium, and Windsurf?",
            a: "Yes. Every extension is also published on Open VSX, making one-click installation seamless in VSCodium, Cursor, Windsurf, and other VS Code forks.",
          },
        ],
      },
      ar: {
        title: "إضافات VS Code مجانية ومفتوحة المصدر",
        metaTitle: "أفضل إضافات VS Code مفتوحة المصدر للمطورين",
        description:
          "7 إضافات VS Code سريعة ومفتوحة المصدر من dotsuite: عميل HTTP داخل المحرر (DotFetch)، النشر المتعدد (DotShare)، إدارة ملفات .env (DotEnvy)، والمزيد.",
        intro:
          "كل إضافات dotsuite مصممة لتسريع شغلك داخل VS Code بدون تتبع أو تعقيد، ومتاحة للتثبيت الفوري من VS Code Marketplace و Open VSX.",
        keywords: [
          "إضافات VS Code",
          "أدوات المطورين",
          "عميل HTTP لـ VS Code",
          "DotFetch",
          "DotShare",
          "DotEnvy",
        ],
        faqs: [
          {
            q: "هل إضافات dotsuite مجانية ومفتوحة المصدر؟",
            a: "نعم، كل إضافات VS Code من dotsuite مفتوحة المصدر برخصة Apache 2.0 ومتاحة مجاناً على VS Code Marketplace و Open VSX.",
          },
          {
            q: "هل تعمل على Cursor و VSCodium؟",
            a: "نعم، الإضافات منشورة على Open VSX وتعمل بسلاسة على Cursor و VSCodium وأغلب نسخ VS Code.",
          },
        ],
      },
      fr: {
        title: "Extensions VS Code gratuites et open source",
        metaTitle: "Extensions VS Code open source pour développeurs",
        description:
          "7 extensions VS Code open source par dotsuite : client HTTP (DotFetch), publication multi-plateforme (DotShare), gestionnaire .env (DotEnvy), prévisualisation README et plus.",
        intro:
          "Chaque extension dotsuite est conçue pour accélérer votre flux de travail dans VS Code, sans télémétrie intrusive, sur le Marketplace et Open VSX.",
        keywords: ["extensions VS Code", "open source", "client HTTP VS Code", "DotFetch", "DotShare"],
        faqs: [
          {
            q: "Les extensions dotsuite sont-elles open source ?",
            a: "Oui, elles sont publiées sous licence Apache 2.0 et disponibles sur le VS Code Marketplace et Open VSX.",
          },
        ],
      },
      de: {
        title: "Kostenlose Open-Source VS Code-Erweiterungen",
        metaTitle: "Beste Open-Source VS Code-Erweiterungen für Entwickler",
        description:
          "7 schnelle Open-Source VS Code-Erweiterungen von dotsuite: HTTP-Client (DotFetch), Multi-Plattform-Publisher (DotShare), .env-Manager (DotEnvy) und mehr.",
        intro:
          "Alle dotsuite-Erweiterungen halten Sie fokussiert in VS Code — ohne unnötige Telemetrie, verfügbar im VS Code Marketplace und auf Open VSX.",
        keywords: ["VS Code Erweiterungen", "Open Source", "HTTP Client VS Code", "DotFetch", "DotShare"],
        faqs: [
          {
            q: "Funktionieren die Erweiterungen in VSCodium und Cursor?",
            a: "Ja, alle Erweiterungen sind auf Open VSX veröffentlicht und funktionieren in VS Code, VSCodium und Cursor.",
          },
        ],
      },
      ru: {
        title: "Бесплатные расширения VS Code с открытым исходным кодом",
        metaTitle: "Лучшие Open-Source расширения VS Code для разработчиков",
        description:
          "7 быстрых расширений VS Code от dotsuite: HTTP-клиент (DotFetch), публикация постов (DotShare), менеджер .env (DotEnvy), редактор README и другие.",
        intro:
          "Каждое расширение dotsuite создано для быстрой работы внутри VS Code без лишней телеметрии и доступно в VS Code Marketplace и Open VSX.",
        keywords: ["расширения VS Code", "HTTP клиент VS Code", "DotFetch", "DotShare", "Open VSX"],
        faqs: [
          {
            q: "Работают ли расширения в VSCodium и Cursor?",
            a: "Да, все расширения опубликованы в Open VSX и совместимы с VS Code, VSCodium и Cursor.",
          },
        ],
      },
    },
  },
  {
    slug: "python-linux-tools",
    ogCategory: "python",
    productSlugs: ["dotmorph", "dotghostboard", "dotaegis", "dotscramble"],
    updatedAt: "2026-11-28",
    copy: {
      en: {
        title: "Privacy-First Linux & Python Utilities",
        metaTitle: "Best Open-Source Linux & Python Developer Utilities",
        description:
          "Offline-first Linux and Python tools by dotsuite: 440+ file conversions via radial menu (DotMorph), cryptographic clipboard manager (DotGhostBoard), AI secret scanner (DotAegis), and image privacy (DotScramble).",
        metaDescription:
          "Offline Linux and Python tools by dotsuite: 440+ file conversions (DotMorph), a clipboard vault (DotGhostBoard), a secret scanner (DotAegis) and DotScramble.",
        intro:
          "Native-feeling Linux desktop utilities and Python security tools built for Wayland, GNOME, and local-first workflows — zero cloud uploads required.",
        keywords: [
          "Linux file converter",
          "GNOME Wayland tools",
          "Linux clipboard manager",
          "secret detection Python",
          "DotMorph",
          "DotGhostBoard",
          "DotAegis",
          "DotScramble",
        ],
        faqs: [
          {
            q: "Do dotsuite Linux tools upload my files or clipboard to the cloud?",
            a: "No. DotMorph, DotGhostBoard, and DotScramble process everything 100% locally on your machine with zero cloud uploads.",
          },
          {
            q: "Do these tools support GNOME Wayland and Nautilus?",
            a: "Yes. DotMorph integrates directly with Nautilus right-click menus, hotkeys, and a screen-edge dock on GNOME Wayland, and DotGhostBoard supports Wayland clipboards.",
          },
        ],
      },
      ar: {
        title: "أدوات لينكس و Python تركز على الخصوصية",
        metaTitle: "أفضل أدوات لينكس و Python مفتوحة المصدر للمطورين",
        description:
          "أدوات لينكس و Python تعمل محلياً بدون سحابة: محوّل ملفات بأكثر من 440 تحويلاً (DotMorph)، مدير حافظة مشفّر (DotGhostBoard)، كشف تسريب المفاتيح بالذكاء الاصطناعي (DotAegis)، وحماية الصور (DotScramble).",
        intro:
          "أدوات مكتبية سريعة لنظام لينكس و Python تدعم GNOME و Wayland وتعمل على جهازك بالكامل للحفاظ على خصوصيتك.",
        keywords: ["أدوات لينكس", "محول ملفات لينكس", "مدير حافظة مشفر", "DotMorph", "DotGhostBoard", "DotAegis"],
        faqs: [
          {
            q: "هل ترفع هذه الأدوات ملفاتي للسحابة؟",
            a: "لا، أدوات DotMorph و DotGhostBoard و DotScramble تعالج كل البيانات محلياً 100% على جهازك.",
          },
        ],
      },
      fr: {
        title: "Utilitaires Linux et Python axés sur la confidentialité",
        metaTitle: "Outils Linux & Python open source pour développeurs",
        description:
          "Outils locaux Linux et Python : convertisseur de fichiers avec 440+ conversions (DotMorph), presse-papiers chiffré (DotGhostBoard), détection de secrets IA (DotAegis) et confidentialité d'images (DotScramble).",
        intro:
          "Des utilitaires Linux natifs compatibles Wayland et GNOME qui fonctionnent localement sans envoyer vos données dans le cloud.",
        keywords: ["convertisseur fichiers Linux", "gestionnaire presse-papiers Linux", "DotMorph", "DotGhostBoard"],
        faqs: [
          {
            q: "Ces outils fonctionnent-ils hors ligne ?",
            a: "Oui, DotMorph, DotGhostBoard et DotScramble fonctionnent entièrement en local.",
          },
        ],
      },
      de: {
        title: "Datenschutzorientierte Linux- & Python-Tools",
        metaTitle: "Beste Open-Source Linux- & Python-Werkzeuge",
        description:
          "Lokale Linux- und Python-Tools: 440+ Dateikonvertierungen (DotMorph), verschlüsselter Zwischenablage-Manager (DotGhostBoard), KI-Secret-Scanner (DotAegis) und Bildschutz (DotScramble).",
        intro:
          "Entwickelt für GNOME Wayland und lokale Workflows — maximale Kontrolle ohne Cloud-Zwang.",
        keywords: ["Linux Dateikonverter", "Linux Zwischenablage", "DotMorph", "DotGhostBoard", "DotAegis"],
        faqs: [
          {
            q: "Werden meine Dateien in die Cloud hochgeladen?",
            a: "Nein, DotMorph, DotGhostBoard und DotScramble verarbeiten alle Dateien vollständig lokal.",
          },
        ],
      },
      ru: {
        title: "Приватные утилиты для Linux и Python",
        metaTitle: "Лучшие Open-Source утилиты для Linux и Python",
        description:
          "Локальные утилиты для Linux и Python: конвертер с 440+ преобразованиями (DotMorph), криптографический буфер обмена (DotGhostBoard), ИИ-поиск секретов (DotAegis) и защита фото (DotScramble).",
        intro:
          "Нативные инструменты для Linux (GNOME/Wayland) и Python, работающие локально без загрузки данных в облако.",
        keywords: ["конвертер файлов Linux", "буфер обмена Linux", "DotMorph", "DotGhostBoard", "DotAegis"],
        faqs: [
          {
            q: "Нужно ли подключение к интернету?",
            a: "Нет, DotMorph, DotGhostBoard и DotScramble работают полностью локально на вашем устройстве.",
          },
        ],
      },
    },
  },
  {
    slug: "android-apps",
    ogCategory: "android",
    productSlugs: [],
    mobileAppIds: ["dotshredzilla", "dotglide", "dotreminder", "dotghostboard", "dotzizo"],
    updatedAt: "2026-12-23",
    copy: {
      en: {
        title: "Offline-First Android Apps by dotsuite",
        metaTitle: "Offline Android Apps: Workout, KVM, Reminders & Vault",
        description:
          "Explore dotsuite's Android apps: DotShredzilla workout tracker, dotglide encrypted Linux/Android KVM & file hub, DotReminder smart planner, DotGhostBoard offline clipboard vault, and the DotZizo driving game.",
        metaDescription:
          "dotsuite's Android apps: DotShredzilla workout tracker, dotglide encrypted Linux/Android KVM, DotReminder planner and DotGhostBoard offline clipboard vault.",
        intro:
          "Built for speed, local data ownership, and clean interfaces without dark patterns or forced cloud accounts.",
        keywords: [
          "offline workout tracker Android",
          "Android Linux touchpad KVM",
          "encrypted clipboard vault Android",
          "DotShredzilla",
          "dotglide",
          "DotReminder",
          "DotGhostBoard Android",
        ],
        faqs: [
          {
            q: "Do dotsuite Android apps work offline?",
            a: "Yes. DotShredzilla, DotGhostBoard, and dotglide (over local LAN/WLAN) are designed offline-first so your data stays on your device.",
          },
        ],
      },
      ar: {
        title: "تطبيقات أندرويد أوفلاين من dotsuite",
        metaTitle: "تطبيقات أندرويد أوفلاين: تمارين وربط لينكس وتذكيرات وخزنة",
        description:
          "استكشف تطبيقات أندرويد من dotsuite: DotShredzilla لمتابعة التمارين، dotglide لربط لينكس وأندرويد بتشفير كامل، DotReminder للتذكيرات، DotGhostBoard للخزنة والحافظة أوفلاين، ولعبة القيادة DotZizo.",
        intro:
          "تطبيقات سريعة بواجهات نظيفة تحفظ بياناتك على جهازك بدون إجبار على السحابة.",
        keywords: ["تطبيقات أندرويد أوفلاين", "DotShredzilla", "dotglide", "DotReminder", "DotGhostBoard"],
        faqs: [
          {
            q: "هل تعمل تطبيقات أندرويد بدون إنترنت؟",
            a: "نعم، DotShredzilla و DotGhostBoard و dotglide (عبر الشبكة المحلية) مصممة للعمل بدون إنترنت مع حفظ بياناتك محلياً.",
          },
        ],
      },
      fr: {
        title: "Applications Android hors ligne par dotsuite",
        metaTitle: "Applications Android hors ligne et privées",
        description:
          "Découvrez les applications Android de dotsuite : DotShredzilla (musculation), dotglide (KVM Linux chiffré), DotReminder (rappels), DotGhostBoard (coffre-fort hors ligne) et le jeu de conduite DotZizo.",
        intro:
          "Rapides, propres et axées sur la confidentialité locale sans dépendance au cloud.",
        keywords: ["applications Android hors ligne", "DotShredzilla", "dotglide", "DotReminder"],
        faqs: [
          {
            q: "Les applications fonctionnent-elles hors ligne ?",
            a: "Oui, elles sont conçues local-first pour garder vos données sur votre téléphone.",
          },
        ],
      },
      de: {
        title: "Offline-first Android-Apps von dotsuite",
        metaTitle: "Datenschutzfreundliche Offline-Android-Apps",
        description:
          "Entdecken Sie dotsuites Android-Apps: DotShredzilla (Workout-Tracker), dotglide (verschlüsseltes Linux-KVM), DotReminder (Erinnerungen), DotGhostBoard (Offline-Tresor) und das Fahrspiel DotZizo.",
        intro:
          "Schnell, lokal und ohne unnötigen Cloud-Zwang entwickelt.",
        keywords: ["Offline Android Apps", "DotShredzilla", "dotglide", "DotReminder"],
        faqs: [
          {
            q: "Funktionieren die Apps offline?",
            a: "Ja, DotShredzilla, DotGhostBoard und dotglide (im LAN) laufen vollständig ohne Cloud.",
          },
        ],
      },
      ru: {
        title: "Офлайн Android-приложения от dotsuite",
        metaTitle: "Приватные офлайн-приложения для Android",
        description:
          "Android-приложения dotsuite: трекер тренировок DotShredzilla, зашифрованный KVM для Linux dotglide, планировщик DotReminder, офлайн-сейф DotGhostBoard и гоночная игра DotZizo.",
        intro:
          "Быстрые приложения с локальным хранением данных без привязки к облаку.",
        keywords: ["офлайн приложения Android", "DotShredzilla", "dotglide", "DotReminder"],
        faqs: [
          {
            q: "Работают ли приложения без интернета?",
            a: "Да, DotShredzilla, DotGhostBoard и dotglide (по локальной сети) работают локально.",
          },
        ],
      },
    },
  },
  {
    slug: "ai-developer-tools",
    ogCategory: "default",
    productSlugs: ["dotshare", "dotaegis", "dotsense"],
    updatedAt: "2026-12-13",
    copy: {
      en: {
        title: "AI & MCP Developer Tools",
        metaTitle: "MCP Servers, AI Agent Skills & AI Security Tools",
        description:
          "Build and ship faster with dotsuite's AI-ready tools: DotShare (MCP server & skill for Claude Code, Cursor, Codex, Antigravity), DotAegis (AI secret leak detection), and DotSense.",
        metaDescription:
          "AI tools by dotsuite: DotShare (MCP server and skill for Claude Code, Cursor, Codex and Antigravity), DotAegis secret leak detection, and DotSense.",
        intro:
          "Practical AI developer infrastructure that integrates cleanly with Claude Code, Cursor, Codex, Antigravity, and VS Code.",
        guide: [
          {
            title: "What is an MCP server?",
            paragraphs: [
              "The Model Context Protocol (MCP) is an open standard that lets AI coding agents such as Claude Code, Cursor, Codex and Antigravity call tools outside the chat. An MCP server is a small program on your machine that offers those tools, with a clear description of what each one does.",
            ],
          },
          {
            title: "How DotShare works with your agent",
            paragraphs: [
              "DotShare's MCP server gives your agent drafting tools, not a publish button. The agent writes a draft, DotShare shows the exact preview for every platform, and nothing is published until you approve that preview. Editing the draft makes a new preview, so what you approved is exactly what goes out.",
              "Your platform keys never pass through the chat: you connect accounts yourself in your terminal or in VS Code, and the agent only sees account names.",
            ],
          },
          {
            title: "Keeping secrets out of AI workflows",
            paragraphs: [
              "AI agents read a lot of code, and leaked API keys are one of the most common security incidents. DotAegis scans your code for leaked keys and tokens, using AI context to cut false positives, and DotShare keeps platform credentials out of prompts entirely.",
            ],
          },
        ],
        keywords: [
          "MCP server",
          "AI agent skill",
          "Claude Code MCP",
          "Cursor MCP",
          "AI secret detection",
          "DotShare",
          "DotAegis",
          "DotSense",
        ],
        faqs: [
          {
            q: "What is MCP and why does it matter for developers?",
            a: "MCP (Model Context Protocol) is an open standard for connecting AI agents to tools. It lets one tool, such as DotShare, work the same way in Claude Code, Cursor, Codex, Antigravity and other MCP clients.",
          },
          {
            q: "Does my AI agent see my social media API keys?",
            a: "No. You connect accounts yourself with the dotshare-agent CLI or the VS Code extension. The MCP tools take account names, never credentials.",
          },
          {
            q: "Can my agent publish without my approval?",
            a: "No. Publishing needs the ID of a preview you have seen, and any edit to the draft makes a new preview. Your agent can draft and preview, but the post goes out only after you approve it.",
          },
          {
            q: "Is DotShare free?",
            a: "The VS Code extension, the CLI and the MCP server are free and open source. Paid plans add scheduled posting from dotsuite's cloud.",
          },
          {
            q: "Which AI coding agents work with DotShare's MCP server?",
            a: "DotShare ships an MCP server and agent skill compatible with Claude Code, Cursor, Codex, Antigravity, and any MCP-compliant client.",
          },
        ],
      },
      ar: {
        title: "أدوات الذكاء الاصطناعي و MCP للمطورين",
        metaTitle: "سيرفرات MCP ومهارات AI Agents وأدوات أمان AI",
        description:
          "سرّع شغلك مع أدوات dotsuite للذكاء الاصطناعي: DotShare (سيرفر MCP ومهارة لـ Claude Code و Cursor و Antigravity)، و DotAegis لكشف تسريب المفاتيح، و DotSense.",
        intro:
          "أدوات عملية تتكامل مباشرة مع Claude Code و Cursor و Codex و Antigravity و VS Code.",
        guide: [
          {
            title: "ما هو سيرفر MCP؟",
            paragraphs: [
              "بروتوكول Model Context Protocol (MCP) معيار مفتوح يسمح للـ AI agents مثل Claude Code وCursor وCodex وAntigravity باستخدام أدوات خارج المحادثة. سيرفر MCP برنامج صغير على جهازك يقدّم هذه الأدوات مع وصف واضح لما تفعله كل أداة.",
            ],
          },
          {
            title: "كيف يعمل DotShare مع الـ agent",
            paragraphs: [
              "سيرفر MCP في DotShare يعطي الـ agent أدوات للكتابة، وليس زر نشر. الـ agent يكتب المسودة، وDotShare يعرض المعاينة الدقيقة لكل منصة، ولا يُنشر شيء قبل أن توافق على هذه المعاينة. أي تعديل على المسودة يُنشئ معاينة جديدة، فما وافقت عليه هو بالضبط ما يُنشر.",
              "مفاتيح المنصات لا تمر أبداً عبر المحادثة: أنت تربط الحسابات بنفسك من الطرفية أو من VS Code، والـ agent يرى أسماء الحسابات فقط.",
            ],
          },
          {
            title: "إبعاد الأسرار عن سير عمل الذكاء الاصطناعي",
            paragraphs: [
              "الـ AI agents تقرأ كثيراً من الكود، وتسريب مفاتيح الـ API من أكثر الحوادث الأمنية شيوعاً. DotAegis يفحص الكود بحثاً عن المفاتيح والتوكنات المسرّبة ويستخدم سياق الذكاء الاصطناعي لتقليل الإنذارات الكاذبة، وDotShare يُبقي مفاتيح المنصات خارج الـ prompts تماماً.",
            ],
          },
        ],
        keywords: ["سيرفر MCP", "AI Agent Skill", "DotShare", "DotAegis", "DotSense"],
        faqs: [
          {
            q: "ما هو MCP ولماذا يهم المطورين؟",
            a: "MCP (Model Context Protocol) معيار مفتوح لربط الـ AI agents بالأدوات. يسمح لأداة واحدة مثل DotShare بالعمل بنفس الطريقة في Claude Code وCursor وCodex وAntigravity وأي عميل MCP آخر.",
          },
          {
            q: "هل يرى الـ agent مفاتيح حساباتي على المنصات؟",
            a: "لا. أنت تربط الحسابات بنفسك عبر dotshare-agent CLI أو إضافة VS Code. أدوات MCP تأخذ أسماء الحسابات فقط، وليس المفاتيح.",
          },
          {
            q: "هل يستطيع الـ agent النشر بدون موافقتي؟",
            a: "لا. النشر يحتاج معرّف معاينة رأيتها، وأي تعديل على المسودة يُنشئ معاينة جديدة. الـ agent يكتب ويعرض المعاينة، لكن المنشور لا يخرج إلا بعد موافقتك.",
          },
          {
            q: "هل DotShare مجاني؟",
            a: "إضافة VS Code وأداة سطر الأوامر وسيرفر MCP مجانية ومفتوحة المصدر. الخطط المدفوعة تضيف النشر المجدول من سحابة dotsuite.",
          },
          {
            q: "ما هي أدوات الذكاء الاصطناعي التي تدعم DotShare MCP؟",
            a: "يعمل DotShare مع Claude Code و Cursor و Codex و Antigravity وأي عميل يدعم بروتوكول MCP.",
          },
        ],
      },
      fr: {
        title: "Outils IA et MCP pour développeurs",
        metaTitle: "Serveurs MCP, skills d'agents IA et sécurité IA",
        description:
          "Outils IA de dotsuite : DotShare (serveur MCP pour Claude Code, Cursor, Codex, Antigravity), DotAegis (détection de fuites de secrets par IA) et DotSense.",
        intro:
          "Des outils IA pratiques intégrés à Claude Code, Cursor, Codex, Antigravity et VS Code.",
        guide: [
          {
            title: "Qu'est-ce qu'un serveur MCP ?",
            paragraphs: [
              "Le Model Context Protocol (MCP) est un standard ouvert qui permet aux agents IA comme Claude Code, Cursor, Codex et Antigravity d'utiliser des outils en dehors de la conversation. Un serveur MCP est un petit programme sur votre machine qui propose ces outils, avec une description claire de chacun.",
            ],
          },
          {
            title: "Comment DotShare fonctionne avec votre agent",
            paragraphs: [
              "Le serveur MCP de DotShare donne à votre agent des outils de rédaction, pas un bouton de publication. L'agent rédige un brouillon, DotShare affiche l'aperçu exact pour chaque plateforme, et rien n'est publié avant que vous approuviez cet aperçu. Toute modification crée un nouvel aperçu : ce que vous avez approuvé est exactement ce qui part.",
              "Vos clés ne passent jamais par la conversation : vous connectez vos comptes vous-même dans le terminal ou dans VS Code, et l'agent ne voit que leurs noms.",
            ],
          },
          {
            title: "Garder les secrets hors des workflows IA",
            paragraphs: [
              "Les agents IA lisent beaucoup de code, et les fuites de clés d'API sont parmi les incidents de sécurité les plus courants. DotAegis recherche les clés et jetons divulgués dans votre code, avec le contexte de l'IA pour limiter les faux positifs, et DotShare garde les identifiants des plateformes hors des prompts.",
            ],
          },
        ],
        keywords: ["serveur MCP", "agent IA", "DotShare", "DotAegis", "DotSense"],
        faqs: [
          {
            q: "Qu'est-ce que MCP et pourquoi est-ce important ?",
            a: "MCP (Model Context Protocol) est un standard ouvert pour connecter les agents IA à des outils. Un même outil, comme DotShare, fonctionne ainsi de la même façon dans Claude Code, Cursor, Codex, Antigravity et d'autres clients MCP.",
          },
          {
            q: "Mon agent IA voit-il mes clés d'API ?",
            a: "Non. Vous connectez vos comptes vous-même avec la CLI dotshare-agent ou l'extension VS Code. Les outils MCP reçoivent des noms de comptes, jamais des identifiants.",
          },
          {
            q: "Mon agent peut-il publier sans mon accord ?",
            a: "Non. La publication exige l'identifiant d'un aperçu que vous avez vu, et toute modification crée un nouvel aperçu. L'agent rédige et prévisualise ; le post ne part qu'après votre accord.",
          },
          {
            q: "DotShare est-il gratuit ?",
            a: "L'extension VS Code, la CLI et le serveur MCP sont gratuits et open source. Les forfaits payants ajoutent la publication planifiée depuis le cloud dotsuite.",
          },
          {
            q: "DotShare fonctionne-t-il avec Claude Code et Cursor ?",
            a: "Oui, DotShare inclut un serveur MCP et une skill compatibles avec tous les agents MCP.",
          },
        ],
      },
      de: {
        title: "KI- & MCP-Entwicklertools",
        metaTitle: "MCP-Server, KI-Agent-Skills & KI-Sicherheitstools",
        description:
          "KI-Tools von dotsuite: DotShare (MCP-Server für Claude Code, Cursor, Codex, Antigravity), DotAegis (KI-Secret-Erkennung) und DotSense.",
        intro:
          "Praxisnahe KI-Tools für moderne Agent-Workflows in Claude Code, Cursor und VS Code.",
        guide: [
          {
            title: "Was ist ein MCP-Server?",
            paragraphs: [
              "Das Model Context Protocol (MCP) ist ein offener Standard, mit dem KI-Agenten wie Claude Code, Cursor, Codex und Antigravity Werkzeuge außerhalb des Chats nutzen. Ein MCP-Server ist ein kleines Programm auf Ihrem Rechner, das diese Werkzeuge mit einer klaren Beschreibung anbietet.",
            ],
          },
          {
            title: "So arbeitet DotShare mit Ihrem Agenten",
            paragraphs: [
              "Der MCP-Server von DotShare gibt Ihrem Agenten Werkzeuge zum Entwerfen, keinen Veröffentlichen-Knopf. Der Agent schreibt einen Entwurf, DotShare zeigt die genaue Vorschau für jede Plattform, und nichts wird veröffentlicht, bevor Sie diese Vorschau freigeben. Jede Änderung erzeugt eine neue Vorschau, also geht genau das raus, was Sie freigegeben haben.",
              "Ihre Plattform-Schlüssel laufen nie über den Chat: Sie verbinden Konten selbst im Terminal oder in VS Code, und der Agent sieht nur die Kontonamen.",
            ],
          },
          {
            title: "Geheimnisse aus KI-Workflows heraushalten",
            paragraphs: [
              "KI-Agenten lesen viel Code, und geleakte API-Schlüssel gehören zu den häufigsten Sicherheitsvorfällen. DotAegis durchsucht Ihren Code nach geleakten Schlüsseln und Tokens und nutzt KI-Kontext gegen Fehlalarme, und DotShare hält Plattform-Zugangsdaten ganz aus den Prompts heraus.",
            ],
          },
        ],
        keywords: ["MCP Server", "KI Agent Skill", "DotShare", "DotAegis", "DotSense"],
        faqs: [
          {
            q: "Was ist MCP und warum ist es wichtig?",
            a: "MCP (Model Context Protocol) ist ein offener Standard, um KI-Agenten mit Werkzeugen zu verbinden. So funktioniert ein Tool wie DotShare gleich in Claude Code, Cursor, Codex, Antigravity und anderen MCP-Clients.",
          },
          {
            q: "Sieht mein KI-Agent meine API-Schlüssel?",
            a: "Nein. Sie verbinden Konten selbst mit der dotshare-agent CLI oder der VS Code-Erweiterung. Die MCP-Werkzeuge erhalten Kontonamen, nie Zugangsdaten.",
          },
          {
            q: "Kann mein Agent ohne meine Freigabe veröffentlichen?",
            a: "Nein. Zum Veröffentlichen braucht es die ID einer Vorschau, die Sie gesehen haben, und jede Änderung erzeugt eine neue Vorschau. Der Agent entwirft und zeigt die Vorschau; der Post geht erst nach Ihrer Freigabe raus.",
          },
          {
            q: "Ist DotShare kostenlos?",
            a: "Die VS Code-Erweiterung, die CLI und der MCP-Server sind kostenlos und Open Source. Bezahlpläne fügen geplantes Posten aus der dotsuite-Cloud hinzu.",
          },
          {
            q: "Welche Agenten unterstützt DotShare?",
            a: "DotShare unterstützt Claude Code, Cursor, Codex, Antigravity und jeden MCP-Client.",
          },
        ],
      },
      ru: {
        title: "ИИ и MCP-инструменты для разработчиков",
        metaTitle: "MCP-серверы, навыки ИИ-агентов и ИИ-безопасность",
        description:
          "ИИ-инструменты dotsuite: DotShare (MCP-сервер для Claude Code, Cursor, Codex, Antigravity), DotAegis (ИИ-поиск утечек секретов) и DotSense.",
        intro:
          "Практичные ИИ-инструменты, совместимые с Claude Code, Cursor, Codex, Antigravity и VS Code.",
        guide: [
          {
            title: "Что такое MCP-сервер?",
            paragraphs: [
              "Model Context Protocol (MCP) — открытый стандарт, который позволяет ИИ-агентам вроде Claude Code, Cursor, Codex и Antigravity пользоваться инструментами вне чата. MCP-сервер — небольшая программа на вашем компьютере, которая предоставляет эти инструменты с понятным описанием каждого.",
            ],
          },
          {
            title: "Как DotShare работает с вашим агентом",
            paragraphs: [
              "MCP-сервер DotShare даёт агенту инструменты для черновиков, а не кнопку публикации. Агент пишет черновик, DotShare показывает точный предпросмотр для каждой платформы, и ничего не публикуется, пока вы не одобрите этот предпросмотр. Любая правка создаёт новый предпросмотр, поэтому уходит ровно то, что вы одобрили.",
              "Ключи платформ никогда не проходят через чат: вы подключаете аккаунты сами в терминале или в VS Code, а агент видит только их названия.",
            ],
          },
          {
            title: "Секреты вне ИИ-процессов",
            paragraphs: [
              "ИИ-агенты читают много кода, а утечки API-ключей — один из самых частых инцидентов безопасности. DotAegis ищет утёкшие ключи и токены в коде и использует контекст ИИ, чтобы снизить число ложных срабатываний, а DotShare вообще не пускает ключи платформ в промпты.",
            ],
          },
        ],
        keywords: ["MCP сервер", "ИИ агент", "DotShare", "DotAegis", "DotSense"],
        faqs: [
          {
            q: "Что такое MCP и почему это важно?",
            a: "MCP (Model Context Protocol) — открытый стандарт для подключения ИИ-агентов к инструментам. Благодаря ему один инструмент, например DotShare, одинаково работает в Claude Code, Cursor, Codex, Antigravity и других MCP-клиентах.",
          },
          {
            q: "Видит ли ИИ-агент мои API-ключи?",
            a: "Нет. Вы подключаете аккаунты сами через CLI dotshare-agent или расширение VS Code. MCP-инструменты получают названия аккаунтов, а не ключи.",
          },
          {
            q: "Может ли агент опубликовать пост без моего одобрения?",
            a: "Нет. Для публикации нужен ID предпросмотра, который вы видели, а любая правка создаёт новый предпросмотр. Агент пишет и показывает предпросмотр, но пост уходит только после вашего одобрения.",
          },
          {
            q: "DotShare бесплатный?",
            a: "Расширение VS Code, CLI и MCP-сервер бесплатны и с открытым кодом. Платные планы добавляют отложенные публикации из облака dotsuite.",
          },
          {
            q: "С какими агентами работает DotShare MCP?",
            a: "С Claude Code, Cursor, Codex, Antigravity и любым MCP-совместимым клиентом.",
          },
        ],
      },
    },
  },
];

export function getToolCategory(slug: string): ToolCategory | undefined {
  return toolCategories.find((c) => c.slug === slug);
}
