import type { PrivacyLanguage } from "@/components/privacy/privacy-language";

export type ShredzillaFeatureCard = {
  image: string;
  badge: "free" | "pro";
  title: string;
  description: string;
};

export type ShredzillaLandingCopy = {
  eyebrow: string;
  headline: string;
  subheadline: string;
  installCta: string;
  demoCta: string;
  highlights: readonly string[];
  themeBarLabel: string;
  themeNames: Record<"volt" | "default" | "inferno" | "ocean" | "gold", string>;
  demoEyebrow: string;
  demoTitle: string;
  demoSubtitle: string;
  demoPause: string;
  demoPlay: string;
  demoPoints: readonly { title: string; text: string }[];
  galleryEyebrow: string;
  galleryTitle: string;
  gallerySubtitle: string;
  freeTag: string;
  proTag: string;
  features: readonly ShredzillaFeatureCard[];
  pricingEyebrow: string;
  pricingTitle: string;
  pricingSubtitle: string;
  freePlanTitle: string;
  freePlanSub: string;
  freePlanPrice: string;
  freePlanItems: readonly string[];
  proPlanTitle: string;
  proPlanSub: string;
  proPlanPrice: string;
  proPlanItems: readonly string[];
  proPlanNote: string;
  trustItems: readonly { title: string; text: string }[];
};

