import type { PrivacyLanguage } from "@/components/privacy/privacy-language";

// Released Linux version used when GitHub can't be reached.
export const DGB_LINUX_FALLBACK_VERSION = "2.2.1";
export const DGB_REPO = "https://github.com/kareem2099/DotGhostBoard";

type Item = { title: string; text: string };
type Shot = { alt: string; caption: string };
type Faq = { q: string; a: string };

export type GhostLinuxCopy = {
  metaTitle: string;
  metaDescription: string;
  catalogTitle: string;
  catalogEyebrow: string;
  catalogDescription: string;
  catalogCta: string;
  eyebrow: string;
  headline: string;
  subheadline: string;
  ctaInstall: string;
  ctaAndroid: string;
  highlights: readonly string[];
  flowLabel: string;
  flow: readonly [Item, Item, Item, Item];
  shotsEyebrow: string;
  shotsTitle: string;
  shotsSub: string;
  historyShot: Shot;
  vaultShot: Shot;
  lockShot: Shot;
  clipEyebrow: string;
  clipTitle: string;
  clipSub: string;
  clipFeatures: readonly [Item, Item, Item, Item];
  vaultEyebrow: string;
  vaultTitle: string;
  vaultSub: string;
  vaultFeatures: readonly [Item, Item, Item, Item];
  compareEyebrow: string;
  compareTitle: string;
  compareSub: string;
  compareCols: { feature: string; linux: string; android: string };
  compareRows: readonly string[];
  trustEyebrow: string;
  trustTitle: string;
  trustSub: string;
  trust: readonly [Item, Item, Item, Item];
  installEyebrow: string;
  installTitle: string;
  installSub: string;
  installTabs: { deb: string; appimage: string; arch: string; source: string };
  installNotes: { deb: string; appimage: string; arch: string; source: string };
  releases: string;
  copy: string;
  copied: string;
  faqTitle: string;
  faq: readonly Faq[];
  resourcesTitle: string;
  resourcesIntro: string;
  changelog: string;
  source: string;
  privacy: string;
  terms: string;
  android: string;
  support: string;
};

export type GhostScreen = { image: string; tag: string; title: string; description: string };

export type GhostAndroidCopy = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  headline: string;
  subheadline: string;
  betaCta: string;
  linuxCta: string;
  highlights: readonly string[];
  keyboardEyebrow: string;
  keyboardTitle: string;
  keyboardSub: string;
  keyboardShots: readonly [Item, Item, Item, Item];
  galleryEyebrow: string;
  galleryTitle: string;
  gallerySub: string;
  screens: readonly GhostScreen[];
  betaEyebrow: string;
  betaTitle: string;
  betaSub: string;
  freeTitle: string;
  freePrice: string;
  freeSub: string;
  freeItems: readonly string[];
  betaPlanTitle: string;
  betaPlanPrice: string;
  betaPlanSub: string;
  betaPlanItems: readonly string[];
  betaPlanNote: string;
  trust: readonly [Item, Item, Item, Item];
  faqTitle: string;
  faq: readonly Faq[];
  linuxEyebrow: string;
  linuxTitle: string;
  linuxText: string;
};

// Order matches the comparison table in DotGhostBoardLanding: [linux, android].
export const COMPARE_SUPPORT: readonly (readonly [boolean, boolean])[] = [
  [true, true], // encrypted history
  [true, true], // vault
  [true, true], // .vault backups
  [true, true], // token reminders
  [true, true], // 2FA backup codes
  [true, true], // built-in authenticator
  [true, true], // phone link by QR
  [true, true], // offline, no account
  [true, false], // media vault
  [true, false], // LAN sync
  [false, true], // fingerprint
  [false, true], // privacy keyboard
];

