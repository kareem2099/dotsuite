import type { DeletionRequestCopy } from "./deletion-request-copy";
import type { PrivacyLanguage } from "./privacy-language";
import type { PrivacyPolicyCopy } from "./privacy-policy-copy";

export const dotGhostBoardPolicyCopy = {
  en: {
    title: "DotGhostBoard: privacy & offline data policy",
    intro: "DotSuite develops DotGhostBoard Offline for Android (dev.dotsuite.ghostboard). This policy covers the Android app, including its optional keyboard. The app works without an account, and its offline build has no internet permission, advertising SDK, or analytics.",
    updated: "Last updated: December 21, 2026",
    request: "Delete local app data",
    policy: "Read the DotGhostBoard privacy policy",
    sections: [
      [
        "What this policy covers",
        "DotSuite develops DotGhostBoard Offline for Android (dev.dotsuite.ghostboard). This policy covers the Android app, including its optional keyboard. The app works without an account. Its offline build has no internet permission, advertising SDK or analytics. DotSuite does not receive or sell the contents of your clipboard or Vault."
      ],
      [
        "Clipboard and keyboard",
        "When capture is enabled, the open app or active DotGhostBoard keyboard can read copied text. Ordinary clips enter local history; sensitive clips can trigger an offer to save them. Turning capture off stops automatic clipboard reads. Password-field offers require enabling the separate password setting. Eligible typed passwords are held temporarily in memory, and you choose whether to save them. The keyboard skips the app’s own fields and fields marked private by the editor."
      ],
      [
        "Vault, camera and reminders",
        "Vault entries, imported recovery codes and history are encrypted in local storage. Biometric unlock uses the Android system prompt and Keystore. Camera permission is used only while you scan a QR code (a 2FA account, a transfer from DotGhostBoard for Linux, a recovery sheet or a reminder); frames are decoded in memory and never saved or sent. Reminder IDs, expiry times and delivery status are stored locally so generic notifications can be delivered while the Vault is locked."
      ],
      [
        "Files, retention and deletion",
        "The system file picker opens files you select. Importing codes leaves the original TXT file in place. You choose where to save encrypted backups; a storage provider you choose handles its own copy. Delete individual records in the app or clear Android app storage to remove the local Vault, history, reminders and keys. Uninstalling also removes this app-private data. Separately delete exported backups and original text files wherever you keep them."
      ]
    ],
    linksTitle: "Platform & companion information"
  },
  ar: {
    title: "DotGhostBoard: سياسة الخصوصية والبيانات المحلية",
    intro: "تطوّر DotSuite تطبيق DotGhostBoard Offline لأندرويد (dev.dotsuite.ghostboard). تشمل هذه السياسة التطبيق ولوحة مفاتيحه الاختيارية. يعمل التطبيق دون حساب، وإصدار أوفلاين بلا صلاحية إنترنت أو إعلانات أو تحليلات.",
    updated: "آخر تحديث: ٢١ ديسمبر ٢٠٢٦",
    request: "حذف البيانات المحلية",
    policy: "قراءة سياسة خصوصية DotGhostBoard",
    sections: [
      [
        "نطاق السياسة",
        "تطوّر DotSuite تطبيق DotGhostBoard Offline لأندرويد (dev.dotsuite.ghostboard). تشمل هذه السياسة التطبيق ولوحة مفاتيحه الاختيارية. يعمل التطبيق دون حساب. إصدار أوفلاين بلا صلاحية إنترنت أو حزم إعلانات أو تحليلات. لا تستقبل DotSuite محتويات الحافظة أو الخزنة ولا تبيعها."
      ],
      [
        "الحافظة ولوحة المفاتيح",
        "عند تفعيل الالتقاط، يستطيع التطبيق المفتوح أو لوحة مفاتيح DotGhostBoard النشطة قراءة النص المنسوخ. تُحفظ العناصر العادية في السجل المحلي، وقد يظهر اقتراح بحفظ العناصر الحساسة. تعطيل الالتقاط يوقف القراءة التلقائية للحافظة. تتطلب اقتراحات كلمات المرور تفعيل إعداد مستقل. تُحفظ كلمة المرور المؤهلة مؤقتًا في الذاكرة وتختار بنفسك حفظها. تتخطى اللوحة حقول التطبيق نفسه والحقول التي يحددها محرر النص كخاصة."
      ],
      [
        "الخزنة والكاميرا والتذكيرات",
        "تُشفّر محتويات الخزنة وأكواد الاسترداد المستوردة وسجل الحافظة في التخزين المحلي. يعتمد الفتح بالبصمة على نظام أندرويد ومخزن مفاتيحه. تُستخدم الكاميرا فقط أثناء مسح رمز QR (حساب 2FA، أو نقل من DotGhostBoard على لينكس، أو ورقة الاسترداد، أو تذكير)، وتُفك الإطارات في الذاكرة ولا تُحفظ ولا تُرسل. يحتفظ التطبيق محليًا بمعرّفات التذكيرات ومواعيد الانتهاء وحالة الإرسال لعرض تنبيهات عامة والخزنة مقفولة."
      ],
      [
        "الملفات والاحتفاظ والحذف",
        "يفتح منتقي الملفات الملفات التي تختارها. يبقى ملف TXT الأصلي بعد الاستيراد. تختار مكان تصدير النسخ الاحتياطية المشفّرة، ويتولى مزوّد التخزين المختار نسخته. يمكنك حذف العناصر داخل التطبيق أو مسح بيانات التطبيق من إعدادات أندرويد لحذف الخزنة والسجل والتذكيرات والمفاتيح المحلية. حذف التطبيق يزيل بياناته الخاصة أيضًا. احذف ملفات النسخ الاحتياطية والنصوص الأصلية بشكل مستقل من مكان تخزينها."
      ]
    ],
    linksTitle: "معلومات المنصة والنسخة المرافقة"
  },
  de: {
    title: "DotGhostBoard: Datenschutz & Offline-Richtlinie",
    intro: "DotSuite entwickelt DotGhostBoard Offline für Android (dev.dotsuite.ghostboard). Diese Richtlinie gilt für die Android-App einschließlich ihrer optionalen Tastatur. Die App funktioniert ohne Konto, ohne Internetberechtigung, Werbung oder Analysen.",
    updated: "Zuletzt aktualisiert: 21. Dezember 2026",
    request: "Lokale App-Daten löschen",
    policy: "Datenschutzerklärung von DotGhostBoard lesen",
    sections: [
      [
        "Geltungsbereich dieser Richtlinie",
        "DotSuite entwickelt DotGhostBoard Offline für Android (dev.dotsuite.ghostboard). Diese Richtlinie gilt für die Android-App und ihre optionale Tastatur. Die App erfordert kein Konto. Die Offline-Version besitzt keine Internetberechtigung, kein Werbe-SDK und keine Analysen. DotSuite empfängt und verkauft weder Inhalte Ihrer Zwischenablage noch Ihres Tresors."
      ],
      [
        "Zwischenablage und Tastatur",
        "Bei aktivierter Erfassung können die geöffnete App oder die aktive DotGhostBoard-Tastatur kopierten Text lesen. Gewöhnliche Einträge landen im lokalen Verlauf; sensible Einträge können ein Speicherangebot auslösen. Das Deaktivieren der Erfassung stoppt automatisches Lesen. Vorschläge für Passwortfelder erfordern eine separate Einstellung; infrage kommende Passwörter werden nur kurz im Arbeitsspeicher gehalten und erst auf Ihren Wunsch gespeichert. Eigene Felder der App sowie als privat markierte Eingabefelder werden übersprungen."
      ],
      [
        "Tresor, Kamera und Erinnerungen",
        "Tresoreinträge, importierte Wiederherstellungscodes und der Verlauf werden lokal verschlüsselt gespeichert. Biometrisches Entsperren nutzt den Android-Systemdialog und den Android Keystore. Die Kamera wird nur beim Scannen eines QR-Codes genutzt (2FA-Konto, Übertragung von DotGhostBoard für Linux, Wiederherstellungsblatt oder Erinnerung); die Bilder werden im Arbeitsspeicher dekodiert und weder gespeichert noch gesendet. Erinnerungs-IDs, Ablaufzeiten und Zustellstatus werden lokal gespeichert, damit allgemeine Benachrichtigungen auch bei gesperrtem Tresor zugestellt werden können."
      ],
      [
        "Dateien, Aufbewahrung und Löschung",
        "Der System-Dateiauswahldialog öffnet nur von Ihnen gewählte Dateien; originale TXT-Dateien bleiben beim Import unverändert. Sie bestimmen den Speicherort verschlüsselter Backups selbst. Löschen Sie einzelne Einträge in der App, leeren Sie den App-Speicher in den Android-Einstellungen oder deinstallieren Sie die App, um Tresor, Verlauf, Erinnerungen und lokale Schlüssel zu entfernen. Exportierte Backups und Originaldateien löschen Sie separat an ihrem Speicherort."
      ]
    ],
    linksTitle: "Plattform- & Begleitinformationen"
  },
  fr: {
    title: "DotGhostBoard : confidentialité et politique hors ligne",
    intro: "DotSuite développe DotGhostBoard Offline pour Android (dev.dotsuite.ghostboard). Cette politique couvre l’application Android ainsi que son clavier optionnel. L’application fonctionne sans compte, sans autorisation Internet, sans publicité ni analytique.",
    updated: "Dernière mise à jour : 21 décembre 2026",
    request: "Supprimer les données locales",
    policy: "Lire la politique de confidentialité de DotGhostBoard",
    sections: [
      [
        "Champ d’application",
        "DotSuite développe DotGhostBoard Offline pour Android (dev.dotsuite.ghostboard). Cette politique couvre l’application Android et son clavier optionnel. Elle fonctionne sans compte. Sa version hors ligne ne demande aucune autorisation Internet et ne contient ni SDK publicitaire ni télémétrie. DotSuite ne reçoit ni ne vend le contenu de votre presse-papiers ou de votre coffre."
      ],
      [
        "Presse-papiers et clavier",
        "Lorsque la capture est activée, l’application ouverte ou le clavier DotGhostBoard actif peut lire le texte copié. Les extraits courants rejoignent l’historique local et les contenus sensibles peuvent proposer un enregistrement. Désactiver la capture arrête toute lecture automatique. Les propositions sur les champs de mot de passe nécessitent un réglage distinct ; les mots de passe éligibles restent brièvement en mémoire jusqu’à votre choix. Le clavier ignore les champs propres à l’application et les champs marqués privés."
      ],
      [
        "Coffre, caméra et rappels",
        "Les entrées du coffre, les codes de secours importés et l’historique sont chiffrés en stockage local. Le déverrouillage biométrique utilise l’invite système Android et le Keystore. La caméra sert uniquement pendant le scan d’un QR code (compte 2FA, transfert depuis DotGhostBoard pour Linux, fiche de récupération ou rappel) ; les images sont décodées en mémoire, jamais enregistrées ni envoyées. Les identifiants de rappel, dates d’expiration et états d’envoi sont stockés localement afin d’afficher des notifications génériques lorsque le coffre est verrouillé."
      ],
      [
        "Fichiers, conservation et suppression",
        "Le sélecteur de fichiers système ouvre uniquement les fichiers choisis et laisse les fichiers TXT d’origine intacts. Vous choisissez où enregistrer vos sauvegardes chiffrées. Supprimez des entrées dans l’application, effacez le stockage Android ou désinstallez l’application pour supprimer le coffre, l’historique, les rappels et les clés locales. Supprimez séparément vos sauvegardes exportées et vos fichiers texte d’origine."
      ]
    ],
    linksTitle: "Informations sur la plateforme"
  },
  ru: {
    title: "DotGhostBoard: конфиденциальность и офлайн-политика",
    intro: "DotSuite разрабатывает DotGhostBoard Offline для Android (dev.dotsuite.ghostboard). Эта политика распространяется на приложение Android и его дополнительную клавиатуру. Приложение работает без аккаунта, без разрешения на доступ в интернет, рекламы и аналитики.",
    updated: "Последнее обновление: 21 декабря 2026 г.",
    request: "Удалить локальные данные",
    policy: "Читать политику конфиденциальности DotGhostBoard",
    sections: [
      [
        "Область действия",
        "DotSuite разрабатывает DotGhostBoard Offline для Android (dev.dotsuite.ghostboard). Политика охватывает приложение и его дополнительную клавиатуру. Аккаунт не требуется. Офлайн-сборка не запрашивает доступ к интернету и не содержит рекламных SDK или аналитики. DotSuite не получает и не продаёт содержимое вашего буфера обмена или хранилища."
      ],
      [
        "Буфер обмена и клавиатура",
        "При включённом захвате открытое приложение или активная клавиатура DotGhostBoard могут читать скопированный текст. Обычные записи попадают в локальную историю, а чувствительные могут вызывать предложение сохранить их. Отключение захвата прекращает автоматическое чтение. Предложения для полей паролей включаются отдельной настройкой; подходящие пароли временно удерживаются в памяти до вашего решения. Клавиатура пропускает поля самого приложения и поля, отмеченные как приватные."
      ],
      [
        "Хранилище, камера и напоминания",
        "Записи хранилища, импортированные резервные коды и история шифруются локально на устройстве. Биометрическая разблокировка использует системный диалог Android и Keystore. Камера используется только во время сканирования QR-кода (аккаунт 2FA, перенос из DotGhostBoard для Linux, лист восстановления или напоминание); кадры декодируются в памяти и не сохраняются и не передаются. Идентификаторы напоминаний, сроки действия и статус доставки хранятся локально для показа общих уведомлений при заблокированном хранилище."
      ],
      [
        "Файлы, хранение и удаление",
        "Системный выбор файлов открывает только выбранные вами файлы, оставляя исходные TXT-файлы на месте. Вы сами выбираете, где сохранять зашифрованные резервные копии. Удалите отдельные записи в приложении, очистите хранилище приложения в настройках Android или удалите приложение, чтобы стереть локальное хранилище, историю, напоминания и ключи. Экспортированные резервные копии и исходные текстовые файлы удаляются отдельно."
      ]
    ],
    linksTitle: "Информация о платформе"
  }
} satisfies Record<PrivacyLanguage, PrivacyPolicyCopy>;