export const dotShredzillaLandingCopy: Record<PrivacyLanguage, ShredzillaLandingCopy> = {
  en: {
    eyebrow: "DotSuite · Android Workout Tracker",
    headline: "Train heavier. Track smarter. Zero subscriptions.",
    subheadline:
      "Log every rep, plate, tempo and rest-pause round in seconds — even from your lock screen. Unlock a 7-day muscle heatmap, smart warm-up ramps, strength standards and monthly recaps without ever paying a monthly fee.",
    installCta: "Get it on Google Play",
    demoCta: "Watch live demo",
    highlights: ["Core free forever", "No subscriptions", "Works offline", "5 languages", "Open source"],
    themeBarLabel: "Try live glass themes",
    themeNames: { volt: "Volt", default: "Amethyst", inferno: "Inferno", ocean: "Ocean", gold: "Gold" },
    demoEyebrow: "Real app · Real training data",
    demoTitle: "Built for the gym floor, not spreadsheets.",
    demoSubtitle:
      "Every tap is tuned for one-handed use between heavy sets — fast steppers, instant charts and zero clutter.",
    demoPause: "Pause demo",
    demoPlay: "Play demo",
    demoPoints: [
      {
        title: "7-day muscle heatmap",
        text: "Front and back body map showing which muscles are fresh, trained, or under heavy load.",
      },
      {
        title: "Honest rest-pause & safety",
        text: "Main set reps count toward PRs and 1RM; rest-pause bonus reps stay separate with automatic overload warnings.",
      },
      {
        title: "Smart warm-up & custom rest",
        text: "Auto-calculated ramp-up sets for your working weight plus per-exercise rest timers.",
      },
      {
        title: "Lock-screen live logging",
        text: "Adjust reps, log your set and watch rest countdowns right from your notification shade.",
      },
    ],
    galleryEyebrow: "Inside DotShredzilla",
    galleryTitle: "Every detail engineered for lifters",
    gallerySubtitle:
      "Real screenshots captured on Android — from progression graphs and warm-up calculators to shareable Monthly Wrapped cards.",
    freeTag: "Free",
    proTag: "Pro",
    features: [
      {
        image: "home",
        badge: "free",
        title: "Progress at a glance",
        description:
          "Live session-volume curves, your exercise library, ready-made programs, streaks, badges and quick workout lists in one calm glass dashboard.",
      },
      {
        image: "heatmap",
        badge: "pro",
        title: "Muscle heatmap & recovery",
        description:
          "Front and back anatomical map shaded by rolling 7-day working sets — tap any muscle chip to inspect load and recovery status.",
      },
      {
        image: "warmup",
        badge: "pro",
        title: "Smart warm-up generator",
        description:
          "Automatically builds progressive ramp-up sets (W1–W4) for your working weight and logs each warm-up with one tap without touching your working stats.",
      },
      {
        image: "restpause",
        badge: "free",
        title: "Honest rest-pause & tempo",
        description:
          "Built-in 10–30s mini-pause timer, eccentric & hold tempo tracking, separate bonus-rep accounting, and ego-lifting safety warnings under 6 reps.",
      },
      {
        image: "standards",
        badge: "pro",
        title: "Strength standards & custom rest",
        description:
          "See your tier from Beginner to Elite relative to body weight, track your next milestone, and set a custom rest duration per exercise.",
      },
      {
        image: "weeks",
        badge: "pro",
        title: "Strength trends & 8-week view",
        description:
          "Follow estimated 1RM progression per lift and switch weekly bar charts between sets, training time, and total volume.",
      },
      {
        image: "wrapped",
        badge: "pro",
        title: "Monthly Wrapped & CSV export",
        description:
          "Generate a shareable monthly training recap card with top muscle and PR count, or export your entire history as an RFC-4180 CSV spreadsheet.",
      },
      {
        image: "records",
        badge: "free",
        title: "All-time personal records",
        description:
          "Automatic PR detection across weighted, per-side, plate-stack and bodyweight lifts with instant trophy celebrations.",
      },
    ],
    pricingEyebrow: "Honest pricing",
    pricingTitle: "Free forever where it matters. Pro without subscriptions.",
    pricingSubtitle:
      "No paywalls blocking basic logging, no forced pop-up ads, and no recurring monthly bills.",
    freePlanTitle: "Core — Free forever",
    freePlanSub: "Everything you need to train consistently every week.",
    freePlanPrice: "$0",
    freePlanItems: [
      "Unlimited sets, custom exercises & workout lists",
      "Guided workout mode, supersets & lock-screen timer",
      "Ready-made split programs (PPL, Upper/Lower, Full Body)",
      "Plate calculator, tempo, drop sets & honest rest-pause",
      "Personal records, body log, streaks & offline sync",
      "Deload weeks, daily supplement reminders & 5 languages",
    ],
    proPlanTitle: "DotShredzilla Pro",
    proPlanSub: "Pay once for life — or unlock hours free with optional rewarded ads.",
    proPlanPrice: "One-time",
    proPlanItems: [
      "7-day Muscle Heatmap & recovery body map",
      "Smart Warm-Up Generator & Next-Set Coach",
      "Strength Standards (Beginner → Elite) & custom rest per lift",
      "Monthly Wrapped share cards & full CSV data export",
      "8-week analytics, body insights & custom accent themes",
      "Smart Deload coach & supplement pack stock tracking",
    ],
    proPlanNote: "Restore your one-time Google Play purchase anytime on any Android device.",
    trustItems: [
      { title: "Offline-first sync", text: "Train in basement gyms with zero signal — everything syncs automatically later." },
      { title: "Zero forced ads", text: "No banners or interstitials ever. Only optional rewarded ads on the Pro page." },
      { title: "Full data ownership", text: "Export your sets as CSV anytime or delete your account & cloud data instantly in-app." },
      { title: "Open-source core", text: "Published under Apache License 2.0 on GitHub so you can inspect how it works." },
    ],
  },
  ar: {
    eyebrow: "DotSuite · تطبيق متابعة التمارين لأندرويد",
    headline: "تمرّن بذكاء. سجّل كل عدّة. بدون اشتراكات شهرية.",
    subheadline:
      "سجّل أوزانك وعدّاتك والتمبو وجولات الـ Rest-Pause في ثواني — حتى من شاشة القفل. ومع Pro افتح خريطة العضلات لآخر 7 أيام، مولّد التسخين الذكي، معايير القوة، وملخص الشهر بدون أي اشتراك شهري.",
    installCta: "حمّله من Google Play",
    demoCta: "شاهد الديمو الحي",
    highlights: ["الأساسيات مجانية للأبد", "بدون اشتراكات", "يعمل أوفلاين", "5 لغات", "مفتوح المصدر"],
    themeBarLabel: "جرّب ألوان الثيم الزجاجي لايف",
    themeNames: { volt: "فولت", default: "بنفسجي", inferno: "الجحيم", ocean: "المحيط", gold: "الذهب" },
    demoEyebrow: "لقطات حقيقية · بيانات تمرين حقيقية",
    demoTitle: "مصمم لقلب الجيم، مش لجداول معقدة.",
    demoSubtitle:
      "كل ضغطة مصممة للاستخدام بيد واحدة بين المجموعات التقيلة — تعديل سريع، رسوم فورية، وواجهة هادية بدون زحمة.",
    demoPause: "إيقاف العرض",
    demoPlay: "تشغيل العرض",
    demoPoints: [
      {
        title: "خريطة العضلات لآخر 7 أيام",
        text: "رسمة جسم أمامية وخلفية توضحلك إيه العضلات المستريحة والمتمرنة واللي عليها حمل عالي.",
      },
      {
        title: "Rest-Pause صحيح وحماية من الإصابات",
        text: "عدّات مجموعتك الأساسية بس بتتحسب في الأرقام والـ 1RM، والعدّات الإضافية منفصلة مع تنبيه لو الوزن أتقل من اللازم.",
      },
      {
        title: "تسخين ذكي ومؤقت راحة لكل تمرين",
        text: "حساب تلقائي لمجموعات التسخين التصاعدية لوزنك الأساسي + مؤقت راحة مخصص لكل تمرين.",
      },
      {
        title: "تسجيل مباشر من شاشة القفل",
        text: "عدّل العدّات وسجّل مجموعتك وتابع مؤقت الراحة من الإشعار مباشرة من غير ما تفتح الموبايل.",
      },
    ],
    galleryEyebrow: "جولة داخل DotShredzilla",
    galleryTitle: "كل تفصيلة معمول حسابها للاعيبة الجيم",
    gallerySubtitle:
      "سكرينشوتس حقيقية من أندرويد — من رسوم التطور ومولّد التسخين لحد خريطة العضلات وبطاقة ملخص الشهر.",
    freeTag: "مجاني",
    proTag: "Pro",
    features: [
      {
        image: "home",
        badge: "free",
        title: "تطوّرك في نظرة واحدة",
        description:
          "منحنيات حجم الجلسة، مكتبة التمارين، البرامج الجاهزة، السلاسل، الشارات، وقوائم تمرينك في شاشة زجاجية مريحة للعين.",
      },
      {
        image: "heatmap",
        badge: "pro",
        title: "خريطة العضلات والاستشفاء",
        description:
          "خريطة أمامية وخلفية متلونة حسب مجموعات آخر 7 أيام — اضغط على أي عضلة لتشوف حملها وحالة استشفائها.",
      },
      {
        image: "warmup",
        badge: "pro",
        title: "مولّد التسخين الذكي",
        description:
          "يحسبلك مجموعات التسخين التصاعدية (W1–W4) حسب وزنك الأساسي وتسجلها بضغطة واحدة بدون ما تأثر على إحصائياتك.",
      },
      {
        image: "restpause",
        badge: "free",
        title: "Rest-Pause دقيق وتمبو كامل",
        description:
          "تايمر مدمج 10–30 ثانية لكل جولة، حساب التمبو (النزول والثبات)، فصل العدّات الإضافية عن الأساسية، وتحذير ذكي ضد الـ Ego Lifting.",
      },
      {
        image: "standards",
        badge: "pro",
        title: "معايير القوة وراحة مخصصة",
        description:
          "اعرف مستواك من Beginner لـ Elite مقارنة بوزن جسمك، وتابع هدفك الجاي، وحدد وقت راحة خاص لكل تمرين.",
      },
      {
        image: "weeks",
        badge: "pro",
        title: "اتجاه القوة وإحصاء 8 أسابيع",
        description:
          "تابع تطور الـ 1RM التقديري لكل تمرين وبدّل رسم آخر 8 أسابيع بين المجموعات والوقت والحجم الكلي.",
      },
      {
        image: "wrapped",
        badge: "pro",
        title: "ملخص الشهر وتصدير CSV",
        description:
          "بطاقة ملخص شهري جاهزة للمشاركة فيها أكثر عضلة وأرقامك القياسية، مع تصدير كامل لتمارينك في ملف CSV.",
      },
      {
        image: "records",
        badge: "free",
        title: "حائط الأرقام القياسية",
        description:
          "اكتشاف تلقائي لأرقامك القياسية في الأوزان الحرة والجانب الواحد والبلاطات ووزن الجسم مع احتفال فوري.",
      },
    ],
    pricingEyebrow: "تسعير واضح ومحترم",
    pricingTitle: "الأساسيات مجانية للأبد. والـ Pro بدون اشتراك شهري.",
    pricingSubtitle: "مفيش حواجز على التسجيل الأساسي، مفيش إعلانات مزعجة، ومفيش خصم شهري.",
    freePlanTitle: "الأساسي — مجاني للأبد",
    freePlanSub: "كل اللي تحتاجه عشان تتمرن وتلتزم كل أسبوع.",
    freePlanPrice: "0$",
    freePlanItems: [
      "تسجيل غير محدود للمجموعات والتمارين والقوائم",
      "وضع التمرين الموجّه، السوبرسيت، وتايمر شاشة القفل",
      "برامج جاهزة (PPL، علوي/سفلي، جسم كامل)",
      "حاسبة الطارات، التمبو، Drop Sets و Rest-Pause الدقيق",
      "الأرقام القياسية، قياسات الجسم، السلاسل والمزامنة أوفلاين",
      "أسبوع الـ Deload، تذكيرات مكمّلاتي اليومية، ودعم 5 لغات",
    ],
    proPlanTitle: "DotShredzilla Pro",
    proPlanSub: "دفعة واحدة مدى الحياة — أو اكسب ساعات مجاناً بإعلانات اختيارية.",
    proPlanPrice: "مرة واحدة",
    proPlanItems: [
      "خريطة العضلات والاستشفاء لآخر 7 أيام",
      "مولّد التسخين الذكي ومدرب المجموعة التالية",
      "معايير القوة (Beginner → Elite) وراحة مخصصة لكل تمرين",
      "بطاقة Monthly Wrapped للمشاركة وتصدير CSV كامل",
      "إحصائيات 8 أسابيع، تحليلات الجسم، وألوان ثيم مميزة",
      "مدرب Smart Deload ومتابعة مخزون عبوات المكمّلات",
    ],
    proPlanNote: "تقدر تستعيد مشترياتك من Google Play في أي وقت على أي موبايل أندرويد.",
    trustItems: [
      { title: "يعمل أوفلاين", text: "اتمرن في أي جيم بدون شبكة — وكل حاجة بتتزامن تلقائياً أول ما يرجع النت." },
      { title: "بدون إعلانات إجبارية", text: "مفيش بانرات ولا إعلانات مفاجئة أبداً — بس إعلانات اختيارية في صفحة Pro." },
      { title: "بياناتك ملكك", text: "صدّر تمارينك كملف CSV في أي وقت أو احذف حسابك وبياناتك فوراً من التطبيق." },
      { title: "مفتوح المصدر", text: "الكود منشور برخصة Apache 2.0 على GitHub للشفافية الكاملة." },
    ],
  },
  de: {
    eyebrow: "DotSuite · Android-Trainingstracker",
    headline: "Schwerer trainieren. Smarter tracken. Ohne Abo.",
    subheadline:
      "Erfasse Wiederholungen, Gewichte, Tempo und Rest-Pause-Runden in Sekunden — sogar vom Sperrbildschirm. Mit Pro erhältst du 7-Tage-Muskel-Heatmap, smarte Aufwärmpläne, Kraftstandards und Monatsrückblicke als Einmalkauf.",
    installCta: "Bei Google Play holen",
    demoCta: "Live-Demo ansehen",
    highlights: ["Basis dauerhaft kostenlos", "Kein Abo", "Offline nutzbar", "5 Sprachen", "Open Source"],
    themeBarLabel: "Live-Glas-Themes testen",
    themeNames: { volt: "Volt", default: "Amethyst", inferno: "Inferno", ocean: "Ozean", gold: "Gold" },
    demoEyebrow: "Echte App · Echte Trainingsdaten",
    demoTitle: "Gemacht fürs Studio, nicht für Tabellen.",
    demoSubtitle:
      "Jedes Bedienelement ist auf einhändige Nutzung zwischen schweren Sätzen ausgelegt — schnell, klar und ohne Ballast.",
    demoPause: "Demo pausieren",
    demoPlay: "Demo abspielen",
    demoPoints: [
      {
        title: "7-Tage-Muskel-Heatmap",
        text: "Vorder- und Rückansicht zeigen sofort, welche Muskelgruppen frisch, trainiert oder stark belastet sind.",
      },
      {
        title: "Ehrliches Rest-Pause & Schutz",
        text: "Nur Hauptsatz-Wiederholungen zählen für Rekorde und 1RM; Bonus-Wdh. bleiben separat mit Überlastungshinweis.",
      },
      {
        title: "Smarte Aufwärmsätze & eigene Pausen",
        text: "Automatische Aufwärm-Rampe für dein Arbeitsgewicht plus individuelle Pausenzeiten pro Übung.",
      },
      {
        title: "Loggen vom Sperrbildschirm",
        text: "Wiederholungen anpassen, Satz speichern und Pausen-Countdown direkt in der Benachrichtigung sehen.",
      },
    ],
    galleryEyebrow: "Ein Blick in DotShredzilla",
    galleryTitle: "Jedes Detail für Kraftsportler durchdacht",
    gallerySubtitle:
      "Echte Android-Screenshots — von Fortschrittskurven und Aufwärmrechner bis zur teilbaren Monatskarte.",
    freeTag: "Gratis",
    proTag: "Pro",
    features: [
      {
        image: "home",
        badge: "free",
        title: "Fortschritt auf einen Blick",
        description:
          "Volumenkurven, Übungsbibliothek, fertige Trainingspläne, Serien, Abzeichen und Listen in einer ruhigen Glas-Oberfläche.",
      },
      {
        image: "heatmap",
        badge: "pro",
        title: "Muskel-Heatmap & Erholung",
        description:
          "Anatomische Vorder- und Rückansicht nach 7-Tage-Satzvolumen — tippe auf jede Muskelgruppe für Details.",
      },
      {
        image: "warmup",
        badge: "pro",
        title: "Smarter Aufwärm-Generator",
        description:
          "Berechnet progressive Aufwärmsätze (W1–W4) für dein Zielgewicht und loggt sie mit einem Tipp getrennt von Arbeitssätzen.",
      },
      {
        image: "restpause",
        badge: "free",
        title: "Ehrliches Rest-Pause & Tempo",
        description:
          "Integrierter 10–30s-Pausentimer, Exzentrik- und Halte-Tempo, getrennte Bonus-Wdh. und Warnung unter 6 Wdh.",
      },
      {
        image: "standards",
        badge: "pro",
        title: "Kraftstandards & eigene Pausen",
        description:
          "Stufe von Anfänger bis Elite relativ zum Körpergewicht, nächstes Ziel und individueller Pausentimer je Übung.",
      },
      {
        image: "weeks",
        badge: "pro",
        title: "Krafttrend & 8-Wochen-Ansicht",
        description:
          "Verfolge den geschätzten 1RM-Verlauf pro Übung und wechsle zwischen Sätzen, Trainingszeit und Volumen.",
      },
      {
        image: "wrapped",
        badge: "pro",
        title: "Monatsrückblick & CSV-Export",
        description:
          "Teile deine monatliche Zusammenfassung als Karte oder exportiere alle Sätze als CSV-Tabelle.",
      },
      {
        image: "records",
        badge: "free",
        title: "Persönliche Bestleistungen",
        description:
          "Automatische PR-Erkennung für Freihantel-, einseitige, Steckgewichts- und Körpergewichtsübungen.",
      },
    ],
    pricingEyebrow: "Faire Preise",
    pricingTitle: "Dauerhaft kostenlos für die Basis. Pro ohne Abo.",
    pricingSubtitle: "Keine Paywall fürs Tracken, keine Zwangs-Werbung, keine monatliche Abrechnung.",
    freePlanTitle: "Basis — Dauerhaft gratis",
    freePlanSub: "Alles, was du für konstantes Training brauchst.",
    freePlanPrice: "0 €",
    freePlanItems: [
      "Unbegrenzte Sätze, eigene Übungen & Trainingslisten",
      "Geführter Workout-Modus, Supersätze & Sperrbildschirm-Timer",
      "Fertige Split-Programme (PPL, OK/UK, Ganzkörper)",
      "Scheibenrechner, Tempo, Dropsätze & ehrliches Rest-Pause",
      "Bestleistungen, Körpermaße, Serien & Offline-Sync",
      "Deload-Wochen, tägliche Supplement-Erinnerungen & 5 Sprachen",
    ],
    proPlanTitle: "DotShredzilla Pro",
    proPlanSub: "Einmal kaufen für immer — oder Stunden kostenlos über freiwillige Werbung sammeln.",
    proPlanPrice: "Einmalig",
    proPlanItems: [
      "7-Tage-Muskel-Heatmap & Erholungskarte",
      "Smarter Aufwärm-Generator & Nächster-Satz-Coach",
      "Kraftstandards (Anfänger → Elite) & Pausentimer je Übung",
      "Monatliche Rückblickkarten & vollständiger CSV-Export",
      "8-Wochen-Statistiken, Körper-Trends & Akzent-Themes",
      "Smarter Deload-Coach & Vorratsverfolgung für Supplements",
    ],
    proPlanNote: "Einmalkauf über Google Play jederzeit auf neuen Android-Geräten wiederherstellbar.",
    trustItems: [
      { title: "Offline-first", text: "Im Kellerstudio ohne Netz trainieren — Synchronisierung erfolgt automatisch." },
      { title: "Keine Zwangswerbung", text: "Nie Banner oder Pop-ups. Nur optionale Videos mit Belohnung auf der Pro-Seite." },
      { title: "Volle Datenkontrolle", text: "CSV-Export jederzeit und sofortige Kontolöschung direkt in der App." },
      { title: "Open-Source-Kern", text: "Unter Apache License 2.0 auf GitHub veröffentlicht." },
    ],
  },
  fr: {
    eyebrow: "DotSuite · Suivi de musculation Android",
    headline: "Soulevez plus. Suivez mieux. Zéro abonnement.",
    subheadline:
      "Enregistrez chaque série, charge, tempo et tour de rest-pause en quelques secondes — même depuis l’écran verrouillé. Débloquez carte musculaire 7 jours, échauffements intelligents, niveaux de force et bilans mensuels en achat unique.",
    installCta: "Télécharger sur Google Play",
    demoCta: "Voir la démo",
    highlights: ["Fonctions clés gratuites", "Sans abonnement", "Fonctionne hors ligne", "5 langues", "Open source"],
    themeBarLabel: "Essayez les thèmes en direct",
    themeNames: { volt: "Volt", default: "Améthyste", inferno: "Inferno", ocean: "Océan", gold: "Or" },
    demoEyebrow: "Vraie appli · Vraies séances",
    demoTitle: "Pensé pour la salle, pas pour des tableurs.",
    demoSubtitle:
      "Chaque geste est conçu pour une utilisation à une main entre deux séries lourdes — rapide, clair et fluide.",
    demoPause: "Mettre en pause",
    demoPlay: "Lire la démo",
    demoPoints: [
      {
        title: "Carte musculaire 7 jours",
        text: "Silhouettes avant et arrière indiquant les muscles frais, travaillés ou fortement sollicités.",
      },
      {
        title: "Rest-Pause honnête & sécurité",
        text: "Seules les reps principales comptent pour vos records et 1RM ; les reps bonus restent séparées avec alerte de surcharge.",
      },
      {
        title: "Échauffement & repos par exercice",
        text: "Montée en charge calculée automatiquement et temps de repos personnalisé pour chaque mouvement.",
      },
      {
        title: "Enregistrement écran verrouillé",
        text: "Ajustez les reps, validez la série et suivez le repos directement depuis la notification.",
      },
    ],
    galleryEyebrow: "Dans DotShredzilla",
    galleryTitle: "Chaque détail pensé pour progresser",
    gallerySubtitle:
      "Captures Android authentiques — des courbes de progression et plans d’échauffement jusqu’au bilan mensuel partageable.",
    freeTag: "Gratuit",
    proTag: "Pro",
    features: [
      {
        image: "home",
        badge: "free",
        title: "Votre progression en un coup d’œil",
        description:
          "Courbes de volume, bibliothèque d’exercices, programmes prêts à l’emploi, séries, badges et routines dans une interface verre épurée.",
      },
      {
        image: "heatmap",
        badge: "pro",
        title: "Carte musculaire & récupération",
        description:
          "Vue avant et arrière colorée selon vos séries des 7 derniers jours — touchez un muscle pour voir sa charge.",
      },
      {
        image: "warmup",
        badge: "pro",
        title: "Générateur d’échauffement",
        description:
          "Calcule automatiquement vos séries de montée (W1–W4) et les valide en un geste sans fausser vos stats.",
      },
      {
        image: "restpause",
        badge: "free",
        title: "Rest-Pause honnête & tempo",
        description:
          "Minuteur intégré 10–30 s, suivi du tempo excentrique et pause, comptage séparé des reps bonus et alerte sous 6 reps.",
      },
      {
        image: "standards",
        badge: "pro",
        title: "Niveaux de force & repos dédié",
        description:
          "Évaluez votre niveau de Débutant à Élite par rapport à votre poids de corps et réglez un repos propre à chaque exercice.",
      },
      {
        image: "weeks",
        badge: "pro",
        title: "Tendances 1RM & vue 8 semaines",
        description:
          "Suivez votre 1RM estimé par exercice et basculez les graphiques hebdomadaires entre séries, durée et volume.",
      },
      {
        image: "wrapped",
        badge: "pro",
        title: "Bilan mensuel & export CSV",
        description:
          "Partagez votre carte récapitulative du mois ou exportez tout votre historique en fichier CSV standard.",
      },
      {
        image: "records",
        badge: "free",
        title: "Mur des records personnels",
        description:
          "Détection automatique des records sur charges libres, unilatérales, machines à plaques et poids du corps.",
      },
    ],
    pricingEyebrow: "Tarification transparente",
    pricingTitle: "Gratuit à vie pour l’essentiel. Pro sans abonnement.",
    pricingSubtitle: "Aucun blocage sur l’enregistrement, aucune pub forcée, aucune facture mensuelle.",
    freePlanTitle: "Essentiel — Gratuit à vie",
    freePlanSub: "Tout ce qu’il faut pour s’entraîner régulièrement.",
    freePlanPrice: "0 €",
    freePlanItems: [
      "Séries, exercices personnalisés et listes illimités",
      "Séances guidées, supersets et minuteur sur écran verrouillé",
      "Programmes prêts à l’emploi (PPL, Haut/Bas, Full Body)",
      "Calculateur de disques, tempo, drop sets et rest-pause",
      "Records personnels, mensurations, séries et synchro hors ligne",
      "Semaines de décharge, rappels de compléments et 5 langues",
    ],
    proPlanTitle: "DotShredzilla Pro",
    proPlanSub: "Achat unique à vie — ou heures gratuites via publicités récompensées facultatives.",
    proPlanPrice: "Unique",
    proPlanItems: [
      "Carte thermique musculaire 7 jours & récupération",
      "Générateur d’échauffement & coach de série suivante",
      "Niveaux de force (Débutant → Élite) & repos par exercice",
      "Cartes Monthly Wrapped partageables & export CSV",
      "Statistiques 8 semaines, tendances corps & thèmes couleur",
      "Coach Smart Deload & suivi de stock des compléments",
    ],
    proPlanNote: "Restaurez votre achat unique Google Play à tout moment sur vos appareils Android.",
    trustItems: [
      { title: "Hors ligne d’abord", text: "Entraînez-vous sans réseau — tout se synchronise dès le retour de la connexion." },
      { title: "Zéro pub imposée", text: "Jamais de bannières ni d’interstitiels. Uniquement des pubs optionnelles sur Pro." },
      { title: "Vos données vous appartiennent", text: "Export CSV à tout moment et suppression immédiate du compte dans l’app." },
      { title: "Code open source", text: "Publié sous licence Apache 2.0 sur GitHub." },
    ],
  },
  ru: {
    eyebrow: "DotSuite · Трекер тренировок для Android",
    headline: "Тренируйся умнее. Без подписок.",
    subheadline:
      "Записывай подходы, веса, темп и раунды rest-pause за секунды — даже с экрана блокировки. Открой тепловую карту мышц за 7 дней, умную разминку, стандарты силы и итоги месяца разовой покупкой.",
    installCta: "Скачать в Google Play",
    demoCta: "Смотреть демо",
    highlights: ["База бесплатна навсегда", "Без подписок", "Работает офлайн", "5 языков", "Open source"],
    themeBarLabel: "Попробуй стеклянные темы вживую",
    themeNames: { volt: "Вольт", default: "Аметист", inferno: "Инферно", ocean: "Океан", gold: "Золото" },
    demoEyebrow: "Реальное приложение · Реальные данные",
    demoTitle: "Сделано для зала, а не для таблиц.",
    demoSubtitle:
      "Каждое действие удобно одной рукой между тяжёлыми подходами — быстрые кнопки, мгновенные графики и ничего лишнего.",
    demoPause: "Пауза",
    demoPlay: "Воспроизвести",
    demoPoints: [
      {
        title: "Тепловая карта мышц за 7 дней",
        text: "Силуэт спереди и сзади показывает, какие мышцы свежие, проработаны или под высокой нагрузкой.",
      },
      {
        title: "Честный Rest-Pause и безопасность",
        text: "В рекорды и 1RM идут только основные повторы; бонусные повторы отдельно плюс предупреждение о перегрузе.",
      },
      {
        title: "Умная разминка и свой отдых",
        text: "Автоматическая лесенка разминочных весов и отдельный таймер отдыха для каждого упражнения.",
      },
      {
        title: "Запись с экрана блокировки",
        text: "Меняй повторы, записывай подход и следи за таймером прямо из уведомления.",
      },
    ],
    galleryEyebrow: "Внутри DotShredzilla",
    galleryTitle: "Каждая деталь продумана для прогресса",
    gallerySubtitle:
      "Настоящие скриншоты Android — от графиков объёма и разминки до карточки итогов месяца.",
    freeTag: "Бесплатно",
    proTag: "Pro",
    features: [
      {
        image: "home",
        badge: "free",
        title: "Прогресс с первого взгляда",
        description:
          "Графики объёма за сессию, библиотека упражнений, готовые программы, серии, значки и списки тренировок.",
      },
      {
        image: "heatmap",
        badge: "pro",
        title: "Тепловая карта и восстановление",
        description:
          "Карта мышц спереди и сзади по рабочим подходам за 7 дней — нажми на любую мышцу для деталей.",
      },
      {
        image: "warmup",
        badge: "pro",
        title: "Умный генератор разминки",
        description:
          "Автоматически рассчитывает разминочные подходы (W1–W4) под рабочий вес и записывает их в одно касание.",
      },
      {
        image: "restpause",
        badge: "free",
        title: "Честный Rest-Pause и темп",
        description:
          "Таймер микропаузы 10–30 с, учёт темпа, раздельный подсчёт бонусных повторов и защита от эго-лифтинга.",
      },
      {
        image: "standards",
        badge: "pro",
        title: "Стандарты силы и свой отдых",
        description:
          "Уровень от Новичка до Элиты относительно веса тела, следующая цель и свой таймер отдыха на упражнение.",
      },
      {
        image: "weeks",
        badge: "pro",
        title: "Тренд 1RM и 8 недель",
        description:
          "Отслеживай расчётный 1RM по упражнениям и переключай график за 8 недель между подходами, временем и объёмом.",
      },
      {
        image: "wrapped",
        badge: "pro",
        title: "Итоги месяца и экспорт CSV",
        description:
          "Создавай карточку Monthly Wrapped для публикации или выгружай всю историю тренировок в CSV.",
      },
      {
        image: "records",
        badge: "free",
        title: "Стена личных рекордов",
        description:
          "Автоматический учёт рекордов со штангой, гантелями, блочными плитами и собственным весом.",
      },
    ],
    pricingEyebrow: "Честные условия",
    pricingTitle: "Основа бесплатна навсегда. Pro без подписок.",
    pricingSubtitle: "Никаких ограничений на запись подходов, навязчивой рекламы и ежемесячных списаний.",
    freePlanTitle: "База — бесплатно навсегда",
    freePlanSub: "Всё необходимое для регулярных тренировок.",
    freePlanPrice: "0 ₽",
    freePlanItems: [
      "Неограниченные подходы, упражнения и списки тренировок",
      "Режим тренировки, суперсеты и таймер на экране блокировки",
      "Готовые программы (PPL, Верх/Низ, Фулбади)",
      "Калькулятор блинов, темп, дроп-сеты и честный rest-pause",
      "Личные рекорды, замеры тела, серии и офлайн-синхронизация",
      "Недели разгрузки (Deload), напоминания о добавках и 5 языков",
    ],
    proPlanTitle: "DotShredzilla Pro",
    proPlanSub: "Разовая покупка навсегда — или бесплатные часы за добровольный просмотр рекламы.",
    proPlanPrice: "Разово",
    proPlanItems: [
      "Тепловая карта мышц за 7 дней и восстановление",
      "Умный генератор разминки и подсказка следующего подхода",
      "Стандарты силы (Новичок → Элита) и таймер на упражнение",
      "Карточки Monthly Wrapped и полный экспорт данных в CSV",
      "Статистика за 8 недель, аналитика замеров и акцентные темы",
      "Умный Deload-коуч и учёт остатков добавок",
    ],
    proPlanNote: "Восстановите разовую покупку Google Play в любое время на новом Android-устройстве.",
    trustItems: [
      { title: "Офлайн в приоритете", text: "Занимайтесь без связи — данные автоматически синхронизируются позже." },
      { title: "Без навязчивой рекламы", text: "Никаких баннеров. Только добровольные ролики на странице Pro." },
      { title: "Полный контроль данных", text: "Экспорт CSV в любой момент и мгновенное удаление аккаунта в приложении." },
      { title: "Открытый исходный код", text: "Опубликован под лицензией Apache 2.0 на GitHub." },
    ],
  },
};
