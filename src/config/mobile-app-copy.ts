import type { PrivacyLanguage } from "@/components/privacy/privacy-language";
import type { MobileAppId } from "./mobile-apps";

type Feature = readonly [title: string, description: string];
type ProductCopy = { category: string; headline: string; intro: string; features: readonly [Feature, Feature, Feature] };
type Copy = {
  catalog: string; catalogIntro: string; android: string; tools: string; details: string; install: string; comingSoon: string; screenshots: string;
  resources: string; resourceIntro: string; terms: string; privacy: string; deletion: string;
  support: string; source: string; legalIndex: string;
  apps: Record<MobileAppId, ProductCopy>;
};

export const mobileAppCopy = {
  en: {
    catalog: "All products", catalogIntro: "Explore dotsuite’s Android apps and tools for VS Code, Linux and the web.", android: "Android apps", tools: "Developer tools", details: "Explore app",
    comingSoon: "Coming soon to Google Play", install: "Get it on Google Play", screenshots: "A look inside", resources: "Support & legal",
    resourceIntro: "Find the app’s terms, see how your data is handled, or request account deletion.",
    terms: "Terms of use", privacy: "Privacy policy", deletion: "Delete account & data",
    support: "Email support", source: "Source on GitHub", legalIndex: "Android app privacy",
    apps: {
      dotzizo: { category: "Arcade driving game", headline: "One finger. All of Cairo traffic.", intro: "Dodge microbuses, tuk-tuks and horse carriages, shave past cars to fill your nitro, and deliver the order before the gang boss catches you. Plays offline; menus and dialogue are in Egyptian Arabic.", features: [
        ["Drive with one finger", "Slide through ten levels and two boss fights across Downtown and the Corniche."],
        ["Get close, go faster", "Near misses fill your nitro and earn coins. Honk, and the street answers back."],
        ["Make it yours", "Upgrade six cars, then add neon, rims, flames, your own words, even a sofa on the roof."],
      ] },
      dotghostboard: {
        category: "Clipboard and Vault",
        headline: "Your clipboard and vault, offline.",
        intro: "Keep copied text and recovery codes on your phone. Scan a reminder from your laptop to track a token’s expiry locally.",
        features: [
          ["Clipboard & Vault", "Switch between clipboard history, encrypted vault entries, and token reminders in one view."],
          ["Protected secret details", "Keep saved values masked by default — tap to reveal, copy, edit, or delete locally."],
          ["Offline session lock", "Lock your local Vault with your master password, biometric unlock, or recovery key."],
        ],
      },
      dotreminder: { category: "Planning & reminders", headline: "A little less to remember.", intro: "Put everyday tasks, recurring reminders and upcoming plans in one place. Pick a time, add the details and see what’s next on your calendar.", features: [
        ["See what’s next", "Find your upcoming reminders at a glance and organize them into categories."],
        ["Set it for your schedule", "Choose a date and time, add notes and repeat reminders when you need them."],
        ["Plan around your calendar", "Browse your reminders by date and see what’s coming up before the day starts."],
      ] },
      dotshredzilla: { category: "Workout tracking", headline: "Make every set count.", intro: "Log your reps and weights, follow a workout and see how your lifts change over time. Keep training history and personal records close at hand.", features: [
        ["See your training at a glance", "Find your exercises, routines and progress in one place."],
        ["Stay in the session", "Record sets as you train and use the rest timer between sets."],
        ["Track your best lifts", "Review personal records and training history to see how far you’ve come."],
      ] },
      dotglide: { category: "Encrypted Linux & Android KVM", headline: "Your phone and PC, one workspace.", intro: "Turn your Android phone into an encrypted 120Hz touchpad, gyro air mouse and shortcut deck for Linux, wake your PC with Wake-on-LAN/WLAN, control Android from your PC cursor, and beam SHA-256 verified files across LAN.", features: [
        ["Pair, wake & bridge screens", "Auto-discover Linux peers across LAN or WLAN, scan QR to connect with X25519 + AES-256-GCM, wake your PC over WoL, or slide your PC mouse onto Android."],
        ["120Hz touchpad & shortcuts", "Glide, tap, two-finger scroll, drag-lock, tilt with Gyro Air Mouse, and fire Linux or Android system shortcuts with one tap."],
        ["Verified encrypted File Hub", "Stream files in both directions over an X25519 + AES-256-GCM TCP tunnel with zlib compression, .part resume, and SHA-256 verification."],
      ] },
    },
  },
  ar: {
    catalog: "كل المنتجات", catalogIntro: "استكشف تطبيقات أندرويد وأدوات dotsuite لـ VS Code ولينكس والويب.", android: "تطبيقات أندرويد", tools: "أدوات المطورين", details: "استكشف التطبيق",
    comingSoon: "قريبًا على Google Play", install: "حمّله من Google Play", screenshots: "جولة داخل التطبيق", resources: "الدعم والوثائق القانونية",
    resourceIntro: "اطّلع على شروط التطبيق، واعرف كيف نتعامل مع بياناتك، أو اطلب حذف حسابك.",
    terms: "شروط الاستخدام", privacy: "سياسة الخصوصية", deletion: "حذف الحساب والبيانات",
    support: "راسل الدعم", source: "الكود على GitHub", legalIndex: "خصوصية تطبيقات أندرويد",
    apps: {
      dotzizo: { category: "لعبة قيادة أركيد", headline: "صباع واحد.. وزحمة القاهرة كلها.", intro: "عدّي من بين الميكروباصات والتكاتك والحناطير، اقرب من العربيات عشان تملا النيترو، ووصّل الأوردر قبل ما المعلم شاكوش يمسكك. من غير نت.", features: [
        ["سوق بصباع واحد", "عشر مراحل ومعركتين مع زعماء في وسط البلد وعلى الكورنيش."],
        ["اقرب أكتر، اجري أسرع", "التعدية القريبة بتملا النيترو وبتكسّبك فلوس. وزمّر، الشارع هيرد عليك."],
        ["زوّقها على مزاجك", "طوّر ست عربيات، وركّب نيون وجنوط ولهب وكلامك على الإزاز، وحتى كنبة على السقف."],
      ] },
      dotghostboard: {
        category: "الحافظة والخزنة",
        headline: "حافظتك وخزنتك على جهازك",
        intro: "احتفظ بالنصوص المنسوخة وأكواد الاسترداد على موبايلك. امسح رمز التذكير من اللاب لمتابعة موعد انتهاء التوكن محليًا.",
        features: [
          ["الحافظة والخزنة", "تنقّل بين سجل الحافظة وعناصر الخزنة المشفّرة وتذكيرات التوكنات من شاشة واحدة."],
          ["عرض آمن للأسرار", "تبقى القيم المحفوظة مخفية افتراضيًا — اضغط للإظهار أو النسخ أو التعديل أو الحذف محليًا."],
          ["قفل الجلسة أوفلاين", "اقفل الخزنة المحلية بكلمة المرور الرئيسية أو البصمة أو مفتاح الاسترداد."],
        ],
      },
      dotreminder: { category: "التخطيط والتذكيرات", headline: "خلّي بالك مرتاح.", intro: "اجمع مهامك اليومية وتذكيراتك المتكررة وخططك القادمة في مكان واحد. اختار الموعد، أضف التفاصيل، وشوف اللي جاي على التقويم.", features: [
        ["شوف اللي جاي", "اعرف تذكيراتك القادمة بنظرة واحدة ورتّبها في فئات."],
        ["تذكير على جدولك", "اختار اليوم والوقت، أضف ملاحظات، وكرّر التذكير حسب احتياجك."],
        ["خطّط بالتقويم", "استعرض التذكيرات حسب التاريخ واعرف اللي مستنيك قبل ما يبدأ اليوم."],
      ] },
      dotshredzilla: { category: "متابعة التمارين", headline: "كل مجموعة تفرق.", intro: "سجّل التكرارات والأوزان، تابع تمرينك، وشوف تطوّرك مع الوقت. سجل التمارين وأرقامك الشخصية دايمًا في متناولك.", features: [
        ["تمرينك في نظرة واحدة", "تلاقي التمارين والخطط وتقدّمك في مكان واحد."],
        ["ركّز في تمرينك", "سجّل مجموعاتك أثناء التمرين واستخدم مؤقّت الراحة بين المجموعات."],
        ["تابع أرقامك الشخصية", "راجع أفضل أوزانك وسجل تمارينك عشان تعرف وصلت لفين."],
      ] },
      dotglide: { category: "ربط وتشفير لينكس وأندرويد", headline: "موبايلك والكمبيوتر في مساحة واحدة.", intro: "حوّل أندرويد إلى لوحة لمس مشفّرة 120Hz وماوس هوائي بالجيروسكوب واختصارات للينكس، وافتح جهازك عبر Wake-on-LAN/WLAN، وتحكم في أندرويد بماوس الكمبيوتر، وانقل الملفات بتشفير AES-256-GCM والتحقق بـ SHA-256 بدون سحابة.", features: [
        ["ربط فوري وتشغيل عن بُعد", "اكتشف جهاز لينكس عبر LAN أو WLAN أو امسح QR لربط مشفّر، وافتح الكمبيوتر بـ Wake-on-LAN، أو حرّك ماوس الكمبيوتر داخل شاشة الموبايل."],
        ["لوحة لمس 120Hz واختصارات", "تحريك دقيق وسكرول بصباعين وDrag-Lock وماوس جيروسكوب، مع أزرار اختصارات سريعة لنظامي لينكس وأندرويد."],
        ["مشاركة ملفات موثّقة ومشفّرة", "تبادل الملفات في الاتجاهين عبر نفق TCP مشفّر بـ X25519 + AES-256-GCM مع ضغط zlib واستكمال النقل وفحص SHA-256."],
      ] },
    },
  },
  de: {
    catalog: "Alle Produkte", catalogIntro: "Entdecken Sie die Android-Apps und Werkzeuge von dotsuite für VS Code, Linux und das Web.", android: "Android-Apps", tools: "Entwicklerwerkzeuge", details: "App entdecken",
    comingSoon: "Bald bei Google Play", install: "Bei Google Play herunterladen", screenshots: "Ein Blick in die App", resources: "Support und Rechtliches",
    resourceIntro: "Hier finden Sie die Nutzungsbedingungen, Informationen zum Datenschutz und die Kontolöschung.",
    terms: "Nutzungsbedingungen", privacy: "Datenschutzerklärung", deletion: "Konto und Daten löschen",
    support: "Support per E-Mail", source: "Quellcode auf GitHub", legalIndex: "Datenschutz für Android-Apps",
    apps: {
      dotzizo: { category: "Arcade-Fahrspiel", headline: "Ein Finger. Der ganze Verkehr Kairos.", intro: "Weichen Sie Minibussen, Tuk-Tuks und Kutschen aus, füllen Sie mit knappen Überholmanövern das Nitro und liefern Sie, bevor der Bandenchef Sie erwischt. Offline spielbar; Menüs und Dialoge auf ägyptischem Arabisch.", features: [
        ["Mit einem Finger fahren", "Zehn Level und zwei Bosskämpfe in der Innenstadt und an der Corniche."],
        ["Näher ran, schneller weg", "Knappe Manöver füllen das Nitro und bringen Münzen. Hupen Sie, und die Straße antwortet."],
        ["Ganz Ihr Stil", "Sechs Autos mit Upgrades, Neon, Felgen, Flammen, eigenen Texten und sogar einem Sofa auf dem Dach."],
      ] },
      dotghostboard: {
        category: "Zwischenablage und Tresor",
        headline: "Zwischenablage und Tresor auf deinem Gerät.",
        intro: "Speichere kopierte Texte und Wiederherstellungscodes lokal. Scanne eine Erinnerung vom Laptop, um den Ablauf eines Tokens zu verfolgen.",
        features: [
          ["Verlauf & Tresor", "Wechsle direkt zwischen Zwischenablageverlauf, verschlüsseltem Tresor und Token-Erinnerungen."],
          ["Geschützte Details", "Gespeicherte Werte bleiben standardmäßig maskiert — tippe zum Anzeigen, Kopieren oder Bearbeiten."],
          ["Offline-Sitzungssperre", "Sperre deinen lokalen Tresor mit Master-Passwort, Biometrie oder Wiederherstellungsschlüssel."],
        ],
      },
      dotreminder: { category: "Planung und Erinnerungen", headline: "Weniger im Kopf behalten.", intro: "Sammeln Sie Aufgaben, wiederkehrende Erinnerungen und Pläne an einem Ort. Legen Sie Zeit und Details fest und sehen Sie im Kalender, was ansteht.", features: [
        ["Alles im Blick", "Sehen Sie bevorstehende Erinnerungen und sortieren Sie sie nach Kategorien."],
        ["Passend zu Ihrem Zeitplan", "Wählen Sie Datum und Uhrzeit, ergänzen Sie Notizen und legen Sie Wiederholungen fest."],
        ["Mit dem Kalender planen", "Sehen Sie Ihre Erinnerungen nach Datum und behalten Sie kommende Termine im Blick."],
      ] },
      dotshredzilla: { category: "Trainingstagebuch", headline: "Jeder Satz zählt.", intro: "Erfassen Sie Wiederholungen und Gewichte, folgen Sie Ihrem Training und verfolgen Sie Ihre Entwicklung. Verlauf und persönliche Bestleistungen bleiben griffbereit.", features: [
        ["Training im Überblick", "Übungen, Routinen und Fortschritt an einem Ort."],
        ["Im Training bleiben", "Erfassen Sie Ihre Sätze und nutzen Sie den Pausentimer dazwischen."],
        ["Bestleistungen verfolgen", "Überprüfen Sie Ihre persönlichen Rekorde und Ihren Trainingsverlauf."],
      ] },
      dotglide: { category: "Verschlüsselte Linux-&-Android-KVM", headline: "Smartphone und PC nahtlos vereint.", intro: "Steuern Sie Linux kabellos per 120-Hz-Touchpad und Gyro-Air-Mouse, wecken Sie Ihren PC per Wake-on-LAN/WLAN, bedienen Sie Android direkt mit der PC-Maus und übertragen Sie SHA-256-geprüfte Dateien lokal über AES-256-GCM.", features: [
        ["Erkennen, wecken & verbinden", "LAN-/WLAN-Radar und QR-Pairing mit X25519 + AES-256-GCM, Wake-on-LAN und nahtloser Cursor-Übergang vom PC zu Android."],
        ["120-Hz-Touchpad & Kurzbefehle", "Präzise Gesten, Drag-Lock, Gyro-Maus, Tastatur und System-Shortcuts für Linux und Android mit einem Tippen."],
        ["Verschlüsselter Datei-Hub", "Bidirektionale TCP-Übertragung über X25519 + AES-256-GCM mit zlib-Komprimierung, Fortsetzen und SHA-256-Prüfsumme."],
      ] },
    },
  },
  fr: {
    catalog: "Tous les produits", catalogIntro: "Découvrez les applications Android et les outils dotsuite pour VS Code, Linux et le Web.", android: "Applications Android", tools: "Outils de développement", details: "Découvrir l’application",
    comingSoon: "Bientôt sur Google Play", install: "Télécharger sur Google Play", screenshots: "L’application en images", resources: "Assistance et mentions légales",
    resourceIntro: "Consultez les conditions, découvrez comment vos données sont traitées ou demandez la suppression de votre compte.",
    terms: "Conditions d’utilisation", privacy: "Politique de confidentialité", deletion: "Supprimer le compte et les données",
    support: "Contacter l’assistance", source: "Code sur GitHub", legalIndex: "Confidentialité des applications Android",
    apps: {
      dotzizo: { category: "Jeu de conduite arcade", headline: "Un doigt. Toute la circulation du Caire.", intro: "Évitez minibus, tuk-tuks et calèches, frôlez les voitures pour remplir la nitro et livrez la commande avant que le chef du gang ne vous rattrape. Jouable hors ligne ; menus et dialogues en arabe égyptien.", features: [
        ["Conduire d’un doigt", "Dix niveaux et deux combats de boss, du centre-ville à la Corniche."],
        ["Plus près, plus vite", "Les frôlements remplissent la nitro et rapportent des pièces. Klaxonnez, la rue vous répond."],
        ["À votre image", "Améliorez six voitures, puis ajoutez néons, jantes, flammes, vos propres mots et même un canapé sur le toit."],
      ] },
      dotghostboard: {
        category: "Presse-papiers et coffre",
        headline: "Votre presse-papiers et votre coffre hors ligne.",
        intro: "Gardez vos textes copiés et vos codes de secours sur votre téléphone. Scannez un rappel depuis votre ordinateur pour suivre l’expiration d’un jeton.",
        features: [
          ["Historique et coffre", "Passez de l’historique du presse-papiers au coffre chiffré et aux rappels de jetons."],
          ["Détails masqués", "Les secrets restent masqués par défaut : touchez pour afficher, copier, modifier ou supprimer."],
          ["Verrouillage hors ligne", "Protégez votre coffre local par mot de passe principal, biométrie ou clé de secours."],
        ],
      },
      dotreminder: { category: "Planification et rappels", headline: "Un peu moins à retenir.", intro: "Rassemblez tâches, rappels récurrents et projets au même endroit. Choisissez une heure, ajoutez les détails et consultez vos prochains rappels dans le calendrier.", features: [
        ["Voir ce qui arrive", "Repérez vos prochains rappels et classez-les par catégorie."],
        ["À votre rythme", "Choisissez la date et l’heure, ajoutez des notes et programmez des répétitions."],
        ["Planifier avec le calendrier", "Parcourez vos rappels par date et préparez votre journée."],
      ] },
      dotshredzilla: { category: "Suivi des entraînements", headline: "Chaque série compte.", intro: "Notez vos répétitions et vos charges, suivez votre séance et observez votre progression. Gardez votre historique et vos records à portée de main.", features: [
        ["Votre entraînement en un coup d’œil", "Retrouvez vos exercices, routines et progrès au même endroit."],
        ["Garder le rythme", "Notez vos séries et utilisez le minuteur de repos entre deux séries."],
        ["Suivre vos records", "Consultez vos meilleures performances et votre historique d’entraînement."],
      ] },
      dotglide: { category: "KVM chiffré Linux & Android", headline: "Votre téléphone et votre PC réunis.", intro: "Contrôlez votre PC Linux sans fil avec un pavé tactile 120 Hz et une souris gyroscopique, réveillez-le par Wake-on-LAN/WLAN, pilotez Android depuis la souris du PC et partagez vos fichiers vérifiés par SHA-256 en AES-256-GCM.", features: [
        ["Détection, réveil et appairage", "Radar LAN/WLAN et code QR avec X25519 + AES-256-GCM, Wake-on-LAN et bascule du curseur PC vers Android."],
        ["Pavé tactile 120 Hz et raccourcis", "Glisser, défilement à deux doigts, verrouillage de glisser, Air Mouse et raccourcis système Linux & Android."],
        ["Partage de fichiers chiffré", "Tunnel TCP X25519 + AES-256-GCM bidirectionnel avec compression zlib, reprise .part et vérification SHA-256."],
      ] },
    },
  },
  ru: {
    catalog: "Все продукты", catalogIntro: "Откройте приложения dotsuite для Android и инструменты для VS Code, Linux и веба.", android: "Приложения для Android", tools: "Инструменты разработчика", details: "Обзор приложения",
    comingSoon: "Скоро в Google Play", install: "Скачать в Google Play", screenshots: "Внутри приложения", resources: "Поддержка и документы",
    resourceIntro: "Ознакомьтесь с условиями, узнайте, как обрабатываются данные, или запросите удаление аккаунта.",
    terms: "Условия использования", privacy: "Политика конфиденциальности", deletion: "Удалить аккаунт и данные",
    support: "Написать в поддержку", source: "Код на GitHub", legalIndex: "Конфиденциальность приложений Android",
    apps: {
      dotzizo: { category: "Аркадные гонки", headline: "Один палец. Весь трафик Каира.", intro: "Уворачивайтесь от микроавтобусов, тук-туков и повозок, проезжайте впритирку, чтобы заполнить нитро, и доставьте заказ, пока вас не догнал главарь банды. Работает офлайн; меню и диалоги на египетском арабском.", features: [
        ["Управление одним пальцем", "Десять уровней и два босса в центре города и на набережной."],
        ["Ближе — значит быстрее", "Опасные обгоны заполняют нитро и приносят монеты. Посигнальте, и улица ответит."],
        ["Машина на ваш вкус", "Улучшайте шесть машин, добавляйте неон, диски, пламя, свои надписи и даже диван на крышу."],
      ] },
      dotghostboard: {
        category: "Буфер обмена и хранилище",
        headline: "Буфер обмена и хранилище без интернета.",
        intro: "Храните скопированный текст и резервные коды на телефоне. Сканируйте напоминание с ноутбука, чтобы следить за сроком действия токена.",
        features: [
          ["История и хранилище", "Переключайтесь между историей буфера обмена, зашифрованным хранилищем и напоминаниями о токенах."],
          ["Защищённый просмотр", "Значения скрыты по умолчанию — нажмите, чтобы показать, скопировать, изменить или удалить."],
          ["Офлайн-блокировка", "Защищайте локальное хранилище мастер-паролем, биометрией или ключом восстановления."],
        ],
      },
      dotreminder: { category: "Планирование и напоминания", headline: "Меньше держать в голове.", intro: "Храните задачи, повторяющиеся напоминания и планы в одном месте. Выберите время, добавьте детали и просматривайте ближайшие события в календаре.", features: [
        ["Что дальше", "Просматривайте ближайшие напоминания и распределяйте их по категориям."],
        ["По вашему расписанию", "Выберите дату и время, добавьте заметки и настройте повторение."],
        ["Планы в календаре", "Просматривайте напоминания по датам и готовьтесь к предстоящему дню."],
      ] },
      dotshredzilla: { category: "Дневник тренировок", headline: "Каждый подход важен.", intro: "Записывайте повторения и веса, следуйте плану тренировки и наблюдайте за прогрессом. История тренировок и личные рекорды всегда под рукой.", features: [
        ["Тренировки на виду", "Упражнения, планы и прогресс в одном месте."],
        ["В ритме тренировки", "Записывайте подходы и используйте таймер отдыха между ними."],
        ["Следите за рекордами", "Просматривайте личные рекорды и историю тренировок."],
      ] },
      dotglide: { category: "Зашифрованный KVM Linux и Android", headline: "Телефон и ПК как единое рабочее место.", intro: "Управляйте Linux без проводов с помощью 120-Гц тачпада и гироскопической аэромыши, включайте ПК по Wake-on-LAN/WLAN, управляйте Android курсором ПК и передавайте файлы по LAN с проверкой SHA-256 и шифрованием AES-256-GCM.", features: [
        ["Поиск, Wake-on-LAN и связка", "Радар LAN/WLAN и QR-подключение с X25519 + AES-256-GCM, пробуждение ПК по WoL и переход курсора с ПК на Android."],
        ["120-Гц тачпад и быстрые команды", "Жесты, прокрутка двумя пальцами, Drag-Lock, аэромышь и системные ярлыки для Linux и Android в одно касание."],
        ["Зашифрованный обмен файлами", "Двусторонний TCP-туннель X25519 + AES-256-GCM со сжатием zlib, дозагрузкой и проверкой целостности SHA-256."],
      ] },
    },
  },
} satisfies Record<PrivacyLanguage, Copy>;
