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
  intro: string;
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
          "7 fast, privacy-first VS Code extensions by DotSuite: in-editor HTTP client (DotFetch), multi-platform social publisher (DotShare), .env manager (DotEnvy), README studio, command shortcuts, and more.",
        intro:
          "Every DotSuite extension is engineered to keep you inside VS Code with zero telemetry bloat. Install from the VS Code Marketplace or Open VSX in seconds.",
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
            q: "Are DotSuite VS Code extensions free and open source?",
            a: "Yes. All DotSuite VS Code extensions are open source under Apache 2.0 and free to install from both the Visual Studio Marketplace and Open VSX Registry.",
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
          "7 إضافات VS Code سريعة ومفتوحة المصدر من DotSuite: عميل HTTP داخل المحرر (DotFetch)، النشر المتعدد (DotShare)، إدارة ملفات .env (DotEnvy)، والمزيد.",
        intro:
          "كل إضافات DotSuite مصممة لتسريع شغلك داخل VS Code بدون تتبع أو تعقيد، ومتاحة للتثبيت الفوري من VS Code Marketplace و Open VSX.",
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
            q: "هل إضافات DotSuite مجانية ومفتوحة المصدر؟",
            a: "نعم، كل إضافات VS Code من DotSuite مفتوحة المصدر برخصة Apache 2.0 ومتاحة مجاناً على VS Code Marketplace و Open VSX.",
          },
          {
            q: "هل تعمل على Cursor و VSCodium؟",
            a: "نعم، الإضافات منشورة على Open VSX وتعمل بسلاسة على Cursor و VSCodium وأغلب نسخ VS Code.",
          },
        ],
      },
      fr: {
        title: "Extensions VS Code gratuites et open source",
        metaTitle: "Meilleures extensions VS Code open source pour développeurs",
        description:
          "7 extensions VS Code open source par DotSuite : client HTTP (DotFetch), publication multi-plateforme (DotShare), gestionnaire .env (DotEnvy), prévisualisation README et plus.",
        intro:
          "Chaque extension DotSuite est conçue pour accélérer votre flux de travail dans VS Code, sans télémétrie intrusive, sur le Marketplace et Open VSX.",
        keywords: ["extensions VS Code", "open source", "client HTTP VS Code", "DotFetch", "DotShare"],
        faqs: [
          {
            q: "Les extensions DotSuite sont-elles open source ?",
            a: "Oui, elles sont publiées sous licence Apache 2.0 et disponibles sur le VS Code Marketplace et Open VSX.",
          },
        ],
      },
      de: {
        title: "Kostenlose Open-Source VS Code-Erweiterungen",
        metaTitle: "Beste Open-Source VS Code-Erweiterungen für Entwickler",
        description:
          "7 schnelle Open-Source VS Code-Erweiterungen von DotSuite: HTTP-Client (DotFetch), Multi-Plattform-Publisher (DotShare), .env-Manager (DotEnvy) und mehr.",
        intro:
          "Alle DotSuite-Erweiterungen halten Sie fokussiert in VS Code — ohne unnötige Telemetrie, verfügbar im VS Code Marketplace und auf Open VSX.",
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
          "7 быстрых расширений VS Code от DotSuite: HTTP-клиент (DotFetch), публикация постов (DotShare), менеджер .env (DotEnvy), редактор README и другие.",
        intro:
          "Каждое расширение DotSuite создано для быстрой работы внутри VS Code без лишней телеметрии и доступно в VS Code Marketplace и Open VSX.",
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
          "Offline-first Linux and Python tools by DotSuite: 440+ file conversions via radial menu (DotMorph), cryptographic clipboard manager (DotGhostBoard), AI secret scanner (DotAegis), and image privacy (DotScramble).",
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
            q: "Do DotSuite Linux tools upload my files or clipboard to the cloud?",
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
          "أدوات لينكس و Python تعمل محلياً بدون سحابة: محوّل ملفات بـ 440+ صيغة (DotMorph)، مدير حافظة مشفّر (DotGhostBoard)، كشف تسريب المفاتيح بالذكاء الاصطناعي (DotAegis)، وحماية الصور (DotScramble).",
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
        metaTitle: "Meilleurs outils Linux & Python open source pour développeurs",
        description:
          "Outils locaux Linux et Python : convertisseur de fichiers 440+ formats (DotMorph), presse-papiers chiffré (DotGhostBoard), détection de secrets IA (DotAegis) et confidentialité d'images (DotScramble).",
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
          "Локальные утилиты для Linux и Python: конвертер 440+ форматов (DotMorph), криптографический буфер обмена (DotGhostBoard), ИИ-поиск секретов (DotAegis) и защита фото (DotScramble).",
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
    mobileAppIds: ["dotshredzilla", "dotglide", "dotreminder", "dotghostboard"],
    updatedAt: "2026-11-28",
    copy: {
      en: {
        title: "Offline-First Android Apps by DotSuite",
        metaTitle: "Privacy-First & Offline Android Apps — Workout, KVM, Reminders & Vault",
        description:
          "Explore DotSuite's Android apps: DotShredzilla workout tracker, dotglide encrypted Linux/Android KVM & file hub, DotReminder smart planner, and DotGhostBoard offline clipboard vault.",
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
            q: "Do DotSuite Android apps work offline?",
            a: "Yes. DotShredzilla, DotGhostBoard, and dotglide (over local LAN/WLAN) are designed offline-first so your data stays on your device.",
          },
        ],
      },
      ar: {
        title: "تطبيقات أندرويد أوفلاين من DotSuite",
        metaTitle: "تطبيقات أندرويد أوفلاين تحترم خصوصيتك — تمارين، ربط لينكس، تذكيرات وخزنة",
        description:
          "استكشف تطبيقات أندرويد من DotSuite: DotShredzilla لمتابعة التمارين، dotglide لربط لينكس وأندرويد بتشفير كامل، DotReminder للتذكيرات، و DotGhostBoard للخزنة والحافظة أوفلاين.",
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
        title: "Applications Android hors ligne par DotSuite",
        metaTitle: "Applications Android respectueuses de la vie privée — DotSuite",
        description:
          "Découvrez les applications Android de DotSuite : DotShredzilla (musculation), dotglide (KVM Linux chiffré), DotReminder (rappels) et DotGhostBoard (coffre-fort hors ligne).",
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
        title: "Offline-first Android-Apps von DotSuite",
        metaTitle: "Datenschutzfreundliche Offline-Android-Apps — DotSuite",
        description:
          "Entdecken Sie DotSuites Android-Apps: DotShredzilla (Workout-Tracker), dotglide (verschlüsseltes Linux-KVM), DotReminder (Erinnerungen) und DotGhostBoard (Offline-Tresor).",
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
        title: "Офлайн Android-приложения от DotSuite",
        metaTitle: "Приватные офлайн-приложения для Android — DotSuite",
        description:
          "Android-приложения DotSuite: трекер тренировок DotShredzilla, зашифрованный KVM для Linux dotglide, планировщик DotReminder и офлайн-сейф DotGhostBoard.",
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
    updatedAt: "2026-11-28",
    copy: {
      en: {
        title: "AI & MCP Developer Tools",
        metaTitle: "MCP Servers, AI Agent Skills & AI Security Tools for Developers",
        description:
          "Build and ship faster with DotSuite's AI-ready tools: DotShare (MCP server & skill for Claude Code, Cursor, Codex, Antigravity), DotAegis (AI secret leak detection), and DotSense.",
        intro:
          "Practical AI developer infrastructure that integrates cleanly with Claude Code, Cursor, Codex, Antigravity, and VS Code.",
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
            q: "Which AI coding agents work with DotShare's MCP server?",
            a: "DotShare ships an MCP server and agent skill compatible with Claude Code, Cursor, Codex, Antigravity, and any MCP-compliant client.",
          },
        ],
      },
      ar: {
        title: "أدوات الذكاء الاصطناعي و MCP للمطورين",
        metaTitle: "سيرفرات MCP ومهارات AI Agents وأدوات أمان بالذكاء الاصطناعي",
        description:
          "سرّع شغلك مع أدوات DotSuite للذكاء الاصطناعي: DotShare (سيرفر MCP ومهارة لـ Claude Code و Cursor و Antigravity)، و DotAegis لكشف تسريب المفاتيح، و DotSense.",
        intro:
          "أدوات عملية تتكامل مباشرة مع Claude Code و Cursor و Codex و Antigravity و VS Code.",
        keywords: ["سيرفر MCP", "AI Agent Skill", "DotShare", "DotAegis", "DotSense"],
        faqs: [
          {
            q: "ما هي أدوات الذكاء الاصطناعي التي تدعم DotShare MCP؟",
            a: "يعمل DotShare مع Claude Code و Cursor و Codex و Antigravity وأي عميل يدعم بروتوكول MCP.",
          },
        ],
      },
      fr: {
        title: "Outils IA et MCP pour développeurs",
        metaTitle: "Serveurs MCP, Skills d'agents IA et sécurité IA — DotSuite",
        description:
          "Outils IA de DotSuite : DotShare (serveur MCP pour Claude Code, Cursor, Codex, Antigravity), DotAegis (détection de fuites de secrets par IA) et DotSense.",
        intro:
          "Des outils IA pratiques intégrés à Claude Code, Cursor, Codex, Antigravity et VS Code.",
        keywords: ["serveur MCP", "agent IA", "DotShare", "DotAegis", "DotSense"],
        faqs: [
          {
            q: "DotShare fonctionne-t-il avec Claude Code et Cursor ?",
            a: "Oui, DotShare inclut un serveur MCP et une skill compatibles avec tous les agents MCP.",
          },
        ],
      },
      de: {
        title: "KI- & MCP-Entwicklertools",
        metaTitle: "MCP-Server, KI-Agent-Skills & KI-Sicherheitstools — DotSuite",
        description:
          "KI-Tools von DotSuite: DotShare (MCP-Server für Claude Code, Cursor, Codex, Antigravity), DotAegis (KI-Secret-Erkennung) und DotSense.",
        intro:
          "Praxisnahe KI-Tools für moderne Agent-Workflows in Claude Code, Cursor und VS Code.",
        keywords: ["MCP Server", "KI Agent Skill", "DotShare", "DotAegis", "DotSense"],
        faqs: [
          {
            q: "Welche Agenten unterstützt DotShare?",
            a: "DotShare unterstützt Claude Code, Cursor, Codex, Antigravity und jeden MCP-Client.",
          },
        ],
      },
      ru: {
        title: "ИИ и MCP-инструменты для разработчиков",
        metaTitle: "MCP-серверы, навыки ИИ-агентов и ИИ-безопасность — DotSuite",
        description:
          "ИИ-инструменты DotSuite: DotShare (MCP-сервер для Claude Code, Cursor, Codex, Antigravity), DotAegis (ИИ-поиск утечек секретов) и DotSense.",
        intro:
          "Практичные ИИ-инструменты, совместимые с Claude Code, Cursor, Codex, Antigravity и VS Code.",
        keywords: ["MCP сервер", "ИИ агент", "DotShare", "DotAegis", "DotSense"],
        faqs: [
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
