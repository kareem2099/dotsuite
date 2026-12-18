export interface IProduct {
  _id: string; // Used instead of MongoDB _id
  slug: string;
  extensionId?: string;
  openDesktopUrl?: string;
  serviceUrl?: string;
  category: "vscode" | "python" | "nextjs";
  githubRepo: string;
  docsBranch?: string;
  platforms?: string; // schema.org operatingSystem, e.g. "Linux" (default: all three)
  license?: string; // SPDX id, e.g. "Apache-2.0" (default: Apache-2.0)
  keywords?: string[]; // extra SEO keywords for the product page
  hasLicense: boolean;
  price: number;
  order: number;
  translations: {
    en: ProductText;
    ar: ProductText;
    fr: ProductText;
    ru: ProductText;
    de: ProductText;
  };
}

export interface ProductText {
  title: string;
  description: string;
  // Optional search-result overrides for the product page. Without them the page title is
  // "<title> — <category>" and the description gets the generic dotsuite suffix.
  seoTitle?: string; // the layout appends " | dotsuite"
  seoDescription?: string; // ~155 characters, shown as-is
}

export const products: IProduct[] = [
  {
    _id: "prod_codetune",
    slug: "codetune",
    extensionId: "codetune",
    category: "vscode",
    githubRepo: "kareem2099/codetune",
    hasLicense: false,
    price: 0,
    order: 1,
    translations: {
      en: { title: "CodeTune", description: "Fine-tune your VS Code experience" },
      ar: { title: "CodeTune", description: "خصّص تجربة VS Code الخاصة بك" },
      fr: { title: "CodeTune", description: "Personnalisez votre expérience VS Code" },
      ru: { title: "CodeTune", description: "Настройте VS Code под себя" },
      de: { title: "CodeTune", description: "Passen Sie VS Code an" },
    },
  },
  {
    _id: "prod_dotcommand",
    slug: "dotcommand",
    extensionId: "dotcommand",
    category: "vscode",
    githubRepo: "kareem2099/dotcommand",
    hasLicense: false,
    price: 0,
    order: 2,
    translations: {
      en: { title: "DotCommand", description: "Powerful command shortcuts for VS Code" },
      ar: { title: "DotCommand", description: "اختصارات أوامر قوية لـ VS Code" },
      fr: { title: "DotCommand", description: "Raccourcis de commandes pour VS Code" },
      ru: { title: "DotCommand", description: "Мощные команды для VS Code" },
      de: { title: "DotCommand", description: "Leistungsstarke Befehle für VS Code" },
    },
  },
  {
    _id: "prod_dotenvy",
    slug: "dotenvy",
    extensionId: "dotenvy",
    category: "vscode",
    githubRepo: "kareem2099/dotenvy",
    keywords: [
      "dotenvy VS Code extension",
      ".env manager VS Code",
      "env file syntax highlighting VS Code",
      "mask secrets .env VS Code",
      "hide .env values screen share",
      "dotenv autocomplete VS Code",
    ],
    hasLicense: false,
    price: 0,
    order: 3,
    translations: {
      en: {
        title: "DotEnvy",
        description:
          "Free VS Code extension to manage .env files: mask sensitive secrets while screen sharing, validate keys, and edit environment variables safely",
      },
      ar: {
        title: "DotEnvy",
        description:
          "إضافة VS Code مجانية لإدارة ملفات .env: إخفاء المفاتيح الحساسة أثناء مشاركة الشاشة والتحقق من متغيرات البيئة وتعديلها بأمان",
      },
      fr: {
        title: "DotEnvy",
        description:
          "Extension VS Code gratuite pour gérer vos fichiers .env : masquez vos secrets en partage d'écran, validez les clés et éditez vos variables",
      },
      ru: {
        title: "DotEnvy",
        description:
          "Бесплатное расширение VS Code для работы с .env: скрытие секретов при демонстрации экрана, проверка ключей и безопасное редактирование",
      },
      de: {
        title: "DotEnvy",
        description:
          "Kostenlose VS Code-Erweiterung für .env-Dateien: Secrets beim Screen-Sharing maskieren, Schlüssel prüfen und Umgebungsvariablen sicher bearbeiten",
      },
    },
  },
  {
    _id: "prod_dotfetch",
    slug: "dotfetch",
    extensionId: "dotfetch",
    category: "vscode",
    githubRepo: "kareem2099/DotFetch",
    docsBranch: "main",
    hasLicense: false,
    price: 0,
    order: 4,
    translations: {
      en: { title: "DotFetch", description: "HTTP client for VS Code with environments, scripts and tests" },
      ar: { title: "DotFetch", description: "عميل HTTP داخل VS Code مع البيئات والسكربتات والاختبارات" },
      fr: { title: "DotFetch", description: "Client HTTP pour VS Code avec environnements, scripts et tests" },
      ru: { title: "DotFetch", description: "HTTP-клиент для VS Code с окружениями, скриптами и тестами" },
      de: { title: "DotFetch", description: "HTTP-Client für VS Code mit Umgebungen, Skripten und Tests" },
    },
  },
  {
    _id: "prod_dotreadme",
    slug: "dotreadme",
    extensionId: "dotreadme",
    category: "vscode",
    githubRepo: "kareem2099/DotReadme",
    hasLicense: false,
    price: 0,
    order: 5,
    translations: {
      en: { title: "DotReadme", description: "Preview and edit README files in VS Code" },
      ar: { title: "DotReadme", description: "معاينة وتحرير ملفات README في VS Code" },
      fr: { title: "DotReadme", description: "Prévisualisez les README dans VS Code" },
      ru: { title: "DotReadme", description: "Просмотр README в VS Code" },
      de: { title: "DotReadme", description: "README Vorschau in VS Code" },
    },
  },
  {
    _id: "prod_dotsense",
    slug: "dotsense",
    extensionId: "dotsense",
    category: "vscode",
    githubRepo: "kareem2099/dotsense",
    hasLicense: false,
    price: 0,
    order: 6,
    translations: {
      en: { title: "DotSense", description: "Smart code suggestions for VS Code" },
      ar: { title: "DotSense", description: "اقتراحات كود ذكية لـ VS Code" },
      fr: { title: "DotSense", description: "Suggestions de code intelligentes" },
      ru: { title: "DotSense", description: "Умные подсказки кода для VS Code" },
      de: { title: "DotSense", description: "Intelligente Code-Vorschläge" },
    },
  },
  {
    _id: "prod_dotshare",
    slug: "dotshare",
    extensionId: "dotshare",
    category: "vscode",
    githubRepo: "kareem2099/DotShare",
    docsBranch: "master",
    keywords: [
      "social media publishing", "mcp server", "ai agent skill", "claude code", "codex", "cursor", "antigravity",
      "linkedin", "x", "bluesky", "mastodon", "telegram", "discord", "dev.to",
    ],
    hasLicense: true,
    price: 0,
    order: 7,
    translations: {
      en: { title: "DotShare", description: "Write and publish posts to 7 platforms from VS Code or any AI agent" },
      ar: { title: "DotShare", description: "اكتب وانشر بوستات على 7 منصات من VS Code أو أي AI agent" },
      fr: { title: "DotShare", description: "Rédigez et publiez sur 7 plateformes depuis VS Code ou tout agent IA" },
      ru: { title: "DotShare", description: "Пишите и публикуйте посты на 7 платформах из VS Code или любого ИИ-агента" },
      de: { title: "DotShare", description: "Beiträge für 7 Plattformen aus VS Code oder jedem KI-Agenten schreiben und veröffentlichen" },
    },
  },
  {
    _id: "prod_dotscramble",
    slug: "dotscramble",
    category: "python",
    githubRepo: "kareem2099/DotScramble",
    openDesktopUrl: "https://www.opendesktop.org/p/2362477/",
    hasLicense: true,
    price: 10, // from $10 a month (DotScramble Max); the catalog in Core sets the real prices
    order: 8,
    translations: {
      en: { title: "DotScramble", description: "Powerful image privacy protection tool" },
      ar: { title: "DotScramble", description: "أداة قوية لحماية خصوصية الصور" },
      fr: { title: "DotScramble", description: "Outil puissant de protection de la confidentialité des images" },
      ru: { title: "DotScramble", description: "Мощный инструмент защиты изображений" },
      de: { title: "DotScramble", description: "Leistungsstarkes Tool zum Schutz der Bildprivatsphäre" },
    },
  },
  {
    _id: "prod_dotaegis",
    slug: "dotaegis",
    category: "python",
    githubRepo: "kareem2099/DotAegis",
    serviceUrl: "https://aegis.dotsuite.dev/",
    hasLicense: false,
    price: 0,
    order: 9,
    translations: {
      en: { title: "DotAegis", description: "AI-powered secret detection & credential leak prevention" },
      ar: { title: "DotAegis", description: "محرك ذكي لكشف تسريب المفاتيح والبيانات الحساسة بالذكاء الاصطناعي" },
      fr: { title: "DotAegis", description: "Détection des fuites de clés secrètes propulsée par l'IA" },
      ru: { title: "DotAegis", description: "ИИ-обнаружение утечек секретов и учетных данных в реальном времени" },
      de: { title: "DotAegis", description: "KI-gestützte Erkennung von Secret- und Credential-Leaks" },
    },
  },
  {
    _id: "prod_dotghostboard",
    slug: "dotghostboard",
    category: "python",
    githubRepo: "kareem2099/DotGhostBoard",
    openDesktopUrl: "https://www.opendesktop.org/p/2353623/",
    platforms: "Linux",
    license: "Apache-2.0",
    keywords: [
      "clipboard manager for Linux",
      "encrypted clipboard manager",
      "Kali Linux clipboard manager",
      "password vault",
      "clipboard history",
      "secret detector",
    ],
    hasLicense: false,
    price: 0,
    order: 10,
    translations: {
      en: {
        title: "DotGhostBoard",
        description: "Advanced cryptographic & privacy-first clipboard manager for Linux with hardware-level secure wiping",
      },
      ar: {
        title: "DotGhostBoard",
        description: "مدير حافظة متطور ومشفّر لنظام لينكس يركز على الخصوصية مع مسح آمن للبيانات الحساسة",
      },
      fr: {
        title: "DotGhostBoard",
        description: "Gestionnaire de presse-papiers cryptographique et respectueux de la vie privée pour Linux",
      },
      ru: {
        title: "DotGhostBoard",
        description: "Продвинутый криптографический менеджер буфера обмена для Linux с защитой конфиденциальности",
      },
      de: {
        title: "DotGhostBoard",
        description: "Fortschrittlicher kryptografischer und datenschutzorientierter Zwischenablage-Manager für Linux",
      },
    },
  },
  {
    _id: "prod_dotmorph",
    slug: "dotmorph",
    category: "python",
    githubRepo: "kareem2099/DotMorph",
    openDesktopUrl: "https://www.opendesktop.org/p/2380213/",
    platforms: "Linux",
    license: "Apache-2.0",
    keywords: [
      "file converter for Linux",
      "radial menu",
      "PDF to PNG",
      "HEIC to JPG",
      "SVG to PNG",
      "SVG to PDF",
      "video to GIF",
      "MOV to MP4",
      "DOCX to PDF",
      "Markdown to PDF",
      "compress PDF",
      "Nautilus right-click convert",
      "GNOME Wayland",
    ],
    hasLicense: false,
    price: 0,
    order: 11,
    translations: {
      en: {
        title: "DotMorph",
        description: "Radial-menu file converter for Linux: 440+ conversions for images, PDF, SVG, video, audio and Office files from your file manager, a hotkey or a screen-edge dock",
        seoTitle: "DotMorph: Free Offline File Converter for Linux",
        seoDescription:
          "Free, offline file converter for Linux: 440+ conversions across 53 formats from a right-click radial menu in Nautilus, Dolphin, Thunar or Nemo.",
      },
      ar: {
        title: "DotMorph",
        description: "محوّل ملفات لنظام لينكس بقائمة دائرية: أكثر من 440 تحويلاً للصور وPDF وSVG والفيديو والصوت وملفات Office من مدير الملفات أو اختصار لوحة المفاتيح أو شريط جانبي على حافة الشاشة",
        seoTitle: "DotMorph: محوّل ملفات مجاني يعمل دون إنترنت على لينكس",
        seoDescription:
          "محوّل ملفات مجاني لنظام لينكس يعمل دون إنترنت: أكثر من 440 تحويلاً بين 53 صيغة من قائمة دائرية بالزر الأيمن في Nautilus وDolphin وThunar وNemo.",
      },
      fr: {
        title: "DotMorph",
        description: "Convertisseur de fichiers pour Linux avec menu radial : plus de 440 conversions d'images, PDF, SVG, vidéo, audio et documents Office depuis le gestionnaire de fichiers, un raccourci ou un dock en bord d'écran",
        seoTitle: "DotMorph : convertisseur de fichiers hors ligne pour Linux",
        seoDescription:
          "Convertisseur de fichiers gratuit et hors ligne pour Linux : plus de 440 conversions entre 53 formats, au clic droit dans Nautilus, Dolphin, Thunar ou Nemo.",
      },
      ru: {
        title: "DotMorph",
        description: "Конвертер файлов для Linux с радиальным меню: более 440 преобразований изображений, PDF, SVG, видео, аудио и документов Office из файлового менеджера, по горячей клавише или с края экрана",
        seoTitle: "DotMorph: бесплатный офлайн-конвертер файлов для Linux",
        seoDescription:
          "Бесплатный офлайн-конвертер файлов для Linux: более 440 преобразований между 53 форматами по правому клику в Nautilus, Dolphin, Thunar или Nemo.",
      },
      de: {
        title: "DotMorph",
        description: "Dateikonverter für Linux mit Radialmenü: über 440 Konvertierungen für Bilder, PDF, SVG, Video, Audio und Office-Dateien aus dem Dateimanager, per Tastenkürzel oder über ein Dock am Bildschirmrand",
        seoTitle: "DotMorph: Kostenloser Offline-Dateikonverter für Linux",
        seoDescription:
          "Kostenloser Offline-Dateikonverter für Linux: über 440 Konvertierungen zwischen 53 Formaten per Rechtsklick-Radialmenü in Nautilus, Dolphin, Thunar oder Nemo.",
      },
    },
  },
];
