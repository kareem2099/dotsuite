import type { DeletionRequestCopy } from "./deletion-request-copy";
import type { PrivacyLanguage } from "./privacy-language";
import type { PrivacyPolicyCopy } from "./privacy-policy-copy";

export const dotGlidePolicyCopy = {
  en: {
    title: "dotglide: privacy & local-network data policy",
    intro: "dotglide is a DotSuite encrypted KVM and LAN file transfer app for Linux and Android. The app operates entirely on your local Wi-Fi or Ethernet network without cloud accounts, tracking servers, analytics SDKs, or advertising.",
    updated: "Last updated: November 16, 2026",
    request: "Delete local app data",
    policy: "Read the dotglide privacy policy",
    sections: [
      [
        "Zero cloud storage, accounts, or analytics",
        "dotglide does not require an account, login, or cloud backend. We do not collect telemetry, crash analytics, advertising identifiers, usage profiles, or personal files on DotSuite servers. All keyboard, mouse, clipboard, discovery, and file payloads stay strictly inside your local area network (LAN / WLAN) between your own paired devices."
      ],
      [
        "End-to-end encrypted LAN communication",
        "Each connection negotiates a fresh ephemeral X25519 Diffie-Hellman key exchange and derives a 256-bit AES-GCM session key using HKDF-SHA256. Remote cursor deltas, clicks, keyboard text, clipboard updates (UDP 45454), and file transfers (TCP 12345 with SHA-256 verification) are encrypted end-to-end with an 8-hex SAS fingerprint displayed on both screens."
      ],
      [
        "AccessibilityService API disclosure (optional PC-to-Android control)",
        "Enabling dotglide in Android Accessibility Settings is completely optional. You can use Android-to-Linux touchpad, keyboard, Wake-on-LAN, and file sharing without turning it on. When you explicitly enable DotGlideAccessibilityService, the app uses Android's AccessibilityService API solely to draw a floating cursor overlay and inject tap, swipe, scroll, focused text input, and navigation shortcuts (Back, Home, Recents, Screenshot, Lock, Volume) triggered from your own paired Linux desktop over your encrypted LAN session. dotglide never reads background screen content for data collection, never logs keystrokes, and never transmits accessibility data outside your local network."
      ],
      [
        "Permissions and local preferences on your device",
        "Network and Wi-Fi multicast permissions allow UDP 45455 broadcast discovery (Scan LAN / WLAN) and Wake-on-LAN Magic Packets (UDP 9). Notification and foreground-service permissions keep incoming TCP transfers reliable and alert you when files finish saving to your Downloads/dotglide folder. Vibration handles the optional Find-My-Phone ping alert. On your device, Android SharedPreferences store only your last target IP, custom UDP/TCP ports, theme/sensitivity preferences, and saved PC LAN/WLAN MAC addresses for Wake-on-LAN."
      ],
      [
        "Data deletion and user control",
        "Because dotglide stores no cloud profile or server-side database, you control everything locally on your device. Clearing dotglide's app storage in Android Settings or uninstalling the app immediately removes all saved IPs, MAC addresses, port settings, and logs. Received files remain in your device's Downloads/dotglide folder until you delete them."
      ]
    ],
    linksTitle: "Source code & platform information"
  },
  ar: {
    title: "dotglide: سياسة الخصوصية والبيانات على الشبكة المحلية",
    intro: "dotglide تطبيق من DotSuite للتحكم المشفّر ومشاركة الملفات بين لينكس وأندرويد. يعمل التطبيق بالكامل داخل شبكتك المحلية (Wi-Fi أو Ethernet) بدون حسابات سحابية أو خوادم تتبّع أو تحليلات أو إعلانات.",
    updated: "آخر تحديث: ١٦ نوفمبر ٢٠٢٦",
    request: "حذف البيانات المحلية",
    policy: "قراءة سياسة خصوصية dotglide",
    sections: [
      [
        "بدون خوادم سحابية أو حسابات أو تتبّع",
        "لا يتطلب dotglide إنشاء حساب أو تسجيل دخول أو اتصال بالإنترنت السحابي. نحن لا نجمع بيانات استخدام أو تقارير تحليلات أو معرّفات إعلانية أو ملفات على خوادم DotSuite. كل حركات الماوس ولوحة المفاتيح والحافظة واكتشاف الأجهزة والملفات تبقى حصريًا داخل شبكتك المحلية بين أجهزتك فقط."
      ],
      [
        "تشفير طرف إلى طرف عبر الشبكة المحلية",
        "يُنشئ كل اتصال تبادل مفاتيح مؤقت X25519 ويشتق مفتاح AES-256-GCM عبر HKDF-SHA256. يتم تشفير أوامر التحكم والحافظة (UDP 45454) ونفق نقل الملفات (TCP 12345 مع فحص SHA-256) بالكامل، مع عرض بصمة التحقق SAS على الجهازين."
      ],
      [
        "إفصاح واجهة AccessibilityService (اختياري للتحكم من الكمبيوتر في الموبايل)",
        "تفعيل dotglide في إعدادات إمكانية الوصول (Accessibility) اختياري تمامًا؛ يمكنك استخدام الماوس والكيبورد من الموبايل للينكس ونقل الملفات وWake-on-LAN بدون تفعيله. عند تفعيلك لخدمة DotGlideAccessibilityService بإرادتك، يستخدمها التطبيق فقط لرسم مؤشر الماوس العائم وتنفيذ النقرات والسحب والتمرير وإدخال النص واختصارات النظام (الرجوع، الرئيسية، التطبيقات الحديثة، لقطة الشاشة، القفل، الصوت) الواردة من جهازك اللينكس عبر الجلسة المشفّرة. لا يقوم dotglide أبدًا بجمع محتوى الشاشة أو تسجيل ضغطات المفاتيح أو إرسال أي بيانات خارج شبكتك المحلية."
      ],
      [
        "الأذونات والبيانات المحفوظة محليًا على جهازك",
        "تُستخدم أذونات الشبكة والبث المتعدد (Multicast) لاكتشاف الأجهزة عبر UDP 45455 وإرسال حزم Wake-on-LAN (UDP 9). وتُستخدم الإشعارات وخدمة الخلفية لاستكمال نقل الملفات بأمان وإعلامك عند الحفظ في مجلد Downloads/dotglide، بينما يُستخدم الاهتزاز لتنبيه الرنين (Find My Device). يحفظ التطبيق محليًا فقط آخر IP مستهدف وعنوان MAC للـ LAN/WLAN وإعدادات البورت والمظهر."
      ],
      [
        "حذف البيانات والتحكم الكامل",
        "لعدم وجود حسابات أو قواعد بيانات على خوادمنا، تظل بياناتك على جهازك فقط. مسح بيانات التطبيق من إعدادات أندرويد أو إزالة تثبيته يحذف فورًا كل عناوين IP وMAC والإعدادات والسجلات المحلية، وتبقى الملفات المستلمة في Downloads/dotglide حتى تحذفها بنفسك."
      ]
    ],
    linksTitle: "الكود المصدري ومعلومات المنصة"
  },
  de: {
    title: "dotglide: Datenschutz & Richtlinie für lokale Netzwerke",
    intro: "dotglide ist eine verschlüsselte KVM- und LAN-Dateiübertragungs-App von DotSuite für Linux und Android. Sie arbeitet vollständig in Ihrem lokalen WLAN oder Ethernet ohne Cloud-Konten, Tracking-Server, Analyse-SDKs oder Werbung.",
    updated: "Zuletzt aktualisiert: 16. November 2026",
    request: "Lokale App-Daten löschen",
    policy: "Datenschutzerklärung von dotglide lesen",
    sections: [
      [
        "Keine Cloud-Speicherung, Konten oder Analysen",
        "dotglide erfordert weder Konto noch Anmeldung oder Cloud-Backend. Wir erfassen keine Telemetrie, Werbe-IDs, Nutzungsprofile oder Dateien auf Servern von DotSuite. Sämtliche Eingabe-, Zwischenablage-, Erkennungs- und Dateiübertragungsdaten verbleiben ausschließlich in Ihrem lokalen Netzwerk."
      ],
      [
        "Ende-zu-Ende-Verschlüsselung im LAN",
        "Jede Verbindung führt einen flüchtigen X25519-Schlüsselaustausch durch und leitet per HKDF-SHA256 einen 256-Bit-AES-GCM-Sitzungsschlüssel ab. Eingaben, Zwischenablage (UDP 45454) und Dateiübertragungen (TCP 12345 mit SHA-256) werden Ende-zu-Ende verschlüsselt und mit einem 8-stelligen SAS-Code verifiziert."
      ],
      [
        "Hinweis zur AccessibilityService-API (optionale PC-zu-Android-Steuerung)",
        "Die Aktivierung von dotglide in den Android-Bedienungshilfen ist vollständig optional. Touchpad, Tastatur, Wake-on-LAN und Dateiübertragung funktionieren auch ohne. Wenn Sie DotGlideAccessibilityService ausdrücklich aktivieren, nutzt die App die API ausschließlich zur Darstellung des schwebenden Mauszeigers und zur Ausführung von Tipp-, Wisch-, Scroll-, Texteingabe- und Navigationsbefehlen von Ihrem gekoppelten Linux-PC über die verschlüsselte LAN-Verbindung. Bildschirminhalte oder Eingaben werden niemals gesammelt oder ins Internet übertragen."
      ],
      [
        "Berechtigungen und lokale Einstellungen",
        "Netzwerk- und Multicast-Berechtigungen ermöglichen die Geräteerkennung (UDP 45455) und Wake-on-LAN-Pakete (UDP 9). Benachrichtigungen und Vordergrunddienste sichern TCP-Dateiübertragungen nach Downloads/dotglide. Lokal speichert Android nur Ziel-IP, Port-Einstellungen, Design sowie gespeicherte LAN-/WLAN-MAC-Adressen."
      ],
      [
        "Datenlöschung und Kontrolle",
        "Da keine Cloud-Daten gespeichert werden, haben Sie die volle Kontrolle auf Ihrem Gerät. Durch Löschen des App-Speichers oder Deinstallation von dotglide werden alle gespeicherten IPs, MAC-Adressen, Einstellungen und Protokolle sofort entfernt."
      ]
    ],
    linksTitle: "Quellcode & Plattforminformationen"
  },
  fr: {
    title: "dotglide : confidentialité et données sur réseau local",
    intro: "dotglide est une application DotSuite de contrôle KVM chiffré et de transfert de fichiers sur réseau local pour Linux et Android. Elle fonctionne entièrement sur votre Wi-Fi ou Ethernet local sans compte cloud, traceur, analytique ni publicité.",
    updated: "Dernière mise à jour : 16 novembre 2026",
    request: "Supprimer les données locales",
    policy: "Lire la politique de confidentialité de dotglide",
    sections: [
      [
        "Aucun stockage cloud, compte ni télémétrie",
        "dotglide ne nécessite aucun compte ni serveur distant. Nous ne collectons aucune donnée d'utilisation, identifiant publicitaire ni fichier sur les serveurs de DotSuite. Toutes les commandes, presse-papiers et fichiers restent strictement sur votre réseau local."
      ],
      [
        "Chiffrement de bout en bout sur LAN",
        "Chaque session négocie une clé éphémère X25519 et dérive une clé AES-256-GCM via HKDF-SHA256. Les événements clavier/souris, le presse-papiers (UDP 45454) et les fichiers (TCP 12345 avec contrôle SHA-256) sont chiffrés de bout en bout avec vérification SAS."
      ],
      [
        "Déclaration AccessibilityService (contrôle optionnel PC vers Android)",
        "L'activation de dotglide dans l'accessibilité Android est entièrement facultative. Lorsque vous activez volontairement DotGlideAccessibilityService, l'application utilise l'API uniquement pour afficher le curseur flottant et exécuter les gestes, défilements, saisies et raccourcis système envoyés par votre PC Linux appairé sur votre réseau local chiffré. Aucune capture ni donnée d'accessibilité n'est collectée ou transmise hors du réseau local."
      ],
      [
        "Autorisations et préférences locales",
        "Les autorisations réseau et multicast servent à la découverte UDP 45455 et aux paquets Wake-on-LAN (UDP 9). Les notifications et le service de premier plan fiabilisent la réception vers Downloads/dotglide. L'appareil conserve localement uniquement l'IP cible, les ports, le thème et les adresses MAC LAN/WLAN enregistrées."
      ],
      [
        "Suppression des données et contrôle utilisateur",
        "En l'absence de base cloud, effacer le stockage de dotglide dans les paramètres Android ou désinstaller l'application supprime immédiatement toutes les IP, adresses MAC et journaux locaux."
      ]
    ],
    linksTitle: "Code source et plateforme"
  },
  ru: {
    title: "dotglide: конфиденциальность и политика локальных данных",
    intro: "dotglide — приложение DotSuite для зашифрованного KVM-управления и передачи файлов по LAN между Linux и Android. Оно работает полностью в вашей локальной сети Wi-Fi или Ethernet без облачных аккаунтов, трекеров, аналитики и рекламы.",
    updated: "Последнее обновление: 16 ноября 2026 г.",
    request: "Удалить локальные данные",
    policy: "Читать политику конфиденциальности dotglide",
    sections: [
      [
        "Без облачного хранения, аккаунтов и аналитики",
        "dotglide не требует регистрации и облачных серверов. Мы не собираем телеметрию, рекламные идентификаторы, статистику или файлы на серверах DotSuite. Все нажатия клавиш, движения курсора, буфер обмена и файлы остаются строго внутри вашей локальной сети."
      ],
      [
        "Сквозное шифрование в локальной сети",
        "Каждое подключение создаёт эфемерные ключи X25519 и ключ AES-256-GCM через HKDF-SHA256. Управление, буфер обмена (UDP 45454) и файлы (TCP 12345 с проверкой SHA-256) шифруются сквозным образом с проверкой SAS-отпечатка."
      ],
      [
        "Раскрытие API AccessibilityService (опциональное управление с ПК)",
        "Включение dotglide в Специальных возможностях Android полностью добровольно. При включении DotGlideAccessibilityService используется исключительно для отображения курсора ПК и выполнения нажатий, свайпов, прокрутки, ввода текста и системных команд с вашего сопряжённого Linux-ПК по зашифрованной локальной сети. Приложение никогда не собирает содержимое экрана и не передаёт данные за пределы вашей сети."
      ],
      [
        "Разрешения и локальные настройки",
        "Сетевые и multicast-разрешения используются для обнаружения устройств (UDP 45455) и пакетов Wake-on-LAN (UDP 9). Уведомления и фоновый сервис обеспечивают стабильный приём файлов в Downloads/dotglide. Локально сохраняются только целевой IP, порты, тема и MAC-адреса для Wake-on-LAN."
      ],
      [
        "Удаление данных и контроль",
        "Поскольку облачные данные не хранятся, очистка хранилища приложения в настройках Android или удаление dotglide немедленно удаляет все локальные IP, MAC-адреса, настройки и журналы."
      ]
    ],
    linksTitle: "Исходный код и платформа"
  }
} satisfies Record<PrivacyLanguage, PrivacyPolicyCopy>;