export const ghostLinuxCopy: Record<PrivacyLanguage, GhostLinuxCopy> = {
  en: {
    metaTitle: "DotGhostBoard — Clipboard, Vault & 2FA for Linux",
    metaDescription:
      "Free, open-source clipboard manager for Linux with an encrypted password Vault and a built-in 2FA authenticator. Smart tags, session lock, AES-256-GCM, offline.",
    catalogTitle: "Your clipboard, encrypted",
    catalogEyebrow: "Clipboard, Vault & 2FA · Linux and Android",
    catalogDescription: "Every copy kept, every password and token moved to an encrypted Vault. Free, open source, offline — on Linux and Android.",
    catalogCta: "Explore DotGhostBoard",
    eyebrow: "DotSuite · Clipboard, Vault & 2FA for Linux",
    headline: "Every copy, kept. Every secret, encrypted.",
    subheadline:
      "DotGhostBoard remembers everything you copy on Linux, tags it as it arrives, and moves passwords and tokens into an encrypted Vault. No account, no cloud, nothing leaves your machine unless you pair a device.",
    ctaInstall: "Install for Linux",
    ctaAndroid: "Get the Android app",
    highlights: ["Free & open source", "Works offline", "AES-256-GCM + Argon2id", "Kali, Debian, Ubuntu, Arch", "Android companion"],
    flowLabel: "What happens when you press Ctrl+C",
    flow: [
      { title: "Captured", text: "Text, images and file paths land in your history instantly." },
      { title: "Tagged", text: "#code, #link, #ip, #email and more are added for you." },
      { title: "Protected", text: "Passwords and tokens are spotted and offered to the Vault." },
      { title: "One shortcut away", text: "Ctrl+Alt+V or Spotlight search brings it back." },
    ],
    shotsEyebrow: "A look inside",
    shotsTitle: "Built for people who live in the terminal.",
    shotsSub: "A dark, fast dashboard with your history on the left and The Vault one shortcut away.",
    historyShot: { alt: "DotGhostBoard clipboard history with tags and smart actions", caption: "Clipboard history with auto-tags, Copy IP and pinning." },
    vaultShot: { alt: "The Vault drawer next to the clipboard history", caption: "The Vault opens beside your history with Ctrl+Shift+V." },
    lockShot: { alt: "DotGhostBoard session lock screen", caption: "One master password unlocks the session and the Vault." },
    clipEyebrow: "Clipboard",
    clipTitle: "A clipboard history that organizes itself.",
    clipSub: "Search, tag, pin and reuse anything you copied — without leaving the keyboard.",
    clipFeatures: [
      { title: "Smart tags & actions", text: "Links, code, IPs, JSON and emails are tagged on arrival, with Open Link, Format JSON and Copy IP buttons." },
      { title: "Spotlight search", text: "Ctrl+Alt+Space opens a floating search from anywhere. Combine text and #tags in one query." },
      { title: "Collections & pins", text: "Group clips into folders, drag to reorder, and pin what you never want to lose." },
      { title: "Images & mouse selection", text: "Screenshots, copied images and highlighted text are captured too — middle-click any card to paste." },
    ],
    vaultEyebrow: "The Vault",
    vaultTitle: "A password vault built into your clipboard.",
    vaultSub: "Secrets get their own encrypted database, separate from history, with backups you control.",
    vaultFeatures: [
      { title: "Secret detector", text: "Entropy and pattern checks spot API keys and passwords as you copy them and offer to move them to the Vault." },
      { title: "Built-in authenticator", text: "Live 2FA codes for every account, imports from Google Authenticator (show its QR codes to your webcam), Aegis and 2FAS, and a QR link to your phone with no network." },
      { title: "Media Vault", text: "Encrypt photos and videos, including HEIC, with folders, tags and favorites. Ctrl+Shift+M." },
      { title: "Encrypted .vault backups", text: "Export with Argon2id and AES-256-GCM, import Bitwarden, KeePassXC, 1Password and Chrome CSVs, and restore on Android." },
    ],
    compareEyebrow: "Linux + Android",
    compareTitle: "One Vault, two devices.",
    compareSub: "The same encryption and backup format on both, so a .vault file moves between your laptop and your phone.",
    compareCols: { feature: "Feature", linux: "Linux", android: "Android" },
    compareRows: [
      "Encrypted clipboard history",
      "The Vault with expiry dates",
      ".vault encrypted backups",
      "Token expiry reminders",
      "2FA backup code import",
      "Built-in authenticator (2FA codes)",
      "Phone link by QR, no network",
      "Works offline, no account",
      "Media Vault for photos & videos",
      "Encrypted LAN sync",
      "Fingerprint unlock",
      "Privacy keyboard",
    ],
    trustEyebrow: "Security",
    trustTitle: "Your data stays on your machine.",
    trustSub: "No telemetry, no sign-up, and every line of code is public.",
    trust: [
      { title: "Modern encryption", text: "AES-256-GCM with keys from Argon2id (64 MiB, 3 passes). Each database has its own key." },
      { title: "Session lock", text: "Auto-lock after inactivity. Clipboard capture keeps working while locked, sealed until you unlock." },
      { title: "Local-only API", text: "The token-protected API only answers this computer. Device pairing uses a PIN and X25519." },
      { title: "Open source", text: "Apache-2.0 licensed and tested with more than 1,100 automated tests." },
    ],
    installEyebrow: "Install",
    installTitle: "Install in under a minute.",
    installSub: "Pick your package. The commands below always point to the latest release.",
    installTabs: { deb: "Debian / Ubuntu / Kali", appimage: "AppImage", arch: "Arch", source: "From source" },
    installNotes: {
      deb: "Installs to /opt/dotghostboard with a launcher and desktop entry. Remove with sudo apt remove dotghostboard.",
      appimage: "Portable, no install needed. Packages are built on Ubuntu 22.04 and run on glibc 2.35 or newer.",
      arch: "Installs the same build as the DEB with pacman.",
      source: "Works on any distribution with Python 3.11+ and PyQt6. Run python3 main.py after installing.",
    },
    releases: "All releases",
    copy: "Copy",
    copied: "Copied",
    faqTitle: "Questions, answered",
    faq: [
      { q: "Is DotGhostBoard free?", a: "Yes. DotGhostBoard is free and open source under the Apache-2.0 license, on Linux and Android." },
      { q: "Does it send my clipboard anywhere?", a: "No. Everything is stored locally. Nothing leaves your computer unless you pair another device for encrypted LAN sync." },
      { q: "Which Linux distributions are supported?", a: "DEB packages for Debian, Ubuntu and Kali, an Arch package, and an AppImage. Older systems can run it from source with Python 3.11+." },
      { q: "Does it work with tiling window managers?", a: "Yes. Besides GNOME and XFCE, it supports Qtile, Openbox and other EWMH-compliant window managers, and dotghostboard --toggle can be bound to any shortcut." },
      { q: "Can I use my Vault on my phone?", a: "Yes. Export an encrypted .vault backup on Linux and import it in DotGhostBoard for Android. Both use the same format." },
    ],
    resourcesTitle: "Source, docs & support",
    resourcesIntro: "Read the code, follow releases, or get help.",
    changelog: "Changelog",
    source: "Source on GitHub",
    privacy: "Privacy policy",
    terms: "Terms of use",
    android: "DotGhostBoard for Android",
    support: "Email support",
  },
  ar: {
    metaTitle: "DotGhostBoard — حافظة وخزنة و2FA للينكس",
    metaDescription:
      "مدير حافظة مجاني ومفتوح المصدر للينكس مع خزنة كلمات مرور مشفّرة ومصادقة ثنائية (2FA) مدمجة ووسوم ذكية وقفل للجلسة. AES-256-GCM ويعمل دون إنترنت.",
    catalogTitle: "حافظتك، مشفّرة",
    catalogEyebrow: "حافظة وخزنة و2FA · لينكس وأندرويد",
    catalogDescription: "كل ما تنسخه محفوظ، وكل كلمة مرور وتوكن تنتقل إلى خزنة مشفّرة. مجاني ومفتوح المصدر ويعمل دون إنترنت على لينكس وأندرويد.",
    catalogCta: "استكشف DotGhostBoard",
    eyebrow: "DotSuite · حافظة وخزنة و2FA للينكس",
    headline: "كل نسخة محفوظة. وكل سر مشفّر.",
    subheadline:
      "يتذكر DotGhostBoard كل ما تنسخه على لينكس، ويضع له وسومًا فور وصوله، وينقل كلمات المرور والتوكنات إلى خزنة مشفّرة. بلا حساب ولا سحابة، ولا يخرج شيء من جهازك إلا إذا ربطت جهازًا آخر.",
    ctaInstall: "ثبّته على لينكس",
    ctaAndroid: "تطبيق أندرويد",
    highlights: ["مجاني ومفتوح المصدر", "يعمل دون إنترنت", "AES-256-GCM وArgon2id", "Kali وDebian وUbuntu وArch", "تطبيق مرافق لأندرويد"],
    flowLabel: "ماذا يحدث عندما تضغط Ctrl+C",
    flow: [
      { title: "يُلتقط", text: "النصوص والصور ومسارات الملفات تظهر في السجل فورًا." },
      { title: "يُوسَم", text: "تُضاف وسوم ‎#code و‎#link و‎#ip و‎#email تلقائيًا." },
      { title: "يُحمى", text: "تُكتشف كلمات المرور والتوكنات ويُقترح نقلها إلى الخزنة." },
      { title: "على بُعد اختصار", text: "Ctrl+Alt+V أو بحث Spotlight يعيده إليك." },
    ],
    shotsEyebrow: "نظرة من الداخل",
    shotsTitle: "مصمم لمن يعيش في الطرفية.",
    shotsSub: "لوحة داكنة وسريعة، السجل فيها أمامك والخزنة على بُعد اختصار واحد.",
    historyShot: { alt: "سجل الحافظة في DotGhostBoard مع الوسوم والإجراءات الذكية", caption: "سجل الحافظة مع الوسوم التلقائية ونسخ الـ IP والتثبيت." },
    vaultShot: { alt: "درج الخزنة بجوار سجل الحافظة", caption: "تفتح الخزنة بجوار السجل بالاختصار Ctrl+Shift+V." },
    lockShot: { alt: "شاشة قفل الجلسة في DotGhostBoard", caption: "كلمة مرور رئيسية واحدة تفتح الجلسة والخزنة." },
    clipEyebrow: "الحافظة",
    clipTitle: "سجل حافظة يرتّب نفسه بنفسه.",
    clipSub: "ابحث وضع وسومًا وثبّت وأعد استخدام أي شيء نسخته دون أن تترك لوحة المفاتيح.",
    clipFeatures: [
      { title: "وسوم وإجراءات ذكية", text: "الروابط والأكواد وعناوين IP وJSON والإيميلات توسَم عند وصولها، مع أزرار فتح الرابط وتنسيق JSON ونسخ الـ IP." },
      { title: "بحث Spotlight", text: "‏Ctrl+Alt+Space يفتح بحثًا عائمًا من أي مكان، ويمكنك الجمع بين النص والوسوم في بحث واحد." },
      { title: "مجموعات وتثبيت", text: "رتّب النصوص في مجلدات، وأعد ترتيبها بالسحب، وثبّت ما لا تريد أن تفقده." },
      { title: "الصور وتحديد الماوس", text: "تُلتقط لقطات الشاشة والصور المنسوخة والنص المحدد بالماوس، والنقر الأوسط على أي بطاقة يلصقها." },
    ],
    vaultEyebrow: "الخزنة",
    vaultTitle: "خزنة كلمات مرور داخل الحافظة نفسها.",
    vaultSub: "للأسرار قاعدة بيانات مشفّرة خاصة بها، منفصلة عن السجل، مع نسخ احتياطية تتحكم فيها.",
    vaultFeatures: [
      { title: "كاشف الأسرار", text: "فحص العشوائية والأنماط يلتقط مفاتيح API وكلمات المرور أثناء نسخها ويقترح نقلها إلى الخزنة." },
      { title: "مصادقة ثنائية مدمجة", text: "أكواد 2FA حيّة لكل حساب، واستيراد من Google Authenticator (اعرض رموز QR الخاصة به على الكاميرا) وAegis و2FAS، ونقل لموبايلك برموز QR بلا إنترنت." },
      { title: "خزنة الوسائط", text: "شفّر الصور والفيديوهات، ومنها HEIC، مع مجلدات ووسوم ومفضلة. الاختصار Ctrl+Shift+M." },
      { title: "نسخ احتياطية ‎.vault مشفّرة", text: "صدّر بـ Argon2id وAES-256-GCM، واستورد ملفات CSV من Bitwarden وKeePassXC و1Password وChrome، واستعدها على أندرويد." },
    ],
    compareEyebrow: "لينكس + أندرويد",
    compareTitle: "خزنة واحدة على جهازين.",
    compareSub: "نفس التشفير ونفس صيغة النسخ الاحتياطي على الاثنين، فينتقل ملف ‎.vault بين اللابتوب والموبايل.",
    compareCols: { feature: "الميزة", linux: "لينكس", android: "أندرويد" },
    compareRows: [
      "سجل حافظة مشفّر",
      "الخزنة مع تواريخ الانتهاء",
      "نسخ احتياطية ‎.vault مشفّرة",
      "تذكير بانتهاء التوكنات",
      "استيراد أكواد 2FA الاحتياطية",
      "مصادقة ثنائية مدمجة (أكواد 2FA)",
      "ربط بالموبايل عبر QR بلا إنترنت",
      "يعمل دون إنترنت وبلا حساب",
      "خزنة الصور والفيديوهات",
      "مزامنة مشفّرة عبر الشبكة المحلية",
      "فتح بالبصمة",
      "كيبورد يحمي الخصوصية",
    ],
    trustEyebrow: "الأمان",
    trustTitle: "بياناتك تبقى على جهازك.",
    trustSub: "بلا تتبع وبلا تسجيل، وكل سطر من الكود متاح للجميع.",
    trust: [
      { title: "تشفير حديث", text: "‏AES-256-GCM بمفاتيح مشتقة بـ Argon2id (‏64 MiB وثلاث تمريرات)، ولكل قاعدة بيانات مفتاحها." },
      { title: "قفل الجلسة", text: "قفل تلقائي بعد فترة خمول، ويستمر التقاط الحافظة أثناء القفل مختومًا حتى تفتحه." },
      { title: "واجهة API محلية فقط", text: "واجهة الـ API المحمية بتوكن تردّ على هذا الجهاز فقط، وربط الأجهزة يتم برمز PIN وX25519." },
      { title: "مفتوح المصدر", text: "مرخّص بـ Apache-2.0 ومختبر بأكثر من 1100 اختبار آلي." },
    ],
    installEyebrow: "التثبيت",
    installTitle: "ثبّته في أقل من دقيقة.",
    installSub: "اختر الحزمة المناسبة. الأوامر تشير دائمًا إلى أحدث إصدار.",
    installTabs: { deb: "Debian / Ubuntu / Kali", appimage: "AppImage", arch: "Arch", source: "من الكود المصدري" },
    installNotes: {
      deb: "يثبّت في ‎/opt/dotghostboard مع أمر تشغيل واختصار في القائمة. للإزالة: sudo apt remove dotghostboard.",
      appimage: "نسخة محمولة بلا تثبيت. الحزم مبنية على Ubuntu 22.04 وتعمل مع glibc 2.35 أو أحدث.",
      arch: "يثبّت نفس بناء حزمة DEB باستخدام pacman.",
      source: "يعمل على أي توزيعة فيها Python 3.11 أو أحدث وPyQt6. شغّل python3 main.py بعد التثبيت.",
    },
    releases: "كل الإصدارات",
    copy: "نسخ",
    copied: "تم النسخ",
    faqTitle: "أسئلة شائعة",
    faq: [
      { q: "هل DotGhostBoard مجاني؟", a: "نعم. DotGhostBoard مجاني ومفتوح المصدر بترخيص Apache-2.0 على لينكس وأندرويد." },
      { q: "هل يرسل الحافظة إلى أي مكان؟", a: "لا. كل شيء محفوظ محليًا، ولا يخرج شيء من جهازك إلا إذا ربطت جهازًا آخر للمزامنة المشفّرة عبر الشبكة المحلية." },
      { q: "ما التوزيعات المدعومة؟", a: "حزم DEB لـ Debian وUbuntu وKali، وحزمة Arch، ونسخة AppImage. الأنظمة الأقدم يمكنها تشغيله من الكود المصدري مع Python 3.11 أو أحدث." },
      { q: "هل يعمل مع مديري النوافذ المتجانبة؟", a: "نعم. بجانب GNOME وXFCE يدعم Qtile وOpenbox وغيرها من مديري النوافذ المتوافقين مع EWMH، ويمكنك ربط الأمر dotghostboard --toggle بأي اختصار." },
      { q: "هل أستطيع استخدام الخزنة على الموبايل؟", a: "نعم. صدّر نسخة ‎.vault مشفّرة على لينكس واستوردها في DotGhostBoard لأندرويد، فالاثنان يستخدمان نفس الصيغة." },
    ],
    resourcesTitle: "الكود والتوثيق والدعم",
    resourcesIntro: "اقرأ الكود، وتابع الإصدارات، أو اطلب المساعدة.",
    changelog: "سجل التغييرات",
    source: "الكود على GitHub",
    privacy: "سياسة الخصوصية",
    terms: "شروط الاستخدام",
    android: "DotGhostBoard لأندرويد",
    support: "الدعم بالإيميل",
  },
  de: {
    metaTitle: "DotGhostBoard — Zwischenablage, Tresor & 2FA für Linux",
    metaDescription:
      "Kostenloser Open-Source-Zwischenablage-Manager für Linux mit verschlüsseltem Tresor, eingebautem 2FA-Authenticator, Smart Tags und Sitzungssperre. Offline.",
    catalogTitle: "Deine Zwischenablage, verschlüsselt",
    catalogEyebrow: "Zwischenablage, Tresor & 2FA · Linux und Android",
    catalogDescription: "Jede Kopie bleibt, jedes Passwort und jeder Token landet im verschlüsselten Tresor. Kostenlos, Open Source, offline – auf Linux und Android.",
    catalogCta: "DotGhostBoard entdecken",
    eyebrow: "DotSuite · Zwischenablage, Tresor & 2FA für Linux",
    headline: "Jede Kopie bleibt. Jedes Geheimnis verschlüsselt.",
    subheadline:
      "DotGhostBoard merkt sich alles, was du unter Linux kopierst, versieht es sofort mit Tags und verschiebt Passwörter und Tokens in einen verschlüsselten Tresor. Kein Konto, keine Cloud – nichts verlässt deinen Rechner, außer du koppelst ein Gerät.",
    ctaInstall: "Für Linux installieren",
    ctaAndroid: "Android-App holen",
    highlights: ["Kostenlos & Open Source", "Funktioniert offline", "AES-256-GCM + Argon2id", "Kali, Debian, Ubuntu, Arch", "Android-Begleiter"],
    flowLabel: "Was passiert, wenn du Strg+C drückst",
    flow: [
      { title: "Erfasst", text: "Text, Bilder und Dateipfade landen sofort im Verlauf." },
      { title: "Getaggt", text: "#code, #link, #ip, #email und mehr werden automatisch ergänzt." },
      { title: "Geschützt", text: "Passwörter und Tokens werden erkannt und für den Tresor vorgeschlagen." },
      { title: "Ein Kürzel entfernt", text: "Strg+Alt+V oder die Spotlight-Suche holt alles zurück." },
    ],
    shotsEyebrow: "Ein Blick hinein",
    shotsTitle: "Gebaut für Menschen, die im Terminal leben.",
    shotsSub: "Ein dunkles, schnelles Dashboard mit deinem Verlauf und dem Tresor nur ein Kürzel entfernt.",
    historyShot: { alt: "DotGhostBoard-Verlauf mit Tags und smarten Aktionen", caption: "Verlauf mit Auto-Tags, IP kopieren und Anheften." },
    vaultShot: { alt: "Der Tresor neben dem Zwischenablage-Verlauf", caption: "Der Tresor öffnet sich neben dem Verlauf mit Strg+Umschalt+V." },
    lockShot: { alt: "Sitzungssperre von DotGhostBoard", caption: "Ein Master-Passwort entsperrt Sitzung und Tresor." },
    clipEyebrow: "Zwischenablage",
    clipTitle: "Ein Verlauf, der sich selbst organisiert.",
    clipSub: "Suchen, taggen, anheften und wiederverwenden – ohne die Tastatur zu verlassen.",
    clipFeatures: [
      { title: "Smart Tags & Aktionen", text: "Links, Code, IPs, JSON und E-Mails werden beim Eintreffen getaggt – mit Link öffnen, JSON formatieren und IP kopieren." },
      { title: "Spotlight-Suche", text: "Strg+Alt+Leertaste öffnet überall eine schwebende Suche. Text und #Tags lassen sich kombinieren." },
      { title: "Sammlungen & Pins", text: "Gruppiere Einträge in Ordnern, sortiere per Drag & Drop und hefte an, was du nie verlieren willst." },
      { title: "Bilder & Mausauswahl", text: "Screenshots, kopierte Bilder und markierter Text werden erfasst – Mittelklick auf eine Karte fügt sie ein." },
    ],
    vaultEyebrow: "Der Tresor",
    vaultTitle: "Ein Passwort-Tresor direkt in der Zwischenablage.",
    vaultSub: "Geheimnisse bekommen eine eigene verschlüsselte Datenbank, getrennt vom Verlauf, mit Backups unter deiner Kontrolle.",
    vaultFeatures: [
      { title: "Geheimnis-Erkennung", text: "Entropie- und Musterprüfungen erkennen API-Schlüssel und Passwörter beim Kopieren und bieten den Tresor an." },
      { title: "Eingebauter Authenticator", text: "Live-2FA-Codes für jedes Konto, Import aus Google Authenticator (QR-Codes einfach in die Webcam halten), Aegis und 2FAS und eine QR-Verbindung zum Handy ohne Netzwerk." },
      { title: "Medien-Tresor", text: "Verschlüssle Fotos und Videos, auch HEIC, mit Ordnern, Tags und Favoriten. Strg+Umschalt+M." },
      { title: "Verschlüsselte .vault-Backups", text: "Export mit Argon2id und AES-256-GCM, Import aus Bitwarden, KeePassXC, 1Password und Chrome, Wiederherstellung auf Android." },
    ],
    compareEyebrow: "Linux + Android",
    compareTitle: "Ein Tresor, zwei Geräte.",
    compareSub: "Gleiche Verschlüsselung und gleiches Backup-Format auf beiden – eine .vault-Datei wandert zwischen Laptop und Handy.",
    compareCols: { feature: "Funktion", linux: "Linux", android: "Android" },
    compareRows: [
      "Verschlüsselter Verlauf",
      "Tresor mit Ablaufdaten",
      "Verschlüsselte .vault-Backups",
      "Token-Ablauferinnerungen",
      "Import von 2FA-Backup-Codes",
      "Eingebauter Authenticator (2FA-Codes)",
      "Handy-Verbindung per QR, ohne Netzwerk",
      "Offline, ohne Konto",
      "Medien-Tresor für Fotos & Videos",
      "Verschlüsselter LAN-Sync",
      "Entsperren per Fingerabdruck",
      "Datenschutz-Tastatur",
    ],
    trustEyebrow: "Sicherheit",
    trustTitle: "Deine Daten bleiben auf deinem Rechner.",
    trustSub: "Keine Telemetrie, keine Anmeldung, und der gesamte Code ist öffentlich.",
    trust: [
      { title: "Moderne Verschlüsselung", text: "AES-256-GCM mit Schlüsseln aus Argon2id (64 MiB, 3 Durchläufe). Jede Datenbank hat ihren eigenen Schlüssel." },
      { title: "Sitzungssperre", text: "Automatische Sperre bei Inaktivität. Die Erfassung läuft gesperrt weiter, versiegelt bis zum Entsperren." },
      { title: "Nur lokale API", text: "Die tokengeschützte API antwortet nur diesem Rechner. Geräte werden per PIN und X25519 gekoppelt." },
      { title: "Open Source", text: "Apache-2.0-lizenziert und mit über 1.100 automatischen Tests geprüft." },
    ],
    installEyebrow: "Installation",
    installTitle: "In unter einer Minute installiert.",
    installSub: "Wähle dein Paket. Die Befehle zeigen immer auf die neueste Version.",
    installTabs: { deb: "Debian / Ubuntu / Kali", appimage: "AppImage", arch: "Arch", source: "Aus dem Quellcode" },
    installNotes: {
      deb: "Installiert nach /opt/dotghostboard mit Starter und Menüeintrag. Entfernen mit sudo apt remove dotghostboard.",
      appimage: "Portabel, ohne Installation. Die Pakete werden auf Ubuntu 22.04 gebaut und laufen ab glibc 2.35.",
      arch: "Installiert denselben Build wie das DEB mit pacman.",
      source: "Läuft auf jeder Distribution mit Python 3.11+ und PyQt6. Danach python3 main.py starten.",
    },
    releases: "Alle Versionen",
    copy: "Kopieren",
    copied: "Kopiert",
    faqTitle: "Häufige Fragen",
    faq: [
      { q: "Ist DotGhostBoard kostenlos?", a: "Ja. DotGhostBoard ist kostenlos und Open Source unter der Apache-2.0-Lizenz, unter Linux und Android." },
      { q: "Sendet es meine Zwischenablage irgendwohin?", a: "Nein. Alles wird lokal gespeichert. Nichts verlässt deinen Rechner, außer du koppelst ein Gerät für verschlüsselten LAN-Sync." },
      { q: "Welche Distributionen werden unterstützt?", a: "DEB-Pakete für Debian, Ubuntu und Kali, ein Arch-Paket und ein AppImage. Ältere Systeme können es aus dem Quellcode mit Python 3.11+ starten." },
      { q: "Funktioniert es mit Tiling-Fenstermanagern?", a: "Ja. Neben GNOME und XFCE werden Qtile, Openbox und andere EWMH-kompatible Fenstermanager unterstützt, und dotghostboard --toggle lässt sich auf jedes Kürzel legen." },
      { q: "Kann ich meinen Tresor auf dem Handy nutzen?", a: "Ja. Exportiere unter Linux ein verschlüsseltes .vault-Backup und importiere es in DotGhostBoard für Android. Beide nutzen dasselbe Format." },
    ],
    resourcesTitle: "Quellcode, Doku & Support",
    resourcesIntro: "Lies den Code, verfolge Releases oder hol dir Hilfe.",
    changelog: "Änderungsprotokoll",
    source: "Quellcode auf GitHub",
    privacy: "Datenschutzerklärung",
    terms: "Nutzungsbedingungen",
    android: "DotGhostBoard für Android",
    support: "Support per E-Mail",
  },
  fr: {
    metaTitle: "DotGhostBoard — Presse-papiers, coffre et 2FA pour Linux",
    metaDescription:
      "Presse-papiers gratuit et open source pour Linux : coffre de mots de passe chiffré, authentificateur 2FA intégré, tags intelligents et verrouillage. Hors ligne.",
    catalogTitle: "Votre presse-papiers, chiffré",
    catalogEyebrow: "Presse-papiers, coffre et 2FA · Linux et Android",
    catalogDescription: "Chaque copie gardée, chaque mot de passe et jeton rangé dans un coffre chiffré. Gratuit, open source, hors ligne, sur Linux et Android.",
    catalogCta: "Découvrir DotGhostBoard",
    eyebrow: "DotSuite · Presse-papiers, coffre et 2FA pour Linux",
    headline: "Chaque copie gardée. Chaque secret chiffré.",
    subheadline:
      "DotGhostBoard retient tout ce que vous copiez sous Linux, le classe dès son arrivée et range mots de passe et jetons dans un coffre chiffré. Sans compte ni cloud : rien ne quitte votre machine, sauf si vous associez un appareil.",
    ctaInstall: "Installer sur Linux",
    ctaAndroid: "Obtenir l'app Android",
    highlights: ["Gratuit et open source", "Fonctionne hors ligne", "AES-256-GCM + Argon2id", "Kali, Debian, Ubuntu, Arch", "Compagnon Android"],
    flowLabel: "Ce qui se passe quand vous faites Ctrl+C",
    flow: [
      { title: "Capturé", text: "Textes, images et chemins de fichiers arrivent aussitôt dans l'historique." },
      { title: "Classé", text: "#code, #link, #ip, #email et d'autres tags sont ajoutés pour vous." },
      { title: "Protégé", text: "Mots de passe et jetons sont repérés et proposés au coffre." },
      { title: "À un raccourci", text: "Ctrl+Alt+V ou la recherche Spotlight vous le rend." },
    ],
    shotsEyebrow: "Aperçu",
    shotsTitle: "Pensé pour celles et ceux qui vivent dans le terminal.",
    shotsSub: "Un tableau de bord sombre et rapide, avec votre historique et le coffre à un raccourci.",
    historyShot: { alt: "Historique de DotGhostBoard avec tags et actions intelligentes", caption: "Historique avec tags automatiques, copie d'IP et épinglage." },
    vaultShot: { alt: "Le coffre à côté de l'historique du presse-papiers", caption: "Le coffre s'ouvre à côté de l'historique avec Ctrl+Maj+V." },
    lockShot: { alt: "Écran de verrouillage de DotGhostBoard", caption: "Un seul mot de passe maître déverrouille la session et le coffre." },
    clipEyebrow: "Presse-papiers",
    clipTitle: "Un historique qui s'organise tout seul.",
    clipSub: "Cherchez, taguez, épinglez et réutilisez tout ce que vous avez copié, sans quitter le clavier.",
    clipFeatures: [
      { title: "Tags et actions intelligents", text: "Liens, code, IP, JSON et e-mails sont tagués à l'arrivée, avec Ouvrir le lien, Formater le JSON et Copier l'IP." },
      { title: "Recherche Spotlight", text: "Ctrl+Alt+Espace ouvre une recherche flottante partout. Combinez texte et #tags." },
      { title: "Collections et épingles", text: "Rangez vos copies dans des dossiers, réordonnez-les par glisser-déposer et épinglez l'essentiel." },
      { title: "Images et sélection souris", text: "Captures d'écran, images copiées et texte surligné sont capturés ; un clic milieu sur une carte la colle." },
    ],
    vaultEyebrow: "Le coffre",
    vaultTitle: "Un coffre de mots de passe intégré au presse-papiers.",
    vaultSub: "Les secrets ont leur propre base chiffrée, séparée de l'historique, avec des sauvegardes que vous maîtrisez.",
    vaultFeatures: [
      { title: "Détecteur de secrets", text: "Des contrôles d'entropie et de motifs repèrent clés d'API et mots de passe à la copie et proposent le coffre." },
      { title: "Authentificateur intégré", text: "Des codes 2FA en direct pour chaque compte, l'import depuis Google Authenticator (montrez ses QR codes à la webcam), Aegis et 2FAS, et un lien QR vers votre téléphone sans réseau." },
      { title: "Coffre multimédia", text: "Chiffrez photos et vidéos, HEIC compris, avec dossiers, tags et favoris. Ctrl+Maj+M." },
      { title: "Sauvegardes .vault chiffrées", text: "Export avec Argon2id et AES-256-GCM, import Bitwarden, KeePassXC, 1Password et Chrome, restauration sur Android." },
    ],
    compareEyebrow: "Linux + Android",
    compareTitle: "Un coffre, deux appareils.",
    compareSub: "Même chiffrement et même format de sauvegarde des deux côtés : un fichier .vault passe du portable au téléphone.",
    compareCols: { feature: "Fonction", linux: "Linux", android: "Android" },
    compareRows: [
      "Historique chiffré",
      "Coffre avec dates d'expiration",
      "Sauvegardes .vault chiffrées",
      "Rappels d'expiration des jetons",
      "Import de codes de secours 2FA",
      "Authentificateur intégré (codes 2FA)",
      "Lien avec le téléphone par QR, sans réseau",
      "Hors ligne, sans compte",
      "Coffre photos et vidéos",
      "Synchro LAN chiffrée",
      "Déverrouillage par empreinte",
      "Clavier respectueux de la vie privée",
    ],
    trustEyebrow: "Sécurité",
    trustTitle: "Vos données restent sur votre machine.",
    trustSub: "Ni télémétrie, ni inscription, et tout le code est public.",
    trust: [
      { title: "Chiffrement moderne", text: "AES-256-GCM avec des clés issues d'Argon2id (64 Mio, 3 passes). Chaque base a sa propre clé." },
      { title: "Verrouillage de session", text: "Verrouillage auto après inactivité. La capture continue, scellée jusqu'au déverrouillage." },
      { title: "API locale uniquement", text: "L'API protégée par jeton ne répond qu'à cet ordinateur. L'association utilise un PIN et X25519." },
      { title: "Open source", text: "Sous licence Apache-2.0 et vérifié par plus de 1 100 tests automatisés." },
    ],
    installEyebrow: "Installation",
    installTitle: "Installé en moins d'une minute.",
    installSub: "Choisissez votre paquet. Les commandes pointent toujours vers la dernière version.",
    installTabs: { deb: "Debian / Ubuntu / Kali", appimage: "AppImage", arch: "Arch", source: "Depuis les sources" },
    installNotes: {
      deb: "S'installe dans /opt/dotghostboard avec lanceur et entrée de menu. Désinstaller : sudo apt remove dotghostboard.",
      appimage: "Portable, sans installation. Les paquets sont compilés sur Ubuntu 22.04 et fonctionnent avec glibc 2.35 ou plus récent.",
      arch: "Installe la même version que le DEB avec pacman.",
      source: "Fonctionne sur toute distribution avec Python 3.11+ et PyQt6. Lancez ensuite python3 main.py.",
    },
    releases: "Toutes les versions",
    copy: "Copier",
    copied: "Copié",
    faqTitle: "Questions fréquentes",
    faq: [
      { q: "DotGhostBoard est-il gratuit ?", a: "Oui. DotGhostBoard est gratuit et open source sous licence Apache-2.0, sur Linux et Android." },
      { q: "Envoie-t-il mon presse-papiers quelque part ?", a: "Non. Tout est stocké localement. Rien ne quitte votre ordinateur, sauf si vous associez un appareil pour la synchro LAN chiffrée." },
      { q: "Quelles distributions sont prises en charge ?", a: "Des paquets DEB pour Debian, Ubuntu et Kali, un paquet Arch et une AppImage. Les systèmes plus anciens peuvent le lancer depuis les sources avec Python 3.11+." },
      { q: "Fonctionne-t-il avec les gestionnaires de fenêtres en mosaïque ?", a: "Oui. En plus de GNOME et XFCE, Qtile, Openbox et les autres gestionnaires compatibles EWMH sont pris en charge, et dotghostboard --toggle peut être lié à n'importe quel raccourci." },
      { q: "Puis-je utiliser mon coffre sur mon téléphone ?", a: "Oui. Exportez une sauvegarde .vault chiffrée sous Linux et importez-la dans DotGhostBoard pour Android. Les deux partagent le même format." },
    ],
    resourcesTitle: "Code, documentation et support",
    resourcesIntro: "Lisez le code, suivez les versions ou demandez de l'aide.",
    changelog: "Journal des modifications",
    source: "Code sur GitHub",
    privacy: "Politique de confidentialité",
    terms: "Conditions d'utilisation",
    android: "DotGhostBoard pour Android",
    support: "Support par e-mail",
  },
  ru: {
    metaTitle: "DotGhostBoard — буфер обмена, хранилище и 2FA для Linux",
    metaDescription:
      "Бесплатный менеджер буфера обмена для Linux: зашифрованное хранилище паролей, встроенный аутентификатор 2FA, умные теги и блокировка сессии. Работает офлайн.",
    catalogTitle: "Ваш буфер обмена — зашифрован",
    catalogEyebrow: "Буфер обмена, хранилище и 2FA · Linux и Android",
    catalogDescription: "Каждая копия сохранена, а пароли и токены уходят в зашифрованное хранилище. Бесплатно, открытый код, офлайн — в Linux и Android.",
    catalogCta: "Подробнее о DotGhostBoard",
    eyebrow: "DotSuite · Буфер обмена, хранилище и 2FA для Linux",
    headline: "Каждая копия сохранена. Каждый секрет зашифрован.",
    subheadline:
      "DotGhostBoard запоминает всё, что вы копируете в Linux, сразу расставляет теги и переносит пароли и токены в зашифрованное хранилище. Без аккаунта и облака: ничего не покидает компьютер, пока вы сами не подключите устройство.",
    ctaInstall: "Установить в Linux",
    ctaAndroid: "Приложение для Android",
    highlights: ["Бесплатно, открытый код", "Работает офлайн", "AES-256-GCM + Argon2id", "Kali, Debian, Ubuntu, Arch", "Версия для Android"],
    flowLabel: "Что происходит после Ctrl+C",
    flow: [
      { title: "Сохранено", text: "Текст, изображения и пути к файлам сразу попадают в историю." },
      { title: "Помечено", text: "#code, #link, #ip, #email и другие теги добавляются сами." },
      { title: "Защищено", text: "Пароли и токены распознаются, и их предлагается перенести в хранилище." },
      { title: "В одном сочетании клавиш", text: "Ctrl+Alt+V или поиск Spotlight вернут всё обратно." },
    ],
    shotsEyebrow: "Изнутри",
    shotsTitle: "Для тех, кто живёт в терминале.",
    shotsSub: "Тёмная и быстрая панель: история перед глазами, хранилище — в одном сочетании клавиш.",
    historyShot: { alt: "История буфера обмена DotGhostBoard с тегами и умными действиями", caption: "История с автотегами, копированием IP и закреплением." },
    vaultShot: { alt: "Хранилище рядом с историей буфера обмена", caption: "Хранилище открывается рядом с историей по Ctrl+Shift+V." },
    lockShot: { alt: "Экран блокировки сессии DotGhostBoard", caption: "Один мастер-пароль открывает и сессию, и хранилище." },
    clipEyebrow: "Буфер обмена",
    clipTitle: "История, которая наводит порядок сама.",
    clipSub: "Ищите, помечайте, закрепляйте и используйте скопированное повторно, не отрываясь от клавиатуры.",
    clipFeatures: [
      { title: "Умные теги и действия", text: "Ссылки, код, IP, JSON и почта помечаются сразу, с кнопками «Открыть ссылку», «Форматировать JSON» и «Копировать IP»." },
      { title: "Поиск Spotlight", text: "Ctrl+Alt+Space открывает плавающий поиск откуда угодно. Текст и #теги можно совмещать." },
      { title: "Коллекции и закрепление", text: "Раскладывайте записи по папкам, меняйте порядок перетаскиванием и закрепляйте важное." },
      { title: "Изображения и выделение мышью", text: "Сохраняются скриншоты, скопированные изображения и выделенный текст; средний клик по карточке вставляет её." },
    ],
    vaultEyebrow: "Хранилище",
    vaultTitle: "Хранилище паролей прямо в буфере обмена.",
    vaultSub: "У секретов своя зашифрованная база, отдельная от истории, и резервные копии под вашим контролем.",
    vaultFeatures: [
      { title: "Детектор секретов", text: "Проверки энтропии и шаблонов находят ключи API и пароли при копировании и предлагают перенести их в хранилище." },
      { title: "Встроенный аутентификатор", text: "Живые коды 2FA для каждого аккаунта, импорт из Google Authenticator (просто покажите его QR-коды веб-камере), Aegis и 2FAS и перенос на телефон через QR без сети." },
      { title: "Медиахранилище", text: "Шифруйте фото и видео, включая HEIC, с папками, тегами и избранным. Ctrl+Shift+M." },
      { title: "Зашифрованные копии .vault", text: "Экспорт с Argon2id и AES-256-GCM, импорт из Bitwarden, KeePassXC, 1Password и Chrome, восстановление на Android." },
    ],
    compareEyebrow: "Linux + Android",
    compareTitle: "Одно хранилище, два устройства.",
    compareSub: "Одинаковое шифрование и формат копий: файл .vault переходит между ноутбуком и телефоном.",
    compareCols: { feature: "Функция", linux: "Linux", android: "Android" },
    compareRows: [
      "Зашифрованная история",
      "Хранилище со сроками действия",
      "Зашифрованные копии .vault",
      "Напоминания об истечении токенов",
      "Импорт резервных кодов 2FA",
      "Встроенный аутентификатор (коды 2FA)",
      "Связь с телефоном по QR, без сети",
      "Офлайн, без аккаунта",
      "Медиахранилище для фото и видео",
      "Зашифрованная синхронизация по LAN",
      "Разблокировка отпечатком",
      "Приватная клавиатура",
    ],
    trustEyebrow: "Безопасность",
    trustTitle: "Данные остаются на вашем компьютере.",
    trustSub: "Без телеметрии и регистрации, а весь код открыт.",
    trust: [
      { title: "Современное шифрование", text: "AES-256-GCM с ключами от Argon2id (64 МиБ, 3 прохода). У каждой базы свой ключ." },
      { title: "Блокировка сессии", text: "Автоблокировка при бездействии. Захват буфера продолжается и остаётся запечатанным до разблокировки." },
      { title: "Только локальный API", text: "API с токеном отвечает только этому компьютеру. Устройства связываются по PIN и X25519." },
      { title: "Открытый код", text: "Лицензия Apache-2.0 и более 1100 автоматических тестов." },
    ],
    installEyebrow: "Установка",
    installTitle: "Установка меньше чем за минуту.",
    installSub: "Выберите пакет. Команды всегда указывают на последнюю версию.",
    installTabs: { deb: "Debian / Ubuntu / Kali", appimage: "AppImage", arch: "Arch", source: "Из исходников" },
    installNotes: {
      deb: "Устанавливается в /opt/dotghostboard с ярлыком и пунктом меню. Удаление: sudo apt remove dotghostboard.",
      appimage: "Портативно, без установки. Пакеты собраны на Ubuntu 22.04 и работают с glibc 2.35 или новее.",
      arch: "Ставит ту же сборку, что и DEB, через pacman.",
      source: "Работает в любом дистрибутиве с Python 3.11+ и PyQt6. Затем запустите python3 main.py.",
    },
    releases: "Все релизы",
    copy: "Копировать",
    copied: "Скопировано",
    faqTitle: "Частые вопросы",
    faq: [
      { q: "DotGhostBoard бесплатен?", a: "Да. DotGhostBoard бесплатен, код открыт под лицензией Apache-2.0, для Linux и Android." },
      { q: "Отправляет ли он куда-то мой буфер обмена?", a: "Нет. Всё хранится локально. Данные покидают компьютер, только если вы подключите устройство для зашифрованной синхронизации по LAN." },
      { q: "Какие дистрибутивы поддерживаются?", a: "Пакеты DEB для Debian, Ubuntu и Kali, пакет для Arch и AppImage. На старых системах можно запустить из исходников с Python 3.11+." },
      { q: "Работает ли он в тайловых оконных менеджерах?", a: "Да. Помимо GNOME и XFCE поддерживаются Qtile, Openbox и другие менеджеры с EWMH, а команду dotghostboard --toggle можно назначить на любое сочетание клавиш." },
      { q: "Можно ли пользоваться хранилищем на телефоне?", a: "Да. Экспортируйте зашифрованную копию .vault в Linux и импортируйте её в DotGhostBoard для Android. Формат у них общий." },
    ],
    resourcesTitle: "Код, документация и поддержка",
    resourcesIntro: "Читайте код, следите за релизами или обратитесь за помощью.",
    changelog: "Список изменений",
    source: "Код на GitHub",
    privacy: "Политика конфиденциальности",
    terms: "Условия использования",
    android: "DotGhostBoard для Android",
    support: "Поддержка по почте",
  },
};

