import type { SiteLocale } from "@/lib/seo";

export type InteractiveToolSlug =
  | "env-validator"
  | "curl-converter"
  | "social-post-checker"
  | "image-privacy"
  | "password-generator"
  | "vscode-shortcuts"
  | "cron-builder";

export type FreeToolSlug = InteractiveToolSlug | "linux-converter";

export interface FreeToolFaq {
  q: string;
  a: string;
}

export interface FreeToolConfig {
  slug: FreeToolSlug;
  productSlug: string;
  productName: string;
  productIsMobile?: boolean;
  productCategoryLabel: string;
  icon: string;
  accent: string;
  ogCategory: "vscode" | "python" | "android" | "default";
  updatedAt: string;
  keywords: string[];
  title: Record<SiteLocale, string>;
  shortName: Record<SiteLocale, string>;
  metaTitle: Record<SiteLocale, string>;
  description: Record<SiteLocale, string>;
  /** Shorter meta descriptions (about 155 characters) where the description runs long */
  metaDescription?: Partial<Record<SiteLocale, string>>;
  ctaHeadline: Record<SiteLocale, string>;
  ctaBody: Record<SiteLocale, string>;
  faqs: FreeToolFaq[];
}

export const freeTools: FreeToolConfig[] = [
  {
    slug: "env-validator",
    productSlug: "dotenvy",
    productName: "DotEnvy",
    productCategoryLabel: "VS Code Extension",
    icon: "🔐",
    accent: "emerald",
    ogCategory: "vscode",
    updatedAt: "2026-12-12",
    keywords: [
      "env file validator online",
      "check .env syntax",
      "dotenv formatter",
      "mask env secrets",
      "hide .env values screenshot",
      "DotEnvy VS Code",
    ],
    shortName: {
      en: ".env Validator & Masker",
      ar: "فاحص وإخفاء ملفات .env",
      fr: "Validateur & Masqueur .env",
      de: ".env-Validator & Maskierer",
      ru: "Валидатор и маскировщик .env",
    },
    title: {
      en: "Free Online .env Validator, Formatter & Secret Masker",
      ar: "فاحص ومنسّق ملفات .env وإخفاء الأسرار أونلاين مجاناً",
      fr: "Validateur, formateur et masqueur de secrets .env en ligne",
      de: "Kostenloser Online .env-Validator, Formatierer & Secret-Maskierer",
      ru: "Бесплатный онлайн-валидатор, форматтер и маскировщик .env",
    },
    metaTitle: {
      en: "Free .env Validator, Formatter & Secret Masker",
      ar: "فاحص ملفات .env وإخفاء المفاتيح أونلاين",
      fr: "Validateur et masqueur .env en ligne gratuit",
      de: ".env-Validator & Secret-Maskierer (kostenlos)",
      ru: "Валидатор и маскировщик .env онлайн",
    },
    metaDescription: {
      en: "Validate .env syntax, catch duplicate keys and leaked tokens, format variables and mask secrets for screen sharing, all locally in your browser.",
    },
    description: {
      en: "Validate .env syntax, catch duplicate keys and leaked API tokens, sort & format variables, and mask sensitive values for safe screen sharing — 100% locally in your browser.",
      ar: "افحص أخطاء ملفات .env واكتشف المفاتيح المكررة أو المسرّبة، نسّق المتغيرات، وأخفِ القيم الحساسة قبل مشاركة الشاشة — 100% محلياً في متصفحك بدون رفع أي بيانات.",
      fr: "Validez la syntaxe .env, détectez les clés dupliquées et fuites d'API, formatez et masquez les secrets localement dans votre navigateur.",
      de: "Prüfen Sie .env-Syntax, erkennen Sie doppelte Schlüssel und geleakte API-Keys und maskieren Sie Secrets 100% lokal im Browser.",
      ru: "Проверяйте синтаксис .env, находите дубликаты и утечки ключей, форматируйте и маскируйте секреты локально в браузере.",
    },
    ctaHeadline: {
      en: "Want automatic .env protection right inside VS Code?",
      ar: "عايز حماية وتنسيق تلقائي لملفات .env جوه VS Code مباشرةً؟",
      fr: "Envie d'une protection .env directement dans VS Code ?",
      de: "Automatischer .env-Schutz direkt in VS Code?",
      ru: "Нужна защита .env прямо внутри VS Code?",
    },
    ctaBody: {
      en: "Install DotEnvy for free to mask secrets while screen sharing, validate keys as you type, and pair it with DotAegis for AI secret leak prevention.",
      ar: "ثبّت إضافة DotEnvy مجاناً لإخفاء الأسرار أثناء مشاركة الشاشة وفحص المتغيرات لحظياً داخل VS Code.",
      fr: "Installez DotEnvy gratuitement pour masquer vos secrets et valider vos variables en direct dans VS Code.",
      de: "Installieren Sie DotEnvy kostenlos für direktes Maskieren und Validieren von .env-Dateien in VS Code.",
      ru: "Установите DotEnvy бесплатно для маскировки секретов и проверки .env прямо в VS Code.",
    },
    faqs: [
      {
        q: "Does this .env validator upload my secrets to any server?",
        a: "Never. All parsing, secret detection, formatting, and masking run 100% locally in JavaScript inside your browser tab. Zero network requests are made with your .env content.",
      },
      {
        q: "What issues does the .env validator detect?",
        a: "It catches invalid key names, missing '=' delimiters, duplicate keys that silently override earlier values, unquoted values with spaces or inline '#', and common leaked credential patterns (AWS, Stripe, GitHub, OpenAI/Google keys, JWTs).",
      },
      {
        q: "How can I safely share a screenshot of my .env file?",
        a: "Toggle 'Mask Secrets' to replace every value with masked bullets while preserving key names and structure, or export a safe .env.example template in one click.",
      },
    ],
  },
  {
    slug: "curl-converter",
    productSlug: "dotfetch",
    productName: "DotFetch",
    productCategoryLabel: "VS Code HTTP Client",
    icon: "⚡",
    accent: "blue",
    ogCategory: "vscode",
    updatedAt: "2026-12-12",
    keywords: [
      "curl to fetch converter",
      "curl to python requests",
      "curl to axios online",
      "curl command parser",
      "curl to go http",
      "DotFetch VS Code",
    ],
    shortName: {
      en: "cURL to Code Converter",
      ar: "محوّل cURL إلى كود",
      fr: "Convertisseur cURL en code",
      de: "cURL-zu-Code-Konverter",
      ru: "Конвертер cURL в код",
    },
    title: {
      en: "Free Online cURL to Fetch, Axios, Python & Go Converter",
      ar: "محوّل أوامر cURL إلى Fetch و Axios و Python و Go أونلاين مجاناً",
      fr: "Convertisseur cURL vers Fetch, Axios, Python et Go gratuit",
      de: "Kostenloser cURL-zu-Fetch, Axios, Python & Go Konverter",
      ru: "Бесплатный конвертер cURL в Fetch, Axios, Python и Go",
    },
    metaTitle: {
      en: "cURL to Fetch, Axios, Python & Go Converter",
      ar: "محوّل cURL إلى Fetch وAxios وPython",
      fr: "Convertir cURL en Fetch, Axios, Python et Go",
      de: "cURL in Fetch, Axios, Python & Go umwandeln",
      ru: "Конвертер cURL в Fetch, Axios, Python Requests и Go",
    },
    metaDescription: {
      en: "Paste a cURL command to inspect headers, query, auth and JSON body, then convert it to JavaScript fetch, Axios, Python requests or Go code.",
    },
    description: {
      en: "Paste any cURL command to inspect headers, query parameters, auth, and JSON body — and convert it instantly to clean JavaScript fetch, Axios, Python requests, or Go code.",
      ar: "الصق أي أمر cURL لتحليل الـ Headers والـ Query Params والـ JSON Body وتحويله فوراً إلى كود JavaScript Fetch أو Axios أو Python Requests أو Go — 100% في المتصفح.",
      fr: "Collez une commande cURL pour inspecter en-têtes et corps JSON et la convertir instantanément en fetch, Axios, Python ou Go.",
      de: "Fügen Sie einen cURL-Befehl ein und wandeln Sie ihn sofort lokal in JavaScript fetch, Axios, Python requests oder Go um.",
      ru: "Вставьте любую команду cURL для мгновенной конвертации в JavaScript fetch, Axios, Python requests или Go.",
    },
    ctaHeadline: {
      en: "Test & save HTTP requests right inside VS Code (no Postman bloat)",
      ar: "اختبر واحفظ طلبات الـ API جوه VS Code مباشرةً (بديل Postman خفيف ومجاني)",
      fr: "Testez vos API directement dans VS Code sans Postman",
      de: "Testen Sie HTTP-Requests direkt in VS Code — ohne Postman",
      ru: "Тестируйте HTTP-запросы прямо в VS Code без Postman",
    },
    ctaBody: {
      en: "DotFetch is an open-source VS Code HTTP client with environments, pre-request scripts, and automated tests — zero cloud accounts required.",
      ar: "DotFetch عميل HTTP مفتوح المصدر داخل VS Code يدعم البيئات والسكربتات والاختبارات بدون إجبار على حساب سحابي.",
      fr: "DotFetch est un client HTTP open source pour VS Code avec environnements, scripts et tests automatisés.",
      de: "DotFetch ist ein Open-Source HTTP-Client für VS Code mit Umgebungen, Skripten und Tests.",
      ru: "DotFetch — Open-Source HTTP-клиент для VS Code с окружениями, скриптами и тестами.",
    },
    faqs: [
      {
        q: "Which cURL flags are supported by this converter?",
        a: "It supports -X/--request, -H/--header, -d/--data/--data-raw/--data-binary/--data-urlencode, -u/--user (Basic Auth), -b/--cookie, -A/--user-agent, and multi-line backslash-continued commands copied directly from Chrome DevTools.",
      },
      {
        q: "Is my API token or cURL command sent to a backend?",
        a: "No. Everything is parsed and converted locally in your browser with zero external requests.",
      },
    ],
  },
  {
    slug: "social-post-checker",
    productSlug: "dotshare",
    productName: "DotShare",
    productCategoryLabel: "VS Code & MCP Publisher",
    icon: "📣",
    accent: "purple",
    ogCategory: "vscode",
    updatedAt: "2026-12-13",
    keywords: [
      "social media character counter",
      "X Twitter LinkedIn Bluesky character limit",
      "Mastodon character counter",
      "LinkedIn see more fold checker",
      "multi platform post preview",
      "DotShare MCP",
    ],
    shortName: {
      en: "7-Platform Post Checker",
      ar: "فاحص طول البوست لـ 7 منصات",
      fr: "Vérificateur de posts 7 plateformes",
      de: "7-Plattform-Post-Checker",
      ru: "Проверка постов для 7 платформ",
    },
    title: {
      en: "Multi-Platform Social Post Length & Preview Checker (7 Platforms)",
      ar: "فاحص طول ومعاينة البوستات على 7 منصات في نفس الوقت",
      fr: "Vérificateur de longueur et aperçu de posts pour 7 plateformes",
      de: "Multi-Plattform Social-Post-Längen- & Vorschau-Checker",
      ru: "Проверка длины и превью постов для 7 платформ сразу",
    },
    metaTitle: {
      en: "Post Character Counter for X, Bluesky & More",
      ar: "عداد حروف البوستات لـ X وLinkedIn وBluesky",
      fr: "Compteur de caractères pour X, Bluesky et plus",
      de: "Zeichenzähler für X, Bluesky, LinkedIn & mehr",
      ru: "Счётчик символов для X, Bluesky и других",
    },
    metaDescription: {
      en: "Check character limits, the 23-character link rule and thread splits for X, LinkedIn, Bluesky, Mastodon, Dev.to, Telegram and Discord at once.",
    },
    description: {
      en: "Write once and check exact character limits, URL counting rules (t.co 23 chars), LinkedIn fold previews, and thread splits across X, LinkedIn, Bluesky, Mastodon, Dev.to, Telegram, and Discord.",
      ar: "اكتب البوست مرة واحدة وشوف حدود الحروف الدقيقة، وحساب روابط X (23 حرف)، ومعاينة LinkedIn و Bluesky و Mastodon و Dev.to و Telegram و Discord في لحظة.",
      fr: "Rédigez une fois et vérifiez les limites sur X, LinkedIn, Bluesky, Mastodon, Dev.to, Telegram et Discord simultanément.",
      de: "Einmal schreiben und Zeichenlimits auf X, LinkedIn, Bluesky, Mastodon, Dev.to, Telegram und Discord live prüfen.",
      ru: "Напишите пост один раз и проверьте лимиты символов для X, LinkedIn, Bluesky, Mastodon, Dev.to, Telegram и Discord.",
    },
    ctaHeadline: {
      en: "Publish to all 7 platforms from VS Code or Claude Code / Cursor",
      ar: "انشر على الـ 7 منصات بضغطة واحدة من VS Code أو أي AI Agent (MCP)",
      fr: "Publiez sur les 7 plateformes depuis VS Code ou un agent IA",
      de: "Auf allen 7 Plattformen aus VS Code oder KI-Agenten veröffentlichen",
      ru: "Публикуйте на 7 платформах из VS Code или ИИ-агента через MCP",
    },
    ctaBody: {
      en: "DotShare lets developers draft, preview, and publish release updates across X, LinkedIn, Bluesky, Mastodon, Dev.to, Telegram, and Discord from VS Code or via MCP.",
      ar: "أداة DotShare بتربط VS Code و Claude Code و Cursor و Antigravity بحساباتك لنشر التحديثات على 7 منصات في خطوة واحدة.",
      fr: "DotShare connecte VS Code et vos agents IA (MCP) pour publier sur 7 plateformes en une seule action.",
      de: "DotShare verbindet VS Code und MCP-KI-Agenten, um Beiträge auf 7 Plattformen gleichzeitig zu veröffentlichen.",
      ru: "DotShare подключает VS Code и MCP-агентов для публикации на 7 платформах одновременно.",
    },
    faqs: [
      {
        q: "How does X (Twitter) count links in the 280-character limit?",
        a: "X wraps every HTTP/HTTPS URL with t.co and always counts each link as exactly 23 characters regardless of its original length. This checker automatically applies X's 23-character link rule.",
      },
      {
        q: "Where does LinkedIn truncate posts with 'See more'?",
        a: "LinkedIn typically folds feed posts after roughly 210 characters (or 3 lines). Keep your hook above the fold to maximize engagement.",
      },
      {
        q: "Why does an emoji count as 2 characters on X?",
        a: "X weights characters: Latin, Arabic and most European scripts count as 1, while emoji and Chinese, Japanese or Korean characters count as 2. Mastodon and X also count every link as 23 characters. The checker applies both rules.",
      },
      {
        q: "What happens when a post is too long for X, Bluesky or Mastodon?",
        a: "The checker shows the thread DotShare would post instead: each part fits the limit, keeps links whole and ends with its number, such as (1/3). It uses the same counting and splitting DotShare runs before it publishes.",
      },
    ],
  },
  {
    slug: "image-privacy",
    productSlug: "dotscramble",
    productName: "DotScramble",
    productCategoryLabel: "Desktop Image Privacy",
    icon: "🛡️",
    accent: "rose",
    ogCategory: "python",
    updatedAt: "2026-12-12",
    keywords: [
      "remove exif metadata online offline",
      "strip GPS from photo browser",
      "blur image sensitive info online",
      "pixelate screenshot privacy",
      "clean image metadata",
      "DotScramble",
    ],
    shortName: {
      en: "Image EXIF Stripper & Blur",
      ar: "مسح بيانات الصور والتشويش أوفلاين",
      fr: "Nettoyeur EXIF & Floutage local",
      de: "EXIF-Entferner & Bild-Blur",
      ru: "Удаление EXIF и размытие фото",
    },
    title: {
      en: "100% Offline Image EXIF Metadata Stripper & Privacy Blur Tool",
      ar: "أداة مسح بيانات EXIF/GPS وتشويش الأجزاء الحساسة في الصور أوفلاين 100%",
      fr: "Suppression EXIF et floutage d'images 100% hors ligne",
      de: "100% Offline Bild-EXIF-Entferner & Datenschutz-Blur-Tool",
      ru: "100% офлайн удаление EXIF-метаданных и размытие областей фото",
    },
    metaTitle: {
      en: "Remove EXIF Metadata & Blur Images Offline",
      ar: "مسح بيانات EXIF وتشويش الصور أوفلاين",
      fr: "Supprimer l'EXIF et flouter une image hors ligne",
      de: "EXIF entfernen & Bildbereiche lokal verpixeln",
      ru: "Удалить EXIF и скрыть области на фото офлайн",
    },
    metaDescription: {
      en: "Strip hidden EXIF and GPS metadata and blur or pixelate sensitive areas in photos and screenshots, processed locally in your browser with no upload.",
      ar: "امسح بيانات EXIF وGPS المخفية وارسم تشويشاً أو بيكسل على البيانات الحساسة في الصور، والمعالجة كلها على جهازك بدون رفع الصورة.",
    },
    description: {
      en: "Strip hidden EXIF/GPS camera metadata and draw permanent blur or pixelation boxes over sensitive areas on screenshots and photos — processed 100% locally in your browser canvas, zero uploads.",
      ar: "امسح بيانات الكاميرا والموقع المخفية (EXIF/GPS) وارسم مربعات تشويش أو بيكسل دائمة على البيانات الحساسة في الصور والـ Screenshots — معالجة 100% على جهازك بدون رفع الصورة لأي سيرفر.",
      fr: "Supprimez les métadonnées EXIF/GPS et floutez les zones sensibles directement dans votre navigateur sans aucun téléversement.",
      de: "Entfernen Sie EXIF/GPS-Daten und verpixeln Sie sensible Bereiche direkt im Browser — ohne Upload.",
      ru: "Удалите скрытые EXIF/GPS-данные и замажьте приватные области прямо в браузере без загрузки на сервер.",
    },
    ctaHeadline: {
      en: "Need batch cryptographic image scrambling & desktop protection?",
      ar: "محتاج حماية وتشفير متقدم للصور على جهازك بـ DotScramble؟",
      fr: "Besoin de protection d'images avancée sur ordinateur ?",
      de: "Erweiterter Bild-Privatsphäreschutz auf dem Desktop?",
      ru: "Нужна продвинутая защита изображений на компьютере?",
    },
    ctaBody: {
      en: "DotScramble brings heavyweight offline image privacy protection to your desktop for sensitive visuals and batch workflows.",
      ar: "أداة DotScramble بتديك حماية خصوصية متقدمة للصور على الكمبيوتر أوفلاين بالكامل.",
      fr: "DotScramble protège la confidentialité de vos images localement sur ordinateur.",
      de: "DotScramble bietet leistungsstarken lokalen Bildschutz für den Desktop.",
      ru: "DotScramble обеспечивает мощную локальную защиту приватности изображений на ПК.",
    },
    faqs: [
      {
        q: "Are my photos uploaded to any server when I strip EXIF or blur them?",
        a: "No! Your image is loaded directly into an HTML5 Canvas inside your browser memory. When exported, a brand-new image file is generated without any EXIF, GPS, camera model, or ICC metadata.",
      },
      {
        q: "Is pixelation/redaction reversible after downloading?",
        a: "No. Redacted regions are permanently baked into the exported pixels (and solid black-box mode completely overwrites the underlying pixels).",
      },
    ],
  },
  {
    slug: "password-generator",
    productSlug: "dotghostboard",
    productName: "DotGhostBoard",
    productCategoryLabel: "Linux & Android Vault",
    icon: "🔑",
    accent: "amber",
    ogCategory: "python",
    updatedAt: "2026-12-12",
    keywords: [
      "cryptographic password generator",
      "recovery key generator",
      "diceware passphrase generator",
      "password entropy calculator",
      "API secret token generator",
      "DotGhostBoard",
    ],
    shortName: {
      en: "Password & Recovery Key Gen",
      ar: "مولّد كلمات السر ومفاتيح الاسترداد",
      fr: "Générateur mots de passe & clés",
      de: "Passwort- & Recovery-Key-Generator",
      ru: "Генератор паролей и ключей",
    },
    title: {
      en: "Cryptographic Password, Passphrase & Recovery Key Generator",
      ar: "مولّد كلمات مرور وعبارات سرية ومفاتيح استرداد بتشفير Web Crypto",
      fr: "Générateur cryptographique de mots de passe et clés de récupération",
      de: "Kryptografischer Passwort-, Passphrase- & Recovery-Key-Generator",
      ru: "Криптографический генератор паролей, фраз и ключей восстановления",
    },
    metaTitle: {
      en: "Password, Passphrase & API Secret Generator",
      ar: "مولّد كلمات سر ومفاتيح API محلياً",
      fr: "Générateur de mots de passe et clés API",
      de: "Passwort-, Passphrase- & API-Secret-Generator",
      ru: "Генератор паролей и API-ключей",
    },
    metaDescription: {
      en: "Generate strong passwords, passphrases, recovery keys and hex or base64 API secrets with the browser's Web Crypto, with live entropy in bits.",
    },
    description: {
      en: "Generate high-entropy passwords, memorable passphrases, formatted recovery keys, and hex/base64 API secrets using browser Web Crypto (CSPRNG) with real-time entropy bit calculations.",
      ar: "ولّد كلمات مرور عالية القوة، عبارات سرية سهلة الحفظ، مفاتيح استرداد، ومفاتيح API باستخدام Web Crypto API محلياً مع حساب دقيق لعدد بتات العشوائية (Entropy).",
      fr: "Générez des mots de passe, phrases secrètes et clés API à haute entropie via Web Crypto, 100% localement.",
      de: "Erstellen Sie sichere Passwörter, Passphrasen und API-Secrets per Web Crypto mit Echtzeit-Entropie-Berechnung.",
      ru: "Генерируйте стойкие пароли, парольные фразы и API-токены через Web Crypto с расчётом энтропии.",
    },
    ctaHeadline: {
      en: "Keep copied secrets encrypted & auto-wiped with DotGhostBoard",
      ar: "احفظ كلماتك ونسخ الحافظة مشفّرة وبمسح آمن تلقائي مع DotGhostBoard",
      fr: "Protégez votre presse-papiers chiffré avec DotGhostBoard",
      de: "Zwischenablage verschlüsseln & sicher löschen mit DotGhostBoard",
      ru: "Шифруйте буфер обмена с автоочисткой через DotGhostBoard",
    },
    ctaBody: {
      en: "Copying passwords leaves traces in plain clipboard history. DotGhostBoard is a cryptographic, privacy-first clipboard manager & offline vault for Linux and Android.",
      ar: "نسخ كلمات المرور بيترك أثر مكشوف في سجل الحافظة العادي. DotGhostBoard مدير حافظة وخزنة مشفّرة أوفلاين للينكس وأندرويد.",
      fr: "DotGhostBoard chiffre votre presse-papiers et efface automatiquement les secrets sur Linux et Android.",
      de: "DotGhostBoard schützt Ihre Zwischenablage kryptografisch mit sicherem Löschen auf Linux und Android.",
      ru: "DotGhostBoard — криптографический менеджер буфера обмена и офлайн-сейф для Linux и Android.",
    },
    faqs: [
      {
        q: "How random are passwords generated by this tool?",
        a: "It exclusively uses window.crypto.getRandomValues() (the OS-backed cryptographically secure random number generator) with rejection sampling to eliminate modulo bias — never Math.random().",
      },
      {
        q: "How many bits of entropy is considered strong?",
        a: "At least 75+ bits for everyday logins, 90+ bits for master passwords, and 128–256 bits for API secrets and cryptographic recovery keys.",
      },
    ],
  },
  {
    slug: "vscode-shortcuts",
    productSlug: "dotcommand",
    productName: "DotCommand",
    productCategoryLabel: "VS Code Shortcuts",
    icon: "⌨️",
    accent: "cyan",
    ogCategory: "vscode",
    updatedAt: "2026-12-12",
    keywords: [
      "vscode keybindings json generator",
      "vscode custom shortcut builder",
      "vscode keybindings when clause",
      "visual studio code keyboard shortcuts json",
      "DotCommand VS Code",
    ],
    shortName: {
      en: "VS Code Keybindings Builder",
      ar: "باني اختصارات VS Code",
      fr: "Générateur keybindings.json",
      de: "VS Code Keybindings-Builder",
      ru: "Конструктор keybindings.json",
    },
    title: {
      en: "Visual VS Code keybindings.json Shortcut Builder",
      ar: "باني ملف اختصارات VS Code (`keybindings.json`) بواجهة مرئية",
      fr: "Constructeur visuel de raccourcis VS Code (keybindings.json)",
      de: "Visueller VS Code keybindings.json Shortcut-Builder",
      ru: "Визуальный конструктор keybindings.json для VS Code",
    },
    metaTitle: {
      en: "VS Code keybindings.json Generator",
      ar: "مولّد keybindings.json لـ VS Code",
      fr: "Générateur keybindings.json pour VS Code",
      de: "VS Code keybindings.json erstellen",
      ru: "Генератор keybindings.json для VS Code",
    },
    metaDescription: {
      en: "Press a key combination, pick a VS Code command and when clause, and get a valid keybindings.json entry to paste into VS Code or Cursor.",
    },
    description: {
      en: "Press any key combination on your keyboard, pick a VS Code command and `when` context clause, and generate clean, valid keybindings.json ready to paste into Visual Studio Code or Cursor.",
      ar: "اضغط أي اختصار على الكيبورد، اختار الأمر وشرط `when` المناسب، وانسخ ملف `keybindings.json` جاهز وسليم 100% للصق مباشرةً في VS Code أو Cursor.",
      fr: "Enregistrez vos touches, choisissez une commande et une clause `when`, et générez un fichier keybindings.json valide.",
      de: "Tastenkombination aufnehmen, VS Code-Befehl und `when`-Bedingung wählen und sauberes keybindings.json kopieren.",
      ru: "Запишите комбинацию клавиш, выберите команду и условие `when` и скопируйте готовый keybindings.json.",
    },
    ctaHeadline: {
      en: "Supercharge custom commands & workflows inside VS Code",
      ar: "ضاعف سرعتك بأوامر واختصارات احترافية جوه VS Code مع DotCommand",
      fr: "Boostez vos commandes dans VS Code avec DotCommand",
      de: "Leistungsstarke Befehle & Shortcuts in VS Code mit DotCommand",
      ru: "Мощные команды и шорткаты в VS Code с DotCommand",
    },
    ctaBody: {
      en: "Install DotCommand to turn repetitive multi-step editor and terminal actions into instant VS Code command shortcuts.",
      ar: "ثبّت إضافة DotCommand المجانية لتحويل خطوات الشغل المتكررة لاختصارات فورية داخل VS Code.",
      fr: "Installez DotCommand gratuitement pour créer des raccourcis de commandes puissants dans VS Code.",
      de: "Installieren Sie DotCommand kostenlos für schnelle Befehls-Shortcuts direkt in VS Code.",
      ru: "Установите DotCommand бесплатно для быстрого запуска сложных команд в VS Code.",
    },
    faqs: [
      {
        q: "Where do I paste the generated keybindings.json in VS Code?",
        a: "Open the Command Palette (Ctrl+Shift+P or Cmd+Shift+P), run 'Preferences: Open Keyboard Shortcuts (JSON)', and paste the entries inside the root [ ... ] array.",
      },
      {
        q: "What is a 'when' clause in VS Code keybindings?",
        a: "A 'when' clause controls when a shortcut is active — for example 'editorTextFocus' only fires while typing in a code editor, preventing conflicts with the terminal or sidebar.",
      },
    ],
  },
  {
    slug: "cron-builder",
    productSlug: "dotreminder",
    productName: "DotReminder",
    productCategoryLabel: "Android Planner App",
    productIsMobile: true,
    icon: "⏰",
    accent: "indigo",
    ogCategory: "android",
    updatedAt: "2026-12-12",
    keywords: [
      "cron expression builder",
      "cron schedule human readable",
      "next cron run times calculator",
      "recurring schedule generator",
      "crontab guru alternative",
      "DotReminder Android",
    ],
    shortName: {
      en: "Cron & Schedule Builder",
      ar: "باني جداول Cron والتذكيرات",
      fr: "Générateur Cron & Planning",
      de: "Cron- & Zeitplan-Builder",
      ru: "Конструктор Cron-расписаний",
    },
    title: {
      en: "Visual Cron Expression & Recurring Schedule Builder",
      ar: "باني ومفسّر تعبيرات Cron والجداول المتكررة أونلاين",
      fr: "Constructeur visuel d'expressions Cron et planifications récurrentes",
      de: "Visueller Cron-Expression- & Zeitplan-Builder",
      ru: "Визуальный конструктор Cron-выражений и расписаний",
    },
    metaTitle: {
      en: "Cron Expression Builder & Next Run Times",
      ar: "باني ومفسّر Cron مع أقرب مواعيد تشغيل",
      fr: "Générateur Cron et prochaines exécutions",
      de: "Cron-Generator & nächste Ausführungszeiten",
      ru: "Генератор Cron и расчёт следующих запусков",
    },
    metaDescription: {
      en: "Build and decode 5-field cron expressions visually, read them in plain English or Arabic, and see the next 5 run times in your timezone.",
    },
    description: {
      en: "Build and decode 5-field cron expressions visually, read plain-English and Arabic explanations, and preview the exact next 5 execution times in your local timezone.",
      ar: "ابني وافهم تعبيرات Cron المكونة من 5 خانات بواجهة سهلة مع شرح واضح بالعربي والإنجليزي وحساب دقيق لأقرب 5 مواعيد تشغيل بتوقيت جهازك المحلي.",
      fr: "Créez et décodez des expressions Cron à 5 champs et prévisualisez les 5 prochaines exécutions dans votre fuseau horaire.",
      de: "Erstellen und entschlüsseln Sie 5-teilige Cron-Ausdrücke und sehen Sie die nächsten 5 Laufzeiten in Ihrer Zeitzone.",
      ru: "Создавайте и расшифровывайте 5-польные Cron-выражения с просмотром следующих 5 запусков в вашем часовом поясе.",
    },
    ctaHeadline: {
      en: "Want recurring reminders & smart calendar planning on your phone?",
      ar: "عايز تذكيرات متكررة وتخطيط ذكي على موبايلك الأندرويد؟",
      fr: "Des rappels récurrents intelligents sur votre téléphone Android ?",
      de: "Wiederkehrende Erinnerungen & Kalenderplanung auf Android?",
      ru: "Умные повторяющиеся напоминания на вашем Android?",
    },
    ctaBody: {
      en: "Get DotReminder on Google Play to organize daily tasks, custom repeat schedules, and upcoming calendar plans effortlessly.",
      ar: "حمّل تطبيق DotReminder على أندرويد لترتيب مهامك اليومية وتذكيراتك المتكررة والتقويم في مكان واحد نظيف وسريع.",
      fr: "Téléchargez DotReminder sur Google Play pour gérer tâches, rappels récurrents et calendrier au même endroit.",
      de: "Holen Sie sich DotReminder bei Google Play für Aufgaben, wiederkehrende Erinnerungen und Kalenderplanung.",
      ru: "Скачайте DotReminder в Google Play для задач, повторяющихся напоминаний и планирования календаря.",
    },
    faqs: [
      {
        q: "What are the 5 fields in a standard cron expression?",
        a: "From left to right: Minute (0–59), Hour (0–23), Day of Month (1–31), Month (1–12), and Day of Week (0–6, where 0 is Sunday).",
      },
      {
        q: "What timezone are the next 5 run times shown in?",
        a: "They are calculated live using your browser's local timezone (with your IANA timezone displayed next to the results).",
      },
    ],
  },
  {
    slug: "linux-converter",
    productSlug: "dotmorph",
    productName: "DotMorph",
    productCategoryLabel: "Linux Radial File Converter",
    icon: "🔄",
    accent: "teal",
    ogCategory: "python",
    updatedAt: "2026-12-12",
    keywords: [
      "linux file converter",
      "ubuntu convert files command line",
      "convert heic to jpg linux",
      "compress pdf linux",
      "mov to mp4 linux",
      "DotMorph",
    ],
    shortName: {
      en: "Linux File Converter Guides",
      ar: "أدلة تحويل الملفات على لينكس",
      fr: "Guides conversion Linux",
      de: "Linux Dateikonverter-Guides",
      ru: "Гайды конвертации в Linux",
    },
    title: {
      en: "Linux Offline File Converter Guides (24 Essential Conversions)",
      ar: "أدلة تحويل الملفات على لينكس أوفلاين (24 تحويل أساسي بأوامر CLI + DotMorph)",
      fr: "Guides de conversion de fichiers hors ligne sur Linux (24 formats)",
      de: "Offline Linux-Dateikonverter-Anleitungen (24 wichtige Formate)",
      ru: "Гайды по офлайн-конвертации файлов в Linux (24 формата)",
    },
    metaTitle: {
      en: "Linux File Converter: 24 Offline Guides",
      ar: "تحويل الملفات على لينكس أوفلاين: 24 دليلاً",
      fr: "Convertir des fichiers sur Linux : 24 guides",
      de: "Dateien unter Linux konvertieren: 24 Guides",
      ru: "Конвертация файлов в Linux: 24 гайда",
    },
    metaDescription: {
      en: "Offline Linux commands (ffmpeg, ImageMagick, Ghostscript, LibreOffice, Pandoc) for 24 common file conversions, or 440+ in one click with DotMorph.",
      ar: "أوامر لينكس جاهزة لتحويل الصور وPDF والفيديو والصوت وملفات Office أوفلاين، أو أكثر من 440 تحويلاً بكليك يمين مع DotMorph.",
    },
    description: {
      en: "Copy-paste offline Linux terminal commands (ffmpeg, ImageMagick, Ghostscript, LibreOffice, Pandoc) for 24 common image, PDF, video, audio & Office conversions — or run 440+ conversions in one click with DotMorph.",
      ar: "أوامر لينكس جاهزة للنسخ لتحويل الصور و PDF والفيديو والصوت وملفات Office أوفلاين (ffmpeg, ImageMagick, Ghostscript, LibreOffice) — أو نفّذ أكثر من 440 تحويلاً بكليك يمين بـ DotMorph.",
      fr: "Commandes Linux hors ligne prêtes à copier pour 24 conversions courantes — ou 440+ conversions en un clic avec DotMorph.",
      de: "Fertige Offline-Linux-Befehle für 24 häufige Konvertierungen — oder 440+ Konvertierungen mit einem Klick per DotMorph.",
      ru: "Готовые офлайн-команды Linux для 24 популярных конвертаций — или 440+ преобразований в один клик с DotMorph.",
    },
    ctaHeadline: {
      en: "Stop memorizing ffmpeg & ImageMagick flags on Linux",
      ar: "كفاية حفظ أوامر ffmpeg و ImageMagick الطويلة على لينكس!",
      fr: "Arrêtez de mémoriser les options ffmpeg et ImageMagick",
      de: "Schluss mit komplizierten ffmpeg- & ImageMagick-Parametern",
      ru: "Хватит запоминать флаги ffmpeg и ImageMagick в Linux",
    },
    ctaBody: {
      en: "DotMorph brings 440+ offline conversions to a radial menu, Nautilus right-click, hotkey, or screen-edge dock on GNOME Wayland.",
      ar: "DotMorph بيديك 440+ تحويل أوفلاين بقائمة دائرية سريعة أو كليك يمين في Nautilus أو اختصار على GNOME Wayland.",
      fr: "DotMorph offre 440+ conversions hors ligne via menu radial, clic droit Nautilus ou raccourci sur GNOME Wayland.",
      de: "DotMorph bietet 440+ Offline-Konvertierungen per Radialmenü, Nautilus-Rechtsklick oder Hotkey unter GNOME Wayland.",
      ru: "DotMorph — 440+ офлайн-конвертаций через радиальное меню, контекстное меню Nautilus или хоткей в GNOME Wayland.",
    },
    faqs: [
      {
        q: "Are all conversions in these guides 100% offline?",
        a: "Yes. Both the documented Linux CLI commands and DotMorph run locally on your machine with zero file uploads or size limits.",
      },
    ],
  },
];

export const interactiveFreeTools = freeTools.filter(
  (t): t is FreeToolConfig & { slug: InteractiveToolSlug } => t.slug !== "linux-converter"
);

export function getFreeTool(slug: string): FreeToolConfig | undefined {
  return freeTools.find((t) => t.slug === slug);
}

export function getFreeToolForProduct(productSlug: string): FreeToolConfig | undefined {
  return freeTools.find((t) => t.productSlug === productSlug);
}