export const dotGlideDeletionCopy = {
  en: {
    title: "Delete dotglide local data & pairing history",
    intro: "dotglide has no cloud accounts or remote user databases. All saved pairing IPs, Wake-on-LAN MAC addresses, and preferences live strictly on your Android device.",
    inApp: "Instant local removal: open Android Settings → Apps → dotglide → Storage & cache → Clear storage (or uninstall the app). This deletes every saved IP, MAC address, port preference, and log immediately.",
    scope: "What is stored locally on your device",
    items: [
      "Saved target Linux PC IPv4 addresses and custom UDP/TCP ports.",
      "Saved Linux PC LAN and WLAN MAC addresses used for Wake-on-LAN.",
      "Touchpad sensitivity, dark/light theme preference, and temporary session logs.",
      "Files you chose to receive from Linux, saved in your device's Downloads/dotglide folder."
    ],
    timing: "Because nothing is uploaded to DotSuite servers, clearing storage removes app preferences right away. If you still want assistance or have questions about data handling, you can prepare a support message below.",
    warning: "Clearing app storage resets your paired PC IPs, saved MAC addresses, and custom ports. Received files in the shared Downloads folder remain untouched unless you delete them in your file manager.",
    copies: "Third-party and network peers",
    retention: "Devices you connected to on your own local Wi-Fi/LAN (such as your Linux PC running dotglide desktop) retain any files you transferred to them and their own local application settings independently.",
    email: "Your contact email (for support reply)",
    uid: "Device model or question reference (optional)",
    hint: "Used only if you want to message support@dotsuite.dev with a question about dotglide data handling.",
    submit: "Prepare email to support",
    fallback: "Or email us directly",
    draft: "Your email app opens a draft. Nothing is sent automatically.",
    preview: "Message text — you can copy it into any email app",
    subject: "dotglide — Data handling & local deletion question",
    body: "Hello DotSuite Support,\nI am contacting you regarding dotglide data handling.\nReply email: ",
    id: "\nDevice / note: ",
    ending: "\nPlease respond regarding my question."
  },
  ar: {
    title: "حذف بيانات dotglide المحلية وسجل الاقتران",
    intro: "لا يمتلك dotglide حسابات سحابية أو قواعد بيانات على الإنترنت. كل عناوين IP وعناوين MAC للـ Wake-on-LAN والإعدادات تُحفظ محليًا على جهازك فقط.",
    inApp: "للحذف الفوري من جهازك: افتح إعدادات أندرويد ← التطبيقات ← dotglide ← التخزين ← مسح البيانات (Clear storage)، أو احذف التطبيق لإزالة كل عناوين IP وMAC والإعدادات والسجلات فورًا.",
    scope: "ما يتم حفظه محليًا على جهازك",
    items: [
      "عناوين IPv4 المستهدفة لأجهزة لينكس وإعدادات منافذ UDP/TCP.",
      "عناوين MAC لكروت LAN وWLAN المستخدمة في تشغيل الكمبيوتر عن بُعد (Wake-on-LAN).",
      "حساسية لوحة اللمس وتفضيل المظهر الليلي/النهاري وسجل الجلسة المؤقت.",
      "الملفات التي استلمتها من الكمبيوتر والمحفوظة في مجلد Downloads/dotglide."
    ],
    timing: "لعدم رفع أي بيانات إلى خوادم DotSuite، يتم المسح فورًا على جهازك. وإذا كان لديك أي استفسار إضافي يمكنك تجهيز رسالة للدعم أدناه.",
    warning: "مسح بيانات التطبيق يعيد ضبط عناوين IP وMAC المحفوظة، بينما تبقى الملفات المستلمة في مجلد التحميلات المشترك ما لم تحذفها من مدير الملفات.",
    copies: "الأجهزة الأخرى على شبكتك",
    retention: "تحتفظ أجهزة الكمبيوتر الخاصة بك على شبكتك المحلية بالملفات التي نقلتها إليها وإعداداتها المحلية بشكل مستقل عن هاتفك.",
    email: "بريدك الإلكتروني للرد",
    uid: "نوع الجهاز أو مرجع الاستفسار (اختياري)",
    hint: "يُستخدم فقط إذا أردت مراسلة support@dotsuite.dev بخصوص خصوصية dotglide.",
    submit: "تجهيز رسالة الدعم",
    fallback: "أو راسلنا مباشرة",
    draft: "سيفتح تطبيق البريد مسودة رسالة لتراجعها وتضغط إرسال بنفسك.",
    preview: "نص الرسالة — يمكنك نسخه لأي تطبيق بريد",
    subject: "dotglide — استفسار عن البيانات وحذفها محليًا",
    body: "مرحبًا دعم DotSuite،\nأتواصل بخصوص إدارة البيانات المحلية في dotglide.\nالبريد الإلكتروني للرد: ",
    id: "\nالجهاز / ملاحظة: ",
    ending: "\nشكرًا للمساعدة."
  },
  de: {
    title: "Lokale Daten & Kopplungsverlauf von dotglide löschen",
    intro: "dotglide nutzt keine Cloud-Konten oder Serverdatenbanken. Alle gespeicherten Ziel-IPs, Wake-on-LAN-MAC-Adressen und Einstellungen liegen ausschließlich lokal auf Ihrem Android-Gerät.",
    inApp: "Sofort lokal löschen: Öffnen Sie Android-Einstellungen → Apps → dotglide → Speicher & Cache → Speicherinhalt löschen (oder deinstallieren Sie die App). Alle IPs, MAC-Adressen, Ports und Protokolle werden sofort entfernt.",
    scope: "Was lokal gespeichert wird",
    items: [
      "Gespeicherte IPv4-Adressen Ihres Linux-PCs und benutzerdefinierte UDP/TCP-Ports.",
      "Gespeicherte LAN- und WLAN-MAC-Adressen für Wake-on-LAN.",
      "Touchpad-Empfindlichkeit, Designwahl und temporäre Sitzungsprotokolle.",
      "Empfangene Dateien in Downloads/dotglide."
    ],
    timing: "Da keine Daten auf DotSuite-Server hochgeladen werden, erfolgt die Löschung direkt auf Ihrem Gerät. Für Rückfragen können Sie unten eine E-Mail an den Support vorbereiten.",
    warning: "Das Löschen des App-Speichers setzt gekoppelte PC-IPs und MAC-Adressen zurück. Dateien im geteilten Downloads-Ordner bleiben erhalten, bis Sie diese selbst löschen.",
    copies: "Andere Geräte in Ihrem Netzwerk",
    retention: "Ihr gekoppelter Linux-PC behält lokal übertragene Dateien und eigene Desktop-Einstellungen unabhängig vom Smartphone.",
    email: "Ihre E-Mail-Adresse (für die Antwort)",
    uid: "Gerätemodell oder Hinweis (optional)",
    hint: "Nur für Rückfragen an support@dotsuite.dev.",
    submit: "E-Mail an Support vorbereiten",
    fallback: "Oder direkt schreiben",
    draft: "Ihre E-Mail-App öffnet einen Entwurf; nichts wird automatisch versendet.",
    preview: "Nachrichtentext zum Kopieren",
    subject: "dotglide — Frage zu Daten & lokaler Löschung",
    body: "Hallo DotSuite Support,\nich habe eine Frage zur lokalen Datenverarbeitung in dotglide.\nAntwort-E-Mail: ",
    id: "\nGerät / Hinweis: ",
    ending: "\nVielen Dank."
  },
  fr: {
    title: "Supprimer les données locales et l'historique dotglide",
    intro: "dotglide ne comporte aucun compte cloud ni base distante. Toutes les IP cibles, adresses MAC Wake-on-LAN et préférences restent strictement sur votre appareil Android.",
    inApp: "Suppression immédiate : ouvrez Paramètres Android → Applications → dotglide → Stockage → Effacer les données (ou désinstallez l'application).",
    scope: "Données enregistrées localement",
    items: [
      "Adresses IPv4 des PC Linux cibles et ports UDP/TCP.",
      "Adresses MAC LAN et WLAN pour Wake-on-LAN.",
      "Sensibilité du pavé tactile, thème et journaux temporaires.",
      "Fichiers reçus dans le dossier Downloads/dotglide."
    ],
    timing: "Comme aucune donnée n'est envoyée aux serveurs DotSuite, la suppression est immédiate sur votre appareil.",
    warning: "Effacer le stockage réinitialise les IP, MAC et ports enregistrés. Les fichiers déjà reçus dans Downloads restent présents jusqu'à suppression manuelle.",
    copies: "Appareils sur votre réseau local",
    retention: "Votre PC Linux conserve indépendamment les fichiers transférés et ses propres réglages locaux.",
    email: "Votre adresse e-mail",
    uid: "Modèle d'appareil ou référence (facultatif)",
    hint: "Utilisé uniquement si vous souhaitez écrire à support@dotsuite.dev.",
    submit: "Préparer un e-mail au support",
    fallback: "Ou écrivez-nous directement",
    draft: "Votre messagerie ouvrira un brouillon à relire avant envoi.",
    preview: "Texte du message",
    subject: "dotglide — Question sur les données locales",
    body: "Bonjour le support DotSuite,\nJe vous contacte concernant les données locales de dotglide.\nE-mail de réponse : ",
    id: "\nAppareil / remarque : ",
    ending: "\nMerci d'avance."
  },
  ru: {
    title: "Удаление локальных данных и истории dotglide",
    intro: "dotglide не использует облачные аккаунты или удалённые базы данных. Все сохранённые IP, MAC-адреса Wake-on-LAN и настройки хранятся только на вашем устройстве.",
    inApp: "Мгновенное удаление: откройте Настройки Android → Приложения → dotglide → Хранилище → Очистить данные (или удалите приложение).",
    scope: "Что хранится локально",
    items: [
      "Сохранённые IPv4-адреса Linux-ПК и порты UDP/TCP.",
      "Сохранённые MAC-адреса LAN и WLAN для Wake-on-LAN.",
      "Настройки чувствительности тачпада, темы и временные журналы.",
      "Файлы, полученные с ПК в папку Downloads/dotglide."
    ],
    timing: "Поскольку на серверы DotSuite ничего не загружается, очистка выполняется мгновенно на вашем телефоне.",
    warning: "Очистка хранилища сбросит сохранённые IP, MAC и порты. Полученные файлы в общей папке Downloads сохранятся до ручного удаления.",
    copies: "Устройства в вашей локальной сети",
    retention: "Ваш Linux-ПК независимо хранит переданные файлы и свои локальные настройки.",
    email: "Ваш e-mail для ответа",
    uid: "Модель устройства или заметка (необязательно)",
    hint: "Используется только для обращения в support@dotsuite.dev.",
    submit: "Подготовить письмо в поддержку",
    fallback: "Или напишите нам напрямую",
    draft: "Откроется черновик письма в вашем почтовом приложении.",
    preview: "Текст обращения",
    subject: "dotglide — вопрос по локальным данным",
    body: "Здравствуйте, поддержка DotSuite,\nОбращаюсь по вопросу обработки данных в dotglide.\nE-mail для ответа: ",
    id: "\nУстройство / комментарий: ",
    ending: "\nСпасибо."
  }
} satisfies Record<PrivacyLanguage, DeletionRequestCopy>;