export const ghostAndroidCopy: Record<PrivacyLanguage, GhostAndroidCopy> = {
  en: {
    metaTitle: "DotGhostBoard for Android — Encrypted Clipboard, Password Vault & Privacy Keyboard",
    metaDescription:
      "Encrypted clipboard history, password Vault and privacy keyboard for Android. Fingerprint unlock, no account, no internet permission. Works with Linux.",
    eyebrow: "DotSuite · Android · Beta",
    headline: "Your clipboard and Vault, encrypted on your phone.",
    subheadline:
      "Keep copied text, passwords and recovery codes in an encrypted Vault that never leaves your phone. Unlock with your fingerprint, type with a keyboard that keeps secrets off the clipboard, and move backups to and from Linux.",
    betaCta: "Join the Google Play beta",
    linuxCta: "DotGhostBoard for Linux",
    highlights: ["Free & open source", "No account", "No internet permission", "Fingerprint unlock", "English & العربية"],
    keyboardEyebrow: "Ghost Keyboard",
    keyboardTitle: "A keyboard that keeps secrets off the clipboard.",
    keyboardSub: "Insert Vault items straight into the field you're typing in, so the password never touches the system clipboard.",
    keyboardShots: [
      { title: "Clips on top", text: "Your recent clips sit above the keys — tap one to paste it." },
      { title: "Arabic & English", text: "Full Arabic and English layouts, plus symbols and a developer page." },
      { title: "Vault search", text: "Search your Vault from the keyboard and insert a secret directly." },
      { title: "You decide what's saved", text: "Turn on password offers and the keyboard asks before saving a password. Nothing is stored without your answer." },
    ],
    galleryEyebrow: "A look inside",
    galleryTitle: "Same Ghost look as the Linux app.",
    gallerySub: "Real screens from the app, with made-up data.",
    screens: [
      { image: "android-history", tag: "History", title: "Clipboard history", description: "Pinned items, auto-tags like #link and #code, and one-tap copy." },
      { image: "android-vault-detail", tag: "Vault", title: "Masked secrets", description: "Values stay hidden until you reveal them. Copy, edit, or see previous values." },
      { image: "android-vault-editor", tag: "Vault", title: "Add a secret", description: "Categories, expiry dates and a built-in password generator." },
      { image: "android-setup", tag: "Security", title: "Your master password", description: "Set it once. A Recovery Kit lets you back in if you forget it." },
      { image: "android-settings", tag: "Settings", title: "Clear settings", description: "Biometrics, auto-lock, keyboard and capture options explained in plain words." },
      { image: "android-history-arabic", tag: "العربية", title: "Arabic, right to left", description: "The whole app works in Arabic with a full right-to-left layout." },
    ],
    betaEyebrow: "Beta",
    betaTitle: "Free, and coming to Google Play.",
    betaSub: "DotGhostBoard for Android is in beta. Join the testers and get updates through Google Play.",
    freeTitle: "Everything included",
    freePrice: "Free",
    freeSub: "No ads, no account, no subscription.",
    freeItems: [
      "Encrypted clipboard history",
      "Vault with categories, expiry and generator",
      "Fingerprint unlock and Recovery Kit",
      "Ghost Keyboard in English and Arabic",
      ".vault backups compatible with Linux",
      "Token reminders and 2FA backup code import",
      "Authenticator with 2FA codes in the keyboard",
    ],
    betaPlanTitle: "Google Play beta",
    betaPlanPrice: "Open",
    betaPlanSub: "Send us the Google account email you use on your phone and we'll add you to the testers.",
    betaPlanItems: ["Early builds through Google Play", "Automatic updates", "Report bugs straight to the developer", "Leave the beta at any time"],
    betaPlanNote: "Testers get updates before everyone else. Your feedback shapes version 1.0.",
    trust: [
      { title: "No internet permission", text: "The offline build can't connect to the internet at all. Every build is checked for it." },
      { title: "Layered encryption", text: "SQLCipher database, AES-256-GCM per item, Argon2id for your password, Android Keystore for your fingerprint." },
      { title: "Locks itself", text: "Locks when the screen turns off, after 5 idle minutes, and 1 minute in the background. Screenshots are blocked." },
      { title: "Sealed while locked", text: "Text copied while the app is locked is sealed with X25519 and only opened after you unlock." },
    ],
    faqTitle: "Questions, answered",
    faq: [
      { q: "Does DotGhostBoard for Android need an account?", a: "No. There is no account and no cloud. Your data is encrypted on your phone and the offline build has no internet permission." },
      { q: "Can it read my clipboard in the background?", a: "Android only lets the active keyboard or the open app read the clipboard. With Ghost Keyboard active, copies are captured; otherwise use Share, the Quick Settings tile, or open the app." },
      { q: "Will the keyboard save my passwords?", a: "Only if you turn on password offers, and only after you tap Save. They are off by default." },
      { q: "Can I move my Vault between Linux and Android?", a: "Yes. Both apps read and write the same encrypted .vault backup format." },
      { q: "What if I forget my master password?", a: "Use the Recovery Kit you saved during setup. Without your password or Recovery Key, nobody can open your data — not even us." },
    ],
    linuxEyebrow: "On your computer too",
    linuxTitle: "Pair it with DotGhostBoard for Linux.",
    linuxText: "The Linux app adds a Media Vault, encrypted LAN sync and a full dashboard. Scan a QR code on your laptop to get token reminders on your phone, and move 2FA accounts both ways with QR codes, no network needed.",
  },
  ar: {
    metaTitle: "DotGhostBoard لأندرويد — حافظة مشفّرة وخزنة كلمات مرور وكيبورد يحمي الخصوصية",
    metaDescription:
      "سجل حافظة مشفّر وخزنة كلمات مرور وكيبورد يحمي الخصوصية لأندرويد. فتح بالبصمة وSQLCipher بلا حساب وبلا صلاحية إنترنت، ويعمل مع DotGhostBoard للينكس.",
    eyebrow: "DotSuite · أندرويد · نسخة تجريبية",
    headline: "حافظتك وخزنتك، مشفّرتان على موبايلك.",
    subheadline:
      "احتفظ بالنصوص المنسوخة وكلمات المرور وأكواد الاسترداد في خزنة مشفّرة لا تغادر موبايلك. افتحها ببصمتك، واكتب بكيبورد يُبعد الأسرار عن الحافظة، وانقل النسخ الاحتياطية من لينكس وإليه.",
    betaCta: "انضم للنسخة التجريبية على Google Play",
    linuxCta: "DotGhostBoard للينكس",
    highlights: ["مجاني ومفتوح المصدر", "بلا حساب", "بلا صلاحية إنترنت", "فتح بالبصمة", "English والعربية"],
    keyboardEyebrow: "Ghost Keyboard",
    keyboardTitle: "كيبورد يُبعد الأسرار عن الحافظة.",
    keyboardSub: "أدخل عناصر الخزنة مباشرة في الحقل الذي تكتب فيه، فلا تمر كلمة المرور على حافظة النظام أبدًا.",
    keyboardShots: [
      { title: "النصوص فوق الأزرار", text: "آخر ما نسخته يظهر فوق الحروف، اضغط عليه ليُلصق." },
      { title: "عربي وإنجليزي", text: "تخطيط عربي وإنجليزي كامل، مع الرموز وصفحة للمطورين." },
      { title: "البحث في الخزنة", text: "ابحث في خزنتك من الكيبورد وأدخل السر مباشرة." },
      { title: "أنت من يقرر ما يُحفظ", text: "فعّل اقتراحات حفظ كلمات المرور ليسألك الكيبورد قبل الحفظ. لا يُحفظ شيء بدون موافقتك." },
    ],
    galleryEyebrow: "نظرة من الداخل",
    galleryTitle: "نفس شكل Ghost في تطبيق لينكس.",
    gallerySub: "شاشات حقيقية من التطبيق ببيانات وهمية.",
    screens: [
      { image: "android-history", tag: "السجل", title: "سجل الحافظة", description: "عناصر مثبتة ووسوم تلقائية مثل ‎#link و‎#code ونسخ بلمسة واحدة." },
      { image: "android-vault-detail", tag: "الخزنة", title: "أسرار مخفية", description: "القيم تبقى مخفية حتى تُظهرها. انسخ أو عدّل أو اطّلع على القيم السابقة." },
      { image: "android-vault-editor", tag: "الخزنة", title: "إضافة سر", description: "تصنيفات وتواريخ انتهاء ومولّد كلمات مرور مدمج." },
      { image: "android-setup", tag: "الأمان", title: "كلمة مرورك الرئيسية", description: "تضبطها مرة واحدة، و‏Recovery Kit يعيدك إذا نسيتها." },
      { image: "android-settings", tag: "الإعدادات", title: "إعدادات واضحة", description: "البصمة والقفل التلقائي والكيبورد والالتقاط مشروحة بكلام بسيط." },
      { image: "android-history-arabic", tag: "العربية", title: "عربي من اليمين لليسار", description: "التطبيق كله يعمل بالعربية مع تخطيط كامل من اليمين لليسار." },
    ],
    betaEyebrow: "نسخة تجريبية",
    betaTitle: "مجاني، وقادم إلى Google Play.",
    betaSub: "DotGhostBoard لأندرويد في مرحلة تجريبية. انضم للمختبرين واحصل على التحديثات من Google Play.",
    freeTitle: "كل شيء متاح",
    freePrice: "مجاني",
    freeSub: "بلا إعلانات ولا حساب ولا اشتراك.",
    freeItems: [
      "سجل حافظة مشفّر",
      "خزنة بتصنيفات وتواريخ انتهاء ومولّد كلمات مرور",
      "فتح بالبصمة و‏Recovery Kit",
      "‏Ghost Keyboard بالعربية والإنجليزية",
      "نسخ ‎.vault متوافقة مع لينكس",
      "تذكير بالتوكنات واستيراد أكواد 2FA الاحتياطية",
      "مصادقة ثنائية مع أكواد 2FA في الكيبورد",
    ],
    betaPlanTitle: "النسخة التجريبية على Google Play",
    betaPlanPrice: "مفتوحة",
    betaPlanSub: "أرسل لنا إيميل حساب Google الذي تستخدمه على موبايلك، وسنضيفك إلى المختبرين.",
    betaPlanItems: ["نسخ مبكرة من Google Play", "تحديثات تلقائية", "أبلغ عن المشاكل للمطور مباشرة", "اخرج من النسخة التجريبية في أي وقت"],
    betaPlanNote: "المختبرون يحصلون على التحديثات قبل الجميع، وملاحظاتك تشكّل الإصدار 1.0.",
    trust: [
      { title: "بلا صلاحية إنترنت", text: "نسخة offline لا تستطيع الاتصال بالإنترنت أصلًا، ويُفحص ذلك في كل بناء." },
      { title: "تشفير بطبقات", text: "قاعدة بيانات SQLCipher، وAES-256-GCM لكل عنصر، وArgon2id لكلمة مرورك، وAndroid Keystore للبصمة." },
      { title: "يقفل نفسه", text: "يقفل عند إطفاء الشاشة، وبعد 5 دقائق خمول، وبعد دقيقة في الخلفية. ولقطات الشاشة ممنوعة." },
      { title: "مختوم أثناء القفل", text: "النص المنسوخ أثناء قفل التطبيق يُختم بـ X25519 ولا يُفتح إلا بعد فتح القفل." },
    ],
    faqTitle: "أسئلة شائعة",
    faq: [
      { q: "هل يحتاج DotGhostBoard لأندرويد إلى حساب؟", a: "لا. لا يوجد حساب ولا سحابة. بياناتك مشفّرة على موبايلك، ونسخة offline بلا صلاحية إنترنت." },
      { q: "هل يقرأ الحافظة في الخلفية؟", a: "أندرويد يسمح فقط للكيبورد النشط أو التطبيق المفتوح بقراءة الحافظة. مع تفعيل Ghost Keyboard تُلتقط النصوص المنسوخة، وإلا استخدم المشاركة أو زر الإعدادات السريعة أو افتح التطبيق." },
      { q: "هل سيحفظ الكيبورد كلمات مروري؟", a: "فقط إذا فعّلت اقتراحات الحفظ، وفقط بعد أن تضغط حفظ. وهي مقفلة افتراضيًا." },
      { q: "هل أستطيع نقل الخزنة بين لينكس وأندرويد؟", a: "نعم. التطبيقان يقرآن ويكتبان نفس صيغة النسخ الاحتياطي المشفّرة ‎.vault." },
      { q: "ماذا لو نسيت كلمة المرور الرئيسية؟", a: "استخدم Recovery Kit الذي حفظته أثناء الإعداد. بدون كلمة مرورك أو مفتاح الاسترداد لا يستطيع أحد فتح بياناتك، ولا حتى نحن." },
    ],
    linuxEyebrow: "على كمبيوترك أيضًا",
    linuxTitle: "استخدمه مع DotGhostBoard للينكس.",
    linuxText: "تطبيق لينكس يضيف خزنة الوسائط والمزامنة المشفّرة عبر الشبكة المحلية ولوحة تحكم كاملة. امسح رمز QR من اللابتوب لتصلك تذكيرات التوكنات على موبايلك، وانقل حسابات 2FA في الاتجاهين برموز QR بلا إنترنت.",
  },
  de: {
    metaTitle: "DotGhostBoard für Android — Verschlüsselte Zwischenablage, Passwort-Tresor & Datenschutz-Tastatur",
    metaDescription:
      "Verschlüsselter Verlauf, Passwort-Tresor und Datenschutz-Tastatur für Android. Fingerabdruck, kein Konto, keine Internetberechtigung. Mit Linux-App.",
    eyebrow: "DotSuite · Android · Beta",
    headline: "Zwischenablage und Tresor, verschlüsselt auf deinem Handy.",
    subheadline:
      "Bewahre kopierten Text, Passwörter und Wiederherstellungscodes in einem verschlüsselten Tresor auf, der dein Handy nie verlässt. Entsperre per Fingerabdruck, tippe mit einer Tastatur, die Geheimnisse aus der Zwischenablage hält, und tausche Backups mit Linux.",
    betaCta: "Google-Play-Beta beitreten",
    linuxCta: "DotGhostBoard für Linux",
    highlights: ["Kostenlos & Open Source", "Kein Konto", "Keine Internetberechtigung", "Fingerabdruck", "Englisch & Arabisch"],
    keyboardEyebrow: "Ghost Keyboard",
    keyboardTitle: "Eine Tastatur, die Geheimnisse aus der Zwischenablage hält.",
    keyboardSub: "Füge Tresor-Einträge direkt in das Feld ein, in dem du tippst – das Passwort berührt nie die System-Zwischenablage.",
    keyboardShots: [
      { title: "Einträge über den Tasten", text: "Deine letzten Kopien stehen über der Tastatur – antippen zum Einfügen." },
      { title: "Arabisch & Englisch", text: "Vollständige arabische und englische Layouts, dazu Symbole und eine Entwicklerseite." },
      { title: "Tresor-Suche", text: "Durchsuche den Tresor von der Tastatur aus und füge ein Geheimnis direkt ein." },
      { title: "Du entscheidest", text: "Schalte Passwort-Angebote ein, und die Tastatur fragt vor dem Speichern. Ohne deine Antwort wird nichts gespeichert." },
    ],
    galleryEyebrow: "Ein Blick hinein",
    galleryTitle: "Derselbe Ghost-Look wie unter Linux.",
    gallerySub: "Echte Bildschirme der App mit erfundenen Daten.",
    screens: [
      { image: "android-history", tag: "Verlauf", title: "Zwischenablage-Verlauf", description: "Angeheftete Einträge, Auto-Tags wie #link und #code, Kopieren mit einem Tipp." },
      { image: "android-vault-detail", tag: "Tresor", title: "Verdeckte Geheimnisse", description: "Werte bleiben verborgen, bis du sie zeigst. Kopieren, bearbeiten oder frühere Werte ansehen." },
      { image: "android-vault-editor", tag: "Tresor", title: "Geheimnis hinzufügen", description: "Kategorien, Ablaufdaten und ein eingebauter Passwortgenerator." },
      { image: "android-setup", tag: "Sicherheit", title: "Dein Master-Passwort", description: "Einmal festlegen. Ein Recovery Kit hilft, falls du es vergisst." },
      { image: "android-settings", tag: "Einstellungen", title: "Klare Einstellungen", description: "Biometrie, Auto-Sperre, Tastatur und Erfassung in einfachen Worten erklärt." },
      { image: "android-history-arabic", tag: "العربية", title: "Arabisch, von rechts nach links", description: "Die ganze App funktioniert auf Arabisch mit vollständigem RTL-Layout." },
    ],
    betaEyebrow: "Beta",
    betaTitle: "Kostenlos und bald bei Google Play.",
    betaSub: "DotGhostBoard für Android ist in der Beta. Werde Tester und erhalte Updates über Google Play.",
    freeTitle: "Alles inklusive",
    freePrice: "Kostenlos",
    freeSub: "Keine Werbung, kein Konto, kein Abo.",
    freeItems: [
      "Verschlüsselter Zwischenablage-Verlauf",
      "Tresor mit Kategorien, Ablauf und Generator",
      "Fingerabdruck und Recovery Kit",
      "Ghost Keyboard auf Englisch und Arabisch",
      ".vault-Backups kompatibel mit Linux",
      "Token-Erinnerungen und 2FA-Backup-Codes",
      "Authenticator mit 2FA-Codes in der Tastatur",
    ],
    betaPlanTitle: "Google-Play-Beta",
    betaPlanPrice: "Offen",
    betaPlanSub: "Schick uns die E-Mail deines Google-Kontos auf dem Handy, und wir fügen dich zu den Testern hinzu.",
    betaPlanItems: ["Frühe Versionen über Google Play", "Automatische Updates", "Fehler direkt an den Entwickler melden", "Jederzeit austreten"],
    betaPlanNote: "Tester bekommen Updates vor allen anderen. Dein Feedback prägt Version 1.0.",
    trust: [
      { title: "Keine Internetberechtigung", text: "Der Offline-Build kann sich gar nicht mit dem Internet verbinden. Jeder Build wird darauf geprüft." },
      { title: "Mehrschichtige Verschlüsselung", text: "SQLCipher-Datenbank, AES-256-GCM pro Eintrag, Argon2id für dein Passwort, Android Keystore für den Fingerabdruck." },
      { title: "Sperrt sich selbst", text: "Sperrt bei ausgeschaltetem Bildschirm, nach 5 Minuten Leerlauf und 1 Minute im Hintergrund. Screenshots sind blockiert." },
      { title: "Versiegelt im Sperrzustand", text: "Was du bei gesperrter App kopierst, wird mit X25519 versiegelt und erst nach dem Entsperren geöffnet." },
    ],
    faqTitle: "Häufige Fragen",
    faq: [
      { q: "Braucht DotGhostBoard für Android ein Konto?", a: "Nein. Es gibt kein Konto und keine Cloud. Deine Daten sind auf dem Handy verschlüsselt, und der Offline-Build hat keine Internetberechtigung." },
      { q: "Kann es die Zwischenablage im Hintergrund lesen?", a: "Android erlaubt das nur der aktiven Tastatur oder der geöffneten App. Mit aktivem Ghost Keyboard werden Kopien erfasst; sonst über Teilen, die Schnelleinstellungen oder durch Öffnen der App." },
      { q: "Speichert die Tastatur meine Passwörter?", a: "Nur wenn du Passwort-Angebote einschaltest und auf Speichern tippst. Standardmäßig sind sie aus." },
      { q: "Kann ich den Tresor zwischen Linux und Android verschieben?", a: "Ja. Beide Apps lesen und schreiben dasselbe verschlüsselte .vault-Format." },
      { q: "Was, wenn ich mein Master-Passwort vergesse?", a: "Nutze das Recovery Kit aus der Einrichtung. Ohne Passwort oder Wiederherstellungsschlüssel kann niemand deine Daten öffnen – auch wir nicht." },
    ],
    linuxEyebrow: "Auch auf dem Computer",
    linuxTitle: "Kombiniere es mit DotGhostBoard für Linux.",
    linuxText: "Die Linux-App bietet zusätzlich einen Medien-Tresor, verschlüsselten LAN-Sync und ein volles Dashboard. Scanne einen QR-Code am Laptop, um Token-Erinnerungen aufs Handy zu holen, und übertrage 2FA-Konten per QR-Code in beide Richtungen, ganz ohne Netzwerk.",
  },
  fr: {
    metaTitle: "DotGhostBoard pour Android — Presse-papiers chiffré, coffre de mots de passe et clavier privé",
    metaDescription:
      "Presse-papiers chiffré, coffre de mots de passe et clavier privé pour Android. Empreinte, sans compte ni accès Internet. Compatible avec Linux.",
    eyebrow: "DotSuite · Android · Bêta",
    headline: "Votre presse-papiers et votre coffre, chiffrés sur votre téléphone.",
    subheadline:
      "Gardez textes copiés, mots de passe et codes de récupération dans un coffre chiffré qui ne quitte jamais votre téléphone. Déverrouillez avec votre empreinte, tapez avec un clavier qui tient les secrets loin du presse-papiers et échangez vos sauvegardes avec Linux.",
    betaCta: "Rejoindre la bêta Google Play",
    linuxCta: "DotGhostBoard pour Linux",
    highlights: ["Gratuit et open source", "Sans compte", "Sans permission Internet", "Déverrouillage par empreinte", "Anglais et arabe"],
    keyboardEyebrow: "Ghost Keyboard",
    keyboardTitle: "Un clavier qui tient les secrets loin du presse-papiers.",
    keyboardSub: "Insérez les éléments du coffre directement dans le champ en cours : le mot de passe ne passe jamais par le presse-papiers du système.",
    keyboardShots: [
      { title: "Copies au-dessus des touches", text: "Vos dernières copies s'affichent au-dessus du clavier : touchez pour coller." },
      { title: "Arabe et anglais", text: "Dispositions arabe et anglaise complètes, plus symboles et page développeur." },
      { title: "Recherche dans le coffre", text: "Cherchez dans le coffre depuis le clavier et insérez un secret directement." },
      { title: "Vous décidez", text: "Activez les propositions de mots de passe et le clavier demande avant d'enregistrer. Rien n'est gardé sans votre réponse." },
    ],
    galleryEyebrow: "Aperçu",
    galleryTitle: "Le même style Ghost que sous Linux.",
    gallerySub: "De vrais écrans de l'app, avec des données fictives.",
    screens: [
      { image: "android-history", tag: "Historique", title: "Historique du presse-papiers", description: "Éléments épinglés, tags automatiques comme #link et #code, copie en un geste." },
      { image: "android-vault-detail", tag: "Coffre", title: "Secrets masqués", description: "Les valeurs restent cachées jusqu'à ce que vous les révéliez. Copiez, modifiez ou consultez les anciennes valeurs." },
      { image: "android-vault-editor", tag: "Coffre", title: "Ajouter un secret", description: "Catégories, dates d'expiration et générateur de mots de passe intégré." },
      { image: "android-setup", tag: "Sécurité", title: "Votre mot de passe maître", description: "À définir une fois. Un Recovery Kit vous permet de revenir si vous l'oubliez." },
      { image: "android-settings", tag: "Réglages", title: "Des réglages clairs", description: "Biométrie, verrouillage auto, clavier et capture expliqués simplement." },
      { image: "android-history-arabic", tag: "العربية", title: "L'arabe, de droite à gauche", description: "Toute l'app fonctionne en arabe avec une mise en page de droite à gauche." },
    ],
    betaEyebrow: "Bêta",
    betaTitle: "Gratuit, et bientôt sur Google Play.",
    betaSub: "DotGhostBoard pour Android est en bêta. Rejoignez les testeurs et recevez les mises à jour via Google Play.",
    freeTitle: "Tout est inclus",
    freePrice: "Gratuit",
    freeSub: "Sans publicité, sans compte, sans abonnement.",
    freeItems: [
      "Historique du presse-papiers chiffré",
      "Coffre avec catégories, expiration et générateur",
      "Empreinte et Recovery Kit",
      "Ghost Keyboard en anglais et en arabe",
      "Sauvegardes .vault compatibles avec Linux",
      "Rappels de jetons et import de codes 2FA",
      "Authentificateur avec codes 2FA dans le clavier",
    ],
    betaPlanTitle: "Bêta Google Play",
    betaPlanPrice: "Ouverte",
    betaPlanSub: "Envoyez-nous l'e-mail du compte Google de votre téléphone et nous vous ajouterons aux testeurs.",
    betaPlanItems: ["Versions anticipées via Google Play", "Mises à jour automatiques", "Signalez les bugs directement au développeur", "Quittez la bêta quand vous voulez"],
    betaPlanNote: "Les testeurs reçoivent les mises à jour en premier. Vos retours façonnent la version 1.0.",
    trust: [
      { title: "Sans permission Internet", text: "La version hors ligne ne peut pas se connecter à Internet. Chaque build est vérifié." },
      { title: "Chiffrement en couches", text: "Base SQLCipher, AES-256-GCM par élément, Argon2id pour votre mot de passe, Android Keystore pour l'empreinte." },
      { title: "Se verrouille seul", text: "Verrouillage à l'extinction de l'écran, après 5 minutes d'inactivité et 1 minute en arrière-plan. Captures d'écran bloquées." },
      { title: "Scellé pendant le verrouillage", text: "Ce que vous copiez app verrouillée est scellé avec X25519 et ouvert seulement après déverrouillage." },
    ],
    faqTitle: "Questions fréquentes",
    faq: [
      { q: "DotGhostBoard pour Android nécessite-t-il un compte ?", a: "Non. Ni compte ni cloud. Vos données sont chiffrées sur le téléphone et la version hors ligne n'a pas la permission Internet." },
      { q: "Peut-il lire le presse-papiers en arrière-plan ?", a: "Android ne l'autorise qu'au clavier actif ou à l'app ouverte. Avec Ghost Keyboard actif, les copies sont capturées ; sinon, utilisez Partager, la tuile des réglages rapides ou ouvrez l'app." },
      { q: "Le clavier va-t-il enregistrer mes mots de passe ?", a: "Seulement si vous activez les propositions et touchez Enregistrer. Elles sont désactivées par défaut." },
      { q: "Puis-je déplacer mon coffre entre Linux et Android ?", a: "Oui. Les deux apps lisent et écrivent le même format de sauvegarde .vault chiffré." },
      { q: "Et si j'oublie mon mot de passe maître ?", a: "Utilisez le Recovery Kit enregistré à la configuration. Sans mot de passe ni clé de récupération, personne ne peut ouvrir vos données, pas même nous." },
    ],
    linuxEyebrow: "Aussi sur votre ordinateur",
    linuxTitle: "Associez-le à DotGhostBoard pour Linux.",
    linuxText: "L'app Linux ajoute un coffre multimédia, la synchro LAN chiffrée et un tableau de bord complet. Scannez un QR code sur votre portable pour recevoir les rappels de jetons sur votre téléphone, et transférez vos comptes 2FA dans les deux sens par QR code, sans réseau.",
  },
  ru: {
    metaTitle: "DotGhostBoard для Android — зашифрованный буфер обмена, хранилище паролей и приватная клавиатура",
    metaDescription:
      "Зашифрованный буфер обмена, хранилище паролей и приватная клавиатура для Android. Отпечаток, без аккаунта и интернета. Работает с Linux.",
    eyebrow: "DotSuite · Android · Бета",
    headline: "Буфер обмена и хранилище — зашифрованы на вашем телефоне.",
    subheadline:
      "Храните скопированный текст, пароли и коды восстановления в зашифрованном хранилище, которое не покидает телефон. Разблокируйте отпечатком, печатайте на клавиатуре, которая не пускает секреты в буфер обмена, и переносите копии между Android и Linux.",
    betaCta: "Присоединиться к бете в Google Play",
    linuxCta: "DotGhostBoard для Linux",
    highlights: ["Бесплатно, открытый код", "Без аккаунта", "Без доступа к интернету", "Разблокировка отпечатком", "Английский и арабский"],
    keyboardEyebrow: "Ghost Keyboard",
    keyboardTitle: "Клавиатура, которая не пускает секреты в буфер обмена.",
    keyboardSub: "Вставляйте записи из хранилища прямо в поле ввода — пароль никогда не попадёт в системный буфер обмена.",
    keyboardShots: [
      { title: "Записи над клавишами", text: "Последние копии видны над клавиатурой — нажмите, чтобы вставить." },
      { title: "Арабская и английская", text: "Полные арабская и английская раскладки, символы и страница для разработчиков." },
      { title: "Поиск по хранилищу", text: "Ищите в хранилище прямо с клавиатуры и вставляйте секрет сразу." },
      { title: "Решаете вы", text: "Включите предложения сохранить пароль — клавиатура спросит перед сохранением. Без вашего ответа ничего не сохраняется." },
    ],
    galleryEyebrow: "Изнутри",
    galleryTitle: "Тот же стиль Ghost, что и в Linux.",
    gallerySub: "Настоящие экраны приложения с вымышленными данными.",
    screens: [
      { image: "android-history", tag: "История", title: "История буфера обмена", description: "Закреплённые записи, автотеги вроде #link и #code и копирование одним нажатием." },
      { image: "android-vault-detail", tag: "Хранилище", title: "Скрытые секреты", description: "Значения скрыты, пока вы их не покажете. Копируйте, редактируйте или смотрите прошлые значения." },
      { image: "android-vault-editor", tag: "Хранилище", title: "Новый секрет", description: "Категории, сроки действия и встроенный генератор паролей." },
      { image: "android-setup", tag: "Безопасность", title: "Мастер-пароль", description: "Задаётся один раз. Recovery Kit вернёт доступ, если вы его забудете." },
      { image: "android-settings", tag: "Настройки", title: "Понятные настройки", description: "Биометрия, автоблокировка, клавиатура и захват объяснены простыми словами." },
      { image: "android-history-arabic", tag: "العربية", title: "Арабский, справа налево", description: "Всё приложение работает на арабском с полной раскладкой справа налево." },
    ],
    betaEyebrow: "Бета",
    betaTitle: "Бесплатно и скоро в Google Play.",
    betaSub: "DotGhostBoard для Android в бета-версии. Станьте тестировщиком и получайте обновления через Google Play.",
    freeTitle: "Всё включено",
    freePrice: "Бесплатно",
    freeSub: "Без рекламы, аккаунта и подписки.",
    freeItems: [
      "Зашифрованная история буфера обмена",
      "Хранилище с категориями, сроками и генератором",
      "Отпечаток пальца и Recovery Kit",
      "Ghost Keyboard на английском и арабском",
      "Копии .vault, совместимые с Linux",
      "Напоминания о токенах и импорт кодов 2FA",
      "Аутентификатор с кодами 2FA в клавиатуре",
    ],
    betaPlanTitle: "Бета в Google Play",
    betaPlanPrice: "Открыта",
    betaPlanSub: "Пришлите адрес Google-аккаунта с вашего телефона, и мы добавим вас в тестировщики.",
    betaPlanItems: ["Ранние сборки через Google Play", "Автоматические обновления", "Сообщайте об ошибках напрямую разработчику", "Выйти из беты можно в любой момент"],
    betaPlanNote: "Тестировщики получают обновления первыми. Ваши отзывы формируют версию 1.0.",
    trust: [
      { title: "Без доступа к интернету", text: "Офлайн-сборка вообще не может выйти в интернет. Это проверяется в каждой сборке." },
      { title: "Многослойное шифрование", text: "База SQLCipher, AES-256-GCM для каждой записи, Argon2id для пароля, Android Keystore для отпечатка." },
      { title: "Блокируется сама", text: "При выключении экрана, после 5 минут бездействия и 1 минуты в фоне. Скриншоты запрещены." },
      { title: "Запечатано при блокировке", text: "Скопированное при заблокированном приложении запечатывается X25519 и открывается только после разблокировки." },
    ],
    faqTitle: "Частые вопросы",
    faq: [
      { q: "Нужен ли аккаунт для DotGhostBoard на Android?", a: "Нет. Ни аккаунта, ни облака. Данные зашифрованы на телефоне, а у офлайн-сборки нет доступа к интернету." },
      { q: "Может ли он читать буфер обмена в фоне?", a: "Android разрешает это только активной клавиатуре или открытому приложению. С Ghost Keyboard копии сохраняются; иначе используйте «Поделиться», плитку быстрых настроек или откройте приложение." },
      { q: "Будет ли клавиатура сохранять мои пароли?", a: "Только если вы включите предложения и нажмёте «Сохранить». По умолчанию они выключены." },
      { q: "Можно ли переносить хранилище между Linux и Android?", a: "Да. Оба приложения читают и пишут один и тот же зашифрованный формат .vault." },
      { q: "Что, если я забуду мастер-пароль?", a: "Используйте Recovery Kit, сохранённый при настройке. Без пароля или ключа восстановления никто не откроет ваши данные — даже мы." },
    ],
    linuxEyebrow: "И на компьютере",
    linuxTitle: "Используйте вместе с DotGhostBoard для Linux.",
    linuxText: "В Linux-версии есть медиахранилище, зашифрованная синхронизация по LAN и полная панель управления. Отсканируйте QR-код на ноутбуке, чтобы получать напоминания о токенах на телефон, и переносите аккаунты 2FA в обе стороны через QR-коды, без сети.",
  },
};