export const dotGhostBoardDeletionCopy = {
  en: {
    title: "Delete DotGhostBoard local data & Vault",
    intro: "DotGhostBoard Offline for Android has no cloud account or remote server database. Your clipboard history, encrypted Vault, recovery codes, reminders, and encryption keys live strictly on your Android device.",
    inApp: "Instant local removal: delete individual items inside the app, or open Android Settings → Apps → DotGhostBoard → Storage & cache → Clear storage (or uninstall the app). This permanently removes the local Vault, clipboard history, reminders, and encryption keys.",
    scope: "What is stored locally on your device",
    items: [
      "Your encrypted Vault database, saved secrets, and imported recovery codes.",
      "Local clipboard history entries and sealed capture queue items.",
      "Local token-expiry reminder schedules and delivery status.",
      "Local encryption keys and optional Android Keystore biometric bindings."
    ],
    timing: "Because DotGhostBoard Offline sends nothing to DotSuite servers, clearing storage or uninstalling removes all app-private data immediately. If you have questions about local data handling, you can prepare a support email below.",
    warning: "Clearing app storage or uninstalling permanently erases your local Vault and keys. Exported .vault backups and original TXT files you imported remain wherever you saved them until you delete them separately.",
    copies: "Exported backups and companion devices",
    retention: "Encrypted .vault backup files stored in folders or cloud providers you selected, as well as the separate DotGhostBoard Linux desktop app on your PC, are managed independently under your control.",
    email: "Your contact email (for support reply)",
    uid: "Device model or question reference (optional)",
    hint: "Used only if you want to message support@dotsuite.dev with a question about DotGhostBoard data handling. Never include passwords, secrets, or recovery codes.",
    submit: "Prepare email to support",
    fallback: "Or email us directly",
    draft: "Your email app opens a draft. Nothing is sent automatically.",
    preview: "Message text — you can copy it into any email app",
    subject: "DotGhostBoard Android — Local data & deletion question",
    body: "Hello DotSuite Support,\nI am contacting you regarding local data handling in DotGhostBoard for Android.\nReply email: ",
    id: "\nDevice / note: ",
    ending: "\nPlease respond regarding my question."
  },
  ar: {
    title: "حذف بيانات وخزنة DotGhostBoard المحلية",
    intro: "لا يمتلك تطبيق DotGhostBoard Offline لأندرويد أي حساب سحابي أو قاعدة بيانات على الإنترنت. سجل الحافظة والخزنة المشفّرة وأكواد الاسترداد والتذكيرات ومفاتيح التشفير محفوظة محليًا على جهازك فقط.",
    inApp: "للحذف الفوري من جهازك: احذف العناصر داخل التطبيق، أو افتح إعدادات أندرويد ← التطبيقات ← DotGhostBoard ← التخزين ← مسح البيانات (Clear storage)، أو احذف التطبيق لإزالة الخزنة والسجل والتذكيرات والمفاتيح نهائيًا.",
    scope: "ما يتم حفظه محليًا على جهازك",
    items: [
      "قاعدة بيانات الخزنة المشفّرة والعناصر المحفوظة وأكواد الاسترداد المستوردة.",
      "سجل الحافظة المحلي وعناصر الالتقاط المغلّفة أثناء القفل.",
      "مواعيد تذكيرات انتهاء صلاحية التوكنات وحالة تسليمها محليًا.",
      "مفاتيح التشفير المحلية وربط البصمة الاختياري في Android Keystore."
    ],
    timing: "لعدم إرسال أي بيانات إلى خوادم DotSuite، يتم حذف كل البيانات الخاصة بالتطبيق فورًا عند مسح التخزين أو إزالة التطبيق. وإذا كان لديك أي استفسار يمكنك تجهيز رسالة للدعم أدناه.",
    warning: "مسح بيانات التطبيق أو إزالته يحذف الخزنة والمفاتيح المحلية نهائيًا. ملفات النسخ الاحتياطي المشفّرة (.vault) وملفات TXT الأصلية التي استوردتها تبقى في مكان حفظها حتى تحذفها بنفسك.",
    copies: "النسخ الاحتياطية والأجهزة الأخرى",
    retention: "تبقى ملفات النسخ الاحتياطي (.vault) في المجلدات أو مزوّدي التخزين الذين اخترتهم، وكذلك نسخة DotGhostBoard لسطح مكتب لينكس، تحت تحكمك المستقل.",
    email: "بريدك الإلكتروني للرد",
    uid: "نوع الجهاز أو مرجع الاستفسار (اختياري)",
    hint: "يُستخدم فقط لمراسلة support@dotsuite.dev بخصوص خصوصية DotGhostBoard. لا ترسل أبدًا كلمات مرور أو أسرارًا أو أكواد استرداد.",
    submit: "تجهيز رسالة الدعم",
    fallback: "أو راسلنا مباشرة",
    draft: "سيفتح تطبيق البريد مسودة لتراجعها وترسلها بنفسك.",
    preview: "نص الرسالة — يمكنك نسخه لأي تطبيق بريد",
    subject: "DotGhostBoard Android — استفسار عن البيانات المحلية والحذف",
    body: "مرحبًا دعم DotSuite،\nأتواصل بخصوص إدارة البيانات المحلية في DotGhostBoard لأندرويد.\nالبريد الإلكتروني للرد: ",
    id: "\nالجهاز / ملاحظة: ",
    ending: "\nشكرًا للمساعدة."
  },
  de: {
    title: "Lokale Daten & Tresor von DotGhostBoard löschen",
    intro: "DotGhostBoard Offline für Android nutzt kein Cloud-Konto und keine Serverdatenbank. Zwischenablageverlauf, verschlüsselter Tresor, Wiederherstellungscodes, Erinnerungen und Schlüssel liegen ausschließlich lokal auf Ihrem Gerät.",
    inApp: "Sofort lokal löschen: Löschen Sie einzelne Einträge in der App oder öffnen Sie Android-Einstellungen → Apps → DotGhostBoard → Speicher & Cache → Speicherinhalt löschen (oder deinstallieren Sie die App).",
    scope: "Was lokal auf Ihrem Gerät gespeichert wird",
    items: [
      "Verschlüsselte Tresor-Datenbank, gespeicherte Geheimnisse und importierte Wiederherstellungscodes.",
      "Lokaler Zwischenablageverlauf und versiegelte Erfassungseinträge.",
      "Lokale Erinnerungszeiten für Token-Abläufe und Zustellstatus.",
      "Lokale Verschlüsselungsschlüssel und optionale Android-Keystore-Biometriebindung."
    ],
    timing: "Da keine Daten an DotSuite-Server gesendet werden, entfernt das Löschen des Speichers oder die Deinstallation alle privaten App-Daten sofort.",
    warning: "Das Löschen des App-Speichers oder die Deinstallation entfernt den lokalen Tresor und alle Schlüssel dauerhaft. Exportierte .vault-Backups und originale TXT-Dateien müssen separat gelöscht werden.",
    copies: "Exportierte Backups und Begleitgeräte",
    retention: "Verschlüsselte .vault-Backups an einem von Ihnen gewählten Speicherort sowie die separate DotGhostBoard-Desktop-App unter Linux werden unabhängig von Ihnen verwaltet.",
    email: "Ihre E-Mail-Adresse (für die Antwort)",
    uid: "Gerätemodell oder Hinweis (optional)",
    hint: "Nur für Rückfragen an support@dotsuite.dev. Senden Sie niemals Passwörter oder Wiederherstellungscodes.",
    submit: "E-Mail an Support vorbereiten",
    fallback: "Oder direkt schreiben",
    draft: "Ihre E-Mail-App öffnet einen Entwurf; nichts wird automatisch versendet.",
    preview: "Nachrichtentext zum Kopieren",
    subject: "DotGhostBoard Android — Frage zu lokalen Daten & Löschung",
    body: "Hallo DotSuite Support,\nich habe eine Frage zur lokalen Datenverarbeitung in DotGhostBoard für Android.\nAntwort-E-Mail: ",
    id: "\nGerät / Hinweis: ",
    ending: "\nVielen Dank."
  },
  fr: {
    title: "Supprimer les données locales et le coffre DotGhostBoard",
    intro: "DotGhostBoard Offline pour Android n’utilise aucun compte cloud ni serveur distant. Votre historique, votre coffre chiffré, vos codes de secours, vos rappels et vos clés restent uniquement sur votre appareil Android.",
    inApp: "Suppression immédiate : supprimez des entrées dans l’application, ou ouvrez Paramètres Android → Applications → DotGhostBoard → Stockage → Effacer les données (ou désinstallez l’application).",
    scope: "Données enregistrées localement",
    items: [
      "Base de données du coffre chiffré, secrets enregistrés et codes de secours importés.",
      "Historique local du presse-papiers et captures scellées pendant le verrouillage.",
      "Rappels locaux d’expiration de jetons et état d’envoi.",
      "Clés de chiffrement locales et association biométrique optionnelle dans Android Keystore."
    ],
    timing: "Comme aucune donnée n’est envoyée aux serveurs de DotSuite, l’effacement du stockage ou la désinstallation supprime immédiatement toutes les données privées de l’application.",
    warning: "Effacer le stockage ou désinstaller supprime définitivement votre coffre local et vos clés. Les sauvegardes .vault exportées et les fichiers TXT d’origine doivent être supprimés séparément.",
    copies: "Sauvegardes exportées et autres appareils",
    retention: "Les sauvegardes chiffrées .vault enregistrées à l’emplacement de votre choix ainsi que l’application Linux DotGhostBoard restent gérées séparément sous votre contrôle.",
    email: "Votre adresse e-mail",
    uid: "Modèle d’appareil ou référence (facultatif)",
    hint: "Uniquement pour écrire à support@dotsuite.dev. N’envoyez jamais de mots de passe ou de codes de secours.",
    submit: "Préparer un e-mail au support",
    fallback: "Ou écrivez-nous directement",
    draft: "Votre messagerie ouvrira un brouillon à relire avant envoi.",
    preview: "Texte du message",
    subject: "DotGhostBoard Android — Question sur les données locales",
    body: "Bonjour le support DotSuite,\nJe vous contacte concernant les données locales de DotGhostBoard pour Android.\nE-mail de réponse : ",
    id: "\nAppareil / remarque : ",
    ending: "\nMerci d’avance."
  },
  ru: {
    title: "Удаление локальных данных и хранилища DotGhostBoard",
    intro: "DotGhostBoard Offline для Android не использует облачный аккаунт или удалённый сервер. История буфера обмена, зашифрованное хранилище, резервные коды, напоминания и ключи хранятся только на вашем устройстве.",
    inApp: "Мгновенное удаление: удалите отдельные записи в приложении или откройте Настройки Android → Приложения → DotGhostBoard → Хранилище → Очистить данные (либо удалите приложение).",
    scope: "Что хранится локально",
    items: [
      "Зашифрованная база хранилища, сохранённые секреты и импортированные резервные коды.",
      "Локальная история буфера обмена и запечатанная очередь захвата.",
      "Локальные напоминания об истечении срока токенов и статус доставки.",
      "Локальные ключи шифрования и опциональная биометрическая привязка Android Keystore."
    ],
    timing: "Поскольку на серверы DotSuite ничего не передаётся, очистка данных или удаление приложения мгновенно стирает все локальные данные приложения.",
    warning: "Очистка хранилища или удаление приложения безвозвратно удаляет локальное хранилище и ключи. Экспортированные резервные копии .vault и исходные TXT-файлы необходимо удалять отдельно.",
    copies: "Резервные копии и другие устройства",
    retention: "Зашифрованные файлы .vault в выбранных вами папках или облачных сервисах, а также отдельная Linux-версия DotGhostBoard на ПК управляются независимо вами.",
    email: "Ваш e-mail для ответа",
    uid: "Модель устройства или заметка (необязательно)",
    hint: "Используется только для связи с support@dotsuite.dev. Никогда не отправляйте пароли или резервные коды.",
    submit: "Подготовить письмо в поддержку",
    fallback: "Или напишите нам напрямую",
    draft: "Откроется черновик письма в вашем почтовом приложении.",
    preview: "Текст обращения",
    subject: "DotGhostBoard Android — вопрос по локальным данным",
    body: "Здравствуйте, поддержка DotSuite,\nОбращаюсь по вопросу локальных данных в DotGhostBoard для Android.\nE-mail для ответа: ",
    id: "\nУстройство / комментарий: ",
    ending: "\nСпасибо."
  }
} satisfies Record<PrivacyLanguage, DeletionRequestCopy>;
