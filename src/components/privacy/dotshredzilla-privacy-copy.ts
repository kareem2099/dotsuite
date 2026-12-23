import type { DeletionRequestCopy } from "./deletion-request-copy";
import type { PrivacyLanguage } from "./privacy-language";
import type { PrivacyPolicyCopy } from "./privacy-policy-copy";

export const dotShredzillaPolicyCopy = {
  "en": {
    "title": "DotShredzilla: privacy & account deletion",
    "intro": "DotShredzilla is a DotSuite workout tracker for Android. This section explains what the app stores, why, and how to delete your account and all associated data.",
    "updated": "Last updated: December 23, 2026",
    "request": "Delete account and data",
    "policy": "Read the DotShredzilla policy",
    "sections": [
      [
        "Account and training data",
        "We use Firebase Authentication for sign-in with email and password or Google. It processes your user ID, email address, display name and authentication information. Firestore stores your profile (gender, age, height and weight from onboarding), your settings (units, default and per-exercise rest times, theme, reminders, weekly goal, deload periods, readiness check-ins and measurement schedule), your exercise library and workout lists, every set you log (exercise, reps, weight or plates, side, set type, drop and rest-pause rounds, tempo, notes and time), finished workouts, personal records, body measurements and your supplement planner (supplements, reminder schedules, optional pack stock and daily dose logs). If you send feedback through Help & feedback in the app, Firestore also stores your category, message, user ID, account email (if present) and basic diagnostics (app version, device model, Android version and language) so we can diagnose issues and respond. We use this data only to run and support the app: show your history, progress charts, suggestions, records and insights, and sync them across your devices."
      ],
      [
        "Health and fitness information",
        "Body weight, body measurements, workout history, readiness check-ins and supplement logs are health and fitness information. We use them only to provide the app's features to you. We do not sell them, use them for advertising or share them with advertisers. Insights, warm-up plans, deload plans, strength standards, muscle recovery maps, suggestions and supplement schedules or presets in the app are general fitness and personal organization tools, not medical, nutritional or dosing advice. From version 1.11.0, if your phone suggests you are in the European Economic Area, the UK or Switzerland, the app saves your height, weight, body measurements, readiness check-ins and supplement data only after you explicitly agree. If you say no, workouts, the rest timer and records still work. You can change your answer in Settings → Privacy → Body and health data; turning it off deletes that data after you confirm."
      ],
      [
        "When your data is shared",
        "We do not sell your data, and we do not share it with advertisers or ad networks unless you choose to watch a rewarded ad. Google AdMob starts only after you tap the watch-ad button on the Pro page. From that tap until the app closes, AdMob collects and shares device and app information, your IP address (which shows your approximate location), your advertising ID and other device identifiers, your interactions with the ad and the app, and diagnostic and crash information, for advertising, analytics and fraud prevention. It also receives your DotShredzilla user ID so the hour can be added to your account. We never give it your workouts, weights, measurements, notes, name or email. If you never watch an ad, AdMob does not start and receives nothing. The providers that run the app for us, such as Firebase for your account, sync, crash reports and usage statistics, process data on our behalf in either case, as described below. This applies to versions after 1.9.1. In version 1.9.1 and earlier, AdMob started when the app opened."
      ],
      [
        "Permissions and information on your device",
        "Notifications show the rest timer, workout reminders, supplement dose and stock reminders, and app announcements. Vibration and a short wake lock keep the rest-timer alert on time while the screen is off. Camera and photo access are optional and only used to pick a profile picture, which stays on your device and is not uploaded. Network status is used to show when you are offline; sets you log offline are kept on the device and synced when you are back online. When you share a workout summary, monthly recap card or CSV export, the file is generated on your device and goes only to the app you choose."
      ],
      [
        "Analytics, advertising and other providers",
        "The app includes Firebase Analytics and Firebase Crashlytics, and Google AdMob serves only the rewarded ads you choose to watch on the Pro page. When the app crashes, Crashlytics sends a crash report (the error and where it happened, app version, device model, Android version, language and an installation identifier); it never includes your weights, measurements, notes or name. You can turn off crash reports and usage statistics at any time in Settings → Privacy → Share crash reports. From version 1.11.0, if your phone's SIM, network, region or time zone suggests you are in the European Economic Area, the UK or Switzerland, both stay off until you say yes. The app checks this on your device. Elsewhere they are on until you turn them off. Firebase processes app interactions, device and app information, IP addresses and app-instance identifiers for usage statistics and to fix problems; in versions after 1.9.1 it does not collect your advertising ID. What AdMob processes when you watch an ad is described under “When your data is shared”. Firebase Remote Config and Google Play are used to check for app updates, and Firebase Cloud Messaging delivers notifications. When you submit in-app feedback, a Firebase Cloud Function forwards it to support@dotsuite.dev through Resend so we can read and reply to your message. Google/Firebase, Google sign-in, Resend and the hosting/email providers used for support process information needed for their services."
      ],
      [
        "DotShredzilla Pro, purchases and rewarded ads",
        "Pro for life and tips are bought through Google Play Billing. Google Play handles the payment; we never receive your card or payment details, only the purchase status needed to unlock Pro or thank you for a tip. Pro for life is linked to your Google Play account. Rewarded ads are optional and only play when you start one on the Pro page. When you finish one, Google AdMob sends our server (a Firebase Cloud Function) your DotShredzilla user ID and a transaction ID, signed by Google. The server then saves your Pro time on your account: when it ends, when your recent rewarded ads were watched (for the 24-hour limit) and recent transaction IDs (so each ad counts once). Your account also stores how many tips you sent, for the Supporter badge, and your chosen accent theme. We use this data only to provide Pro, and it is deleted with your account."
      ],
      [
        "Your rights and our legal grounds",
        "The data controller is Kareem Ehab, publishing as FreeRave (DotSuite); contact support@dotsuite.dev. If you are in the European Economic Area, the UK or Switzerland, we process your data on these grounds. Contract: your account, training log, sync and Pro, because the app cannot work without them. Explicit consent: your height, weight, body measurements, readiness check-ins and supplement data. Consent: crash reports and usage statistics, and the choices you make in Google's ad consent message, which appears after you tap to watch an ad and before any ad is requested. Legitimate interests: keeping the service secure, preventing abuse of rewarded ads and answering your feedback. You can withdraw consent at any time in Settings → Privacy, under Body and health data, Share crash reports and Ad choices; this does not affect what was processed before. You can ask us for a copy of your data, including in a portable format, and ask us to correct it, delete it or restrict its use. You can also object to processing based on legitimate interests. Write to support@dotsuite.dev and we will reply within one month. You can also complain to your local data protection authority. Google and Resend may process data in other countries, including the United States; their privacy pages explain the safeguards they use."
      ],
      [
        "Minimum age",
        "DotShredzilla is for people aged 13 and over, and is not directed at children under 13. If your country requires a parent or guardian to agree for someone your age, ask them before creating an account. For anyone whose profile age is under 16, the app requests ads with Google's restricted treatment for young users, and where consent is needed it does not ask for it: crash reports and usage statistics stay off, and height, weight, body measurements, readiness and supplement features are not available. If you believe a child under 13 has an account, write to support@dotsuite.dev and we will delete it."
      ],
      [
        "Retention and control",
        "We keep your account and training data while you use the account, until you delete individual entries or your account. In the app you can edit or delete sets, finished workouts, personal records, body measurements and supplements at any time. Deleting your account in the app (Settings, then Account, then Delete account) removes your account and all associated data right away. You can also request deletion by email at support@dotsuite.dev. Removing the app or signing out does not delete cloud data."
      ]
    ],
    "linksTitle": "Service-provider information"
  },
  "ar": {
    "title": "DotShredzilla: الخصوصية وحذف الحساب",
    "intro": "DotShredzilla تطبيق من DotSuite لتسجيل التمارين على أندرويد. يوضح هذا القسم البيانات التي يحفظها التطبيق وسبب حفظها وطريقة حذف حسابك وكل البيانات المرتبطة به.",
    "updated": "آخر تحديث: ٢٣ ديسمبر ٢٠٢٦",
    "request": "حذف الحساب والبيانات",
    "policy": "قراءة سياسة DotShredzilla",
    "sections": [
      [
        "بيانات الحساب والتمرين",
        "نستخدم Firebase Authentication لتسجيل الدخول بالبريد الإلكتروني وكلمة المرور أو بحساب Google، وهو يعالج معرّف المستخدم والبريد الإلكتروني والاسم المعروض ومعلومات المصادقة. ويحفظ Firestore ملفك الشخصي (الجنس والعمر والطول والوزن من خطوات البداية)، وإعداداتك (الوحدات ووقت الراحة الافتراضي والمخصص لكل تمرين والمظهر والتذكيرات والهدف الأسبوعي وفترات الـ deload وتقييم الجاهزية وموعد القياسات)، ومكتبة التمارين وقوائم التمرين، وكل مجموعة تسجلها (التمرين والعدات والوزن أو البلاطات والجانب ونوع المجموعة وجولات الـ Drop والـ Rest-Pause والتمبو والملاحظات والوقت)، والتمارين المكتملة والأرقام القياسية وقياسات الجسم وخطط مكمّلاتي (المكمّلات ومواعيد التذكير والرصيد الاختياري وسجل الجرعات اليومية). وإذا أرسلت ملاحظة عبر صفحة المساعدة والملاحظات داخل التطبيق، يحفظ Firestore أيضًا نوع الرسالة ونصها ومعرّف المستخدم وبريد الحساب (إن وُجد) وبيانات تشخيص أساسية (إصدار التطبيق وطراز الجهاز وإصدار أندرويد واللغة) لمساعدتنا في حل المشكلات والرد عليك. نستخدم هذه البيانات فقط لتشغيل التطبيق ودعمه: عرض السجل ورسوم التقدّم والاقتراحات والأرقام القياسية والتحليلات، ومزامنتها بين أجهزتك."
      ],
      [
        "معلومات الصحة واللياقة",
        "وزن الجسم وقياساته وسجل التمارين وتقييمات الجاهزية وسجلات المكملات معلومات صحة ولياقة. نستخدمها فقط لتقديم ميزات التطبيق لك، ولا نبيعها ولا نستخدمها في الإعلانات ولا نشاركها مع المعلنين. التحليلات وخطط التسخين وخطط الـ deload ومعايير القوة وخرائط استشفاء العضلات والاقتراحات وجداول وقوالب المكملات داخل التطبيق أدوات عامة للياقة والتنظيم الشخصي، وليست نصيحة طبية أو غذائية أو توصية بجرعات. وبدءًا من الإصدار 1.11.0، إذا دلّ هاتفك على أنك في المنطقة الاقتصادية الأوروبية أو المملكة المتحدة أو سويسرا، لا يحفظ التطبيق طولك ووزنك وقياسات جسمك وتقييمات جاهزيتك وبيانات مكمّلاتك إلا بعد موافقتك الصريحة. وإذا رفضت، تظل التمارين ومؤقت الراحة والأرقام القياسية تعمل. ويمكنك تغيير إجابتك من الإعدادات ← الخصوصية ← بيانات الجسم والصحة، وإيقافها يحذف هذه البيانات بعد تأكيدك."
      ],
      [
        "متى تُشارَك بياناتك",
        "لا نبيع بياناتك، ولا نشاركها مع المعلنين أو شبكات الإعلانات إلا إذا اخترت مشاهدة إعلان بمكافأة. لا يبدأ Google AdMob إلا بعد أن تضغط زر مشاهدة الإعلان في صفحة Pro. ومن تلك الضغطة حتى إغلاق التطبيق، يجمع AdMob ويشارك معلومات الجهاز والتطبيق، وعنوان IP الخاص بك (الذي يدل على موقعك التقريبي)، ومعرّف الإعلانات ومعرّفات الجهاز الأخرى، وتفاعلاتك مع الإعلان والتطبيق، ومعلومات التشخيص والأعطال، لأغراض الإعلان والتحليلات ومنع الاحتيال. ويتلقى أيضًا معرّف المستخدم الخاص بك في DotShredzilla حتى تُضاف الساعة إلى حسابك. ولا نعطيه أبدًا تمارينك أو أوزانك أو قياساتك أو ملاحظاتك أو اسمك أو بريدك الإلكتروني. وإذا لم تشاهد أي إعلان، فلن يبدأ AdMob ولن يتلقى أي شيء. أما مزوّدو الخدمات الذين يشغّلون التطبيق لصالحنا، مثل Firebase للحساب والمزامنة وتقارير الأعطال وإحصاءات الاستخدام، فيعالجون البيانات نيابةً عنا في الحالتين كما هو موضّح أدناه. ينطبق هذا على الإصدارات الأحدث من 1.9.1. وفي الإصدار 1.9.1 وما قبله، كان AdMob يبدأ عند فتح التطبيق."
      ],
      [
        "الأذونات والمعلومات على جهازك",
        "تُستخدم الإشعارات لعرض مؤقت الراحة وتذكيرات التمرين وتذكيرات جرعات ومخزون المكملات وإعلانات التطبيق. ويُستخدم الاهتزاز وإبقاء المعالج نشطًا لفترة قصيرة حتى يصل تنبيه انتهاء الراحة في موعده والشاشة مغلقة. الوصول إلى الكاميرا والصور اختياري ويُستخدم فقط لاختيار صورة الملف الشخصي، وتبقى الصورة على جهازك ولا تُرفع. وتُستخدم حالة الشبكة لإظهار أنك غير متصل؛ والمجموعات التي تسجلها دون إنترنت تبقى على الجهاز وتُزامن عند عودة الاتصال. وعند مشاركة ملخص تمرين أو بطاقة ملخص الشهر أو ملف تصدير CSV يُنشأ الملف على جهازك ويذهب فقط إلى التطبيق الذي تختاره."
      ],
      [
        "التحليلات والإعلانات ومزوّدو الخدمات الآخرون",
        "يتضمن التطبيق Firebase Analytics وFirebase Crashlytics، ولا يعرض Google AdMob إلا الإعلانات بمكافأة التي تختار مشاهدتها من صفحة Pro. وعند تعطّل التطبيق، يرسل Crashlytics تقرير عطل (الخطأ ومكان حدوثه وإصدار التطبيق وطراز الجهاز وإصدار Android واللغة ومعرّف التثبيت)، ولا يتضمن أبدًا أوزانك أو قياساتك أو ملاحظاتك أو اسمك. ويمكنك إيقاف تقارير الأعطال وإحصاءات الاستخدام في أي وقت من الإعدادات ← الخصوصية ← مشاركة تقارير الأعطال. وبدءًا من الإصدار 1.11.0، إذا دلّت شريحة هاتفك أو شبكته أو منطقته أو منطقته الزمنية على أنك في المنطقة الاقتصادية الأوروبية أو المملكة المتحدة أو سويسرا، يبقى كلاهما متوقفًا إلى أن توافق. ويتحقق التطبيق من ذلك على جهازك. وفي الأماكن الأخرى يعملان إلى أن توقفهما. ويعالج Firebase تفاعلات التطبيق ومعلومات الجهاز والتطبيق وعناوين IP ومعرّفات نسخة التطبيق لإحصاءات الاستخدام وإصلاح المشاكل، ولا يجمع معرّف الإعلانات في الإصدارات الأحدث من 1.9.1. أما ما يعالجه AdMob عند مشاهدة إعلان فموضّح في قسم «متى تُشارَك بياناتك». ويُستخدم Firebase Remote Config وGoogle Play للتحقق من تحديثات التطبيق، ويوصل Firebase Cloud Messaging الإشعارات. وعند إرسال ملاحظة من داخل التطبيق، تحوّلها Firebase Cloud Function عبر خدمة Resend إلى البريد support@dotsuite.dev حتى نتمكن من قراءتها والرد عليك. ويعالج Google/Firebase وتسجيل الدخول بحساب Google وResend ومزوّدو الاستضافة والبريد المستخدمون في الدعم المعلومات اللازمة لخدماتهم."
      ],
      [
        "DotShredzilla Pro والمشتريات والإعلانات بمكافأة",
        "يُشترى Pro مدى الحياة والتبرعات عبر Google Play Billing. يتولى Google Play عملية الدفع، ولا نستلم أبدًا بيانات بطاقتك أو الدفع، بل فقط حالة الشراء اللازمة لفتح Pro أو لشكرك على التبرع. ويرتبط Pro مدى الحياة بحساب Google Play. الإعلانات بمكافأة اختيارية ولا تعمل إلا إذا بدأتها من صفحة Pro. عند إكمال إعلان، يرسل Google AdMob إلى خادمنا (Firebase Cloud Function) معرّف المستخدم في DotShredzilla ومعرّف العملية بتوقيع من Google. ثم يحفظ الخادم وقت Pro في حسابك: موعد انتهائه، وأوقات الإعلانات بمكافأة الأخيرة (لحد الـ ٢٤ ساعة)، ومعرّفات العمليات الأخيرة (حتى يُحتسب كل إعلان مرة واحدة). ويحفظ حسابك أيضًا عدد التبرعات لإظهار شارة Supporter، واللون المميز الذي اخترته. نستخدم هذه البيانات فقط لتقديم Pro، وتُحذف مع حسابك."
      ],
      [
        "حقوقك والأسس القانونية",
        "المسؤول عن البيانات هو Kareem Ehab، الناشر باسم FreeRave (DotSuite)، وللتواصل: support@dotsuite.dev. إذا كنت في المنطقة الاقتصادية الأوروبية أو المملكة المتحدة أو سويسرا، فإننا نعالج بياناتك على هذه الأسس. العقد: حسابك وسجل تمارينك والمزامنة وPro، لأن التطبيق لا يعمل بدونها. الموافقة الصريحة: طولك ووزنك وقياسات جسمك وتقييمات جاهزيتك وبيانات مكمّلاتك. الموافقة: تقارير الأعطال وإحصاءات الاستخدام، واختياراتك في رسالة الموافقة على الإعلانات من Google، التي تظهر بعد أن تضغط لمشاهدة إعلان وقبل طلب أي إعلان. المصالح المشروعة: حماية الخدمة، ومنع إساءة استخدام الإعلانات بمكافأة، والرد على ملاحظاتك. ويمكنك سحب موافقتك في أي وقت من الإعدادات ← الخصوصية، من «بيانات الجسم والصحة» و«مشاركة تقارير الأعطال» و«خيارات الإعلانات»، ولا يؤثر ذلك في ما عولج قبل السحب. ويمكنك أن تطلب نسخة من بياناتك، بما في ذلك بصيغة قابلة للنقل، وأن تطلب تصحيحها أو حذفها أو تقييد استخدامها. ويمكنك أيضًا الاعتراض على المعالجة القائمة على المصالح المشروعة. راسلنا على support@dotsuite.dev وسنرد خلال شهر واحد. ويمكنك كذلك تقديم شكوى إلى هيئة حماية البيانات في بلدك. وقد تعالج Google وResend البيانات في بلدان أخرى، منها الولايات المتحدة، وتوضح صفحات الخصوصية لديهما الضمانات المستخدمة."
      ],
      [
        "الحد الأدنى للعمر",
        "DotShredzilla مخصص لمن يبلغون 13 عامًا فأكثر، وليس موجّهًا إلى الأطفال دون 13 عامًا. وإذا كان بلدك يشترط موافقة أحد الوالدين أو ولي الأمر لمن هم في عمرك، فاطلبها قبل إنشاء حساب. وإذا كان العمر في الملف الشخصي أقل من 16 عامًا، يطلب التطبيق الإعلانات بإعداد Google المقيّد لصغار السن، وحيث تلزم الموافقة لا يطلبها: تبقى تقارير الأعطال وإحصاءات الاستخدام متوقفة، ولا تتوفر ميزات الطول والوزن وقياسات الجسم والجاهزية والمكمّلات. وإذا كنت تعتقد أن طفلًا دون 13 عامًا لديه حساب، فراسلنا على support@dotsuite.dev وسنحذفه."
      ],
      [
        "مدة الاحتفاظ والتحكم",
        "نحتفظ بحسابك وبيانات تمرينك طوال استخدامك للحساب، إلى أن تحذف عناصر منفردة أو تحذف الحساب. يمكنك داخل التطبيق تعديل أو حذف المجموعات والتمارين المكتملة والأرقام القياسية وقياسات الجسم والمكملات في أي وقت. وحذف الحساب من داخل التطبيق (Settings ثم Account ثم Delete account) يزيل حسابك وكل البيانات المرتبطة به فورًا. ويمكنك أيضًا طلب الحذف عبر البريد support@dotsuite.dev. إزالة التطبيق أو تسجيل الخروج لا يحذف البيانات السحابية."
      ]
    ],
    "linksTitle": "معلومات مزوّدي الخدمات"
  },
  "de": {
    "title": "DotShredzilla: Datenschutz und Kontolöschung",
    "intro": "DotShredzilla ist ein Trainingstracker von DotSuite für Android. Dieser Abschnitt erklärt, welche Daten die App speichert, warum, und wie Sie Ihr Konto und alle zugehörigen Daten löschen.",
    "updated": "Zuletzt aktualisiert: 23. Dezember 2026",
    "request": "Konto und Daten löschen",
    "policy": "Datenschutzhinweise zu DotShredzilla lesen",
    "sections": [
      [
        "Konto- und Trainingsdaten",
        "Wir verwenden Firebase Authentication für die Anmeldung mit E-Mail und Passwort oder mit Google. Dabei werden Ihre Nutzer-ID, E-Mail-Adresse, Ihr Anzeigename und Authentifizierungsinformationen verarbeitet. Firestore speichert Ihr Profil (Geschlecht, Alter, Größe und Gewicht aus der Einrichtung), Ihre Einstellungen (Einheiten, Standard- und übungsspezifische Pausenzeiten, Design, Erinnerungen, Wochenziel, Deload-Zeiträume, Tagesbereitschaft und Messrhythmus), Ihre Übungsbibliothek und Trainingslisten, jeden erfassten Satz (Übung, Wiederholungen, Gewicht oder Platten, Seite, Satzart, Drop- und Rest-Pause-Runden, Tempo, Notizen und Zeit), abgeschlossene Trainings, persönliche Rekorde, Körpermaße sowie Ihren Supplement-Planer (Supplements, Erinnerungszeiten, optionaler Vorrat und Einnahmeprotokoll). Wenn Sie in der App unter Hilfe & Feedback eine Nachricht senden, speichert Firestore außerdem Kategorie, Nachricht, Nutzer-ID, Konto-E-Mail (falls vorhanden) und grundlegende Diagnosedaten (App-Version, Gerätemodell, Android-Version und Sprache), damit wir Probleme untersuchen und antworten können. Wir nutzen diese Daten nur, um die App zu betreiben und zu unterstützen: Verlauf, Fortschrittsdiagramme, Vorschläge, Rekorde und Auswertungen anzuzeigen und sie zwischen Ihren Geräten zu synchronisieren."
      ],
      [
        "Gesundheits- und Fitnessdaten",
        "Körpergewicht, Körpermaße, Trainingsverlauf, Tagesbereitschaft und Supplement-Protokolle sind Gesundheits- und Fitnessdaten. Wir verwenden sie nur, um Ihnen die Funktionen der App bereitzustellen. Wir verkaufen sie nicht, nutzen sie nicht für Werbung und geben sie nicht an Werbetreibende weiter. Auswertungen, Aufwärmpläne, Deload-Pläne, Kraftstandards, Muskel-Erholungskarten, Vorschläge sowie Supplement-Zeitpläne und -Vorlagen in der App sind allgemeine Fitness- und Organisationswerkzeuge und keine medizinische, ernährungsbezogene oder Dosierungsberatung. Ab Version 1.11.0 speichert die App Größe, Gewicht, Körpermaße, Tagesbereitschaft und Supplement-Daten nur nach Ihrer ausdrücklichen Einwilligung, wenn Ihr Telefon darauf hindeutet, dass Sie sich im Europäischen Wirtschaftsraum, im Vereinigten Königreich oder in der Schweiz befinden. Wenn Sie ablehnen, funktionieren Trainings, Pausentimer und Rekorde weiterhin. Sie können Ihre Antwort unter Einstellungen → Datenschutz → Körper- und Gesundheitsdaten ändern; beim Ausschalten werden diese Daten nach Ihrer Bestätigung gelöscht."
      ],
      [
        "Wann Ihre Daten weitergegeben werden",
        "Wir verkaufen Ihre Daten nicht und geben sie nicht an Werbetreibende oder Werbenetzwerke weiter, es sei denn, Sie entscheiden sich für eine Werbung mit Belohnung. Google AdMob startet erst, nachdem Sie auf der Pro-Seite auf die Schaltfläche zum Ansehen einer Werbung getippt haben. Ab diesem Tippen bis zum Schließen der App erfasst AdMob folgende Daten und gibt sie weiter: Geräte- und App-Informationen, Ihre IP-Adresse (die Ihren ungefähren Standort zeigt), Ihre Werbe-ID und andere Gerätekennungen, Ihre Interaktionen mit der Werbung und der App sowie Diagnose- und Absturzdaten, und zwar für Werbung, Analyse und Betrugsprävention. AdMob erhält außerdem Ihre DotShredzilla-Nutzer-ID, damit die Stunde Ihrem Konto gutgeschrieben werden kann. Ihre Trainings, Gewichte, Maße, Notizen, Ihren Namen oder Ihre E-Mail-Adresse geben wir nie an AdMob. Wenn Sie nie eine Werbung ansehen, startet AdMob nicht und erhält nichts. Die Anbieter, die die App für uns betreiben, etwa Firebase für Konto, Synchronisierung, Absturzberichte und Nutzungsstatistiken, verarbeiten Daten in beiden Fällen in unserem Auftrag, wie unten beschrieben. Dies gilt für Versionen nach 1.9.1. Bis einschließlich Version 1.9.1 startete AdMob beim Öffnen der App."
      ],
      [
        "Berechtigungen und Informationen auf Ihrem Gerät",
        "Benachrichtigungen zeigen den Pausentimer, Trainingserinnerungen, Supplement-Dosis- und Vorratserinnerungen sowie App-Mitteilungen. Vibration und eine kurze Wake-Lock-Sperre sorgen dafür, dass der Hinweis zum Pausenende auch bei ausgeschaltetem Bildschirm pünktlich kommt. Kamera- und Fotozugriff sind optional und dienen nur der Auswahl eines Profilbilds, das auf Ihrem Gerät bleibt und nicht hochgeladen wird. Der Netzwerkstatus zeigt an, wenn Sie offline sind; offline erfasste Sätze bleiben auf dem Gerät und werden synchronisiert, sobald Sie wieder online sind. Wenn Sie eine Trainingszusammenfassung, eine Monatskarte oder einen CSV-Export teilen, wird die Datei auf Ihrem Gerät erzeugt und geht nur an die App, die Sie auswählen."
      ],
      [
        "Analyse, Werbung und weitere Anbieter",
        "Die App enthält Firebase Analytics und Firebase Crashlytics; Google AdMob liefert nur die Werbung mit Belohnung aus, die Sie auf der Pro-Seite selbst starten. Stürzt die App ab, sendet Crashlytics einen Absturzbericht (den Fehler und wo er auftrat, App-Version, Gerätemodell, Android-Version, Sprache und eine Installationskennung); er enthält nie Ihre Gewichte, Maße, Notizen oder Ihren Namen. Absturzberichte und Nutzungsstatistiken können Sie jederzeit unter Einstellungen → Datenschutz → Absturzberichte teilen ausschalten. Ab Version 1.11.0 bleibt beides ausgeschaltet, bis Sie zustimmen, wenn SIM-Karte, Netz, Region oder Zeitzone Ihres Telefons darauf hindeuten, dass Sie sich im Europäischen Wirtschaftsraum, im Vereinigten Königreich oder in der Schweiz befinden. Die App prüft das auf Ihrem Gerät. Andernorts ist beides eingeschaltet, bis Sie es ausschalten. Firebase verarbeitet App-Interaktionen, Geräte- und App-Informationen, IP-Adressen und App-Instanz-IDs für Nutzungsstatistiken und zur Fehlerbehebung; in Versionen nach 1.9.1 wird Ihre Werbe-ID dabei nicht erfasst. Was AdMob beim Ansehen einer Werbung verarbeitet, steht unter „Wann Ihre Daten weitergegeben werden“. Firebase Remote Config und Google Play werden zur Prüfung auf App-Updates verwendet, Firebase Cloud Messaging stellt Benachrichtigungen zu. Wenn Sie In-App-Feedback senden, leitet eine Firebase Cloud Function die Nachricht über Resend an support@dotsuite.dev weiter, damit wir sie lesen und beantworten können. Google/Firebase, die Google-Anmeldung, Resend sowie die für den Support genutzten Hosting- und E-Mail-Anbieter verarbeiten die für ihre Dienste nötigen Informationen."
      ],
      [
        "DotShredzilla Pro, Käufe und Werbung mit Belohnung",
        "Pro auf Lebenszeit und Trinkgelder werden über Google Play Billing gekauft. Google Play wickelt die Zahlung ab; wir erhalten nie Ihre Karten- oder Zahlungsdaten, sondern nur den Kaufstatus, der nötig ist, um Pro freizuschalten oder uns für ein Trinkgeld zu bedanken. Pro auf Lebenszeit ist mit Ihrem Google-Play-Konto verknüpft. Werbung mit Belohnung ist freiwillig und läuft nur, wenn Sie sie auf der Pro-Seite starten. Wenn Sie eine Werbung zu Ende sehen, sendet Google AdMob unserem Server (einer Firebase Cloud Function) Ihre DotShredzilla-Nutzer-ID und eine Transaktions-ID, von Google signiert. Der Server speichert dann Ihre Pro-Zeit in Ihrem Konto: wann sie endet, wann Ihre letzten Werbungen angesehen wurden (für die 24-Stunden-Grenze) und die letzten Transaktions-IDs (damit jede Werbung nur einmal zählt). Ihr Konto speichert außerdem, wie viele Trinkgelder Sie gegeben haben (für das Supporter-Abzeichen), und Ihre gewählte Akzentfarbe. Wir nutzen diese Daten nur, um Pro bereitzustellen; sie werden mit Ihrem Konto gelöscht."
      ],
      [
        "Ihre Rechte und unsere Rechtsgrundlagen",
        "Verantwortlicher ist Kareem Ehab, der als FreeRave (DotSuite) veröffentlicht; Kontakt: support@dotsuite.dev. Wenn Sie sich im Europäischen Wirtschaftsraum, im Vereinigten Königreich oder in der Schweiz befinden, verarbeiten wir Ihre Daten auf folgenden Grundlagen. Vertrag: Ihr Konto, Ihr Trainingsprotokoll, die Synchronisierung und Pro, weil die App ohne sie nicht funktioniert. Ausdrückliche Einwilligung: Größe, Gewicht, Körpermaße, Tagesbereitschaft und Supplement-Daten. Einwilligung: Absturzberichte und Nutzungsstatistiken sowie Ihre Auswahl in der Einwilligungsabfrage von Google für Werbung, die erscheint, nachdem Sie auf das Ansehen einer Werbung tippen und bevor eine Werbung angefordert wird. Berechtigte Interessen: die Sicherheit des Dienstes, die Verhinderung von Missbrauch bei Werbung mit Belohnung und die Beantwortung Ihres Feedbacks. Sie können Ihre Einwilligung jederzeit unter Einstellungen → Datenschutz bei „Körper- und Gesundheitsdaten“, „Absturzberichte teilen“ und „Anzeigen-Einstellungen“ widerrufen; die vorherige Verarbeitung bleibt davon unberührt. Sie können eine Kopie Ihrer Daten verlangen, auch in einem übertragbaren Format, sowie deren Berichtigung, Löschung oder eingeschränkte Verarbeitung. Außerdem können Sie der Verarbeitung auf Grundlage berechtigter Interessen widersprechen. Schreiben Sie an support@dotsuite.dev; wir antworten innerhalb eines Monats. Sie können sich auch bei Ihrer Datenschutzbehörde beschweren. Google und Resend können Daten in anderen Ländern verarbeiten, auch in den USA; ihre Datenschutzseiten erläutern die verwendeten Garantien."
      ],
      [
        "Mindestalter",
        "DotShredzilla ist für Personen ab 13 Jahren bestimmt und richtet sich nicht an Kinder unter 13 Jahren. Wenn in Ihrem Land für Ihr Alter die Zustimmung eines Elternteils oder Erziehungsberechtigten nötig ist, holen Sie diese ein, bevor Sie ein Konto erstellen. Liegt das Alter im Profil unter 16 Jahren, fordert die App Werbung mit Googles eingeschränkter Behandlung für junge Nutzer an und bittet dort, wo eine Einwilligung nötig ist, nicht darum: Absturzberichte und Nutzungsstatistiken bleiben ausgeschaltet, und Funktionen für Größe, Gewicht, Körpermaße, Tagesbereitschaft und Supplements sind nicht verfügbar. Wenn Sie glauben, dass ein Kind unter 13 Jahren ein Konto hat, schreiben Sie an support@dotsuite.dev; wir löschen es dann."
      ],
      [
        "Speicherdauer und Kontrolle",
        "Wir speichern Ihr Konto und Ihre Trainingsdaten, solange Sie das Konto nutzen, bis Sie einzelne Einträge oder Ihr Konto löschen. In der App können Sie Sätze, abgeschlossene Trainings, persönliche Rekorde, Körpermaße und Supplements jederzeit bearbeiten oder löschen. Das Löschen des Kontos in der App (Settings, dann Account, dann Delete account) entfernt Ihr Konto und alle zugehörigen Daten sofort. Sie können die Löschung auch per E-Mail an support@dotsuite.dev beantragen. Das Entfernen der App oder das Abmelden löscht keine Cloud-Daten."
      ]
    ],
    "linksTitle": "Informationen der Dienstleister"
  },
  "fr": {
    "title": "DotShredzilla : confidentialité et suppression du compte",
    "intro": "DotShredzilla est une application de suivi d'entraînement de DotSuite pour Android. Cette section explique quelles données l'application conserve, pourquoi, et comment supprimer votre compte et toutes les données associées.",
    "updated": "Dernière mise à jour : 23 décembre 2026",
    "request": "Supprimer le compte et les données",
    "policy": "Lire la politique de DotShredzilla",
    "sections": [
      [
        "Données de compte et d'entraînement",
        "Nous utilisons Firebase Authentication pour la connexion par e-mail et mot de passe ou avec Google. Ce service traite votre identifiant utilisateur, votre adresse e-mail, votre nom affiché et vos informations d'authentification. Firestore conserve votre profil (genre, âge, taille et poids saisis lors de la configuration), vos réglages (unités, temps de repos par défaut et par exercice, thème, rappels, objectif hebdomadaire, périodes de décharge, niveau de forme du jour et rythme des mesures), votre bibliothèque d'exercices et vos listes d'entraînement, chaque série enregistrée (exercice, répétitions, poids ou plaques, côté, type de série, tours de drop set et de rest-pause, tempo, notes et heure), les séances terminées, vos records personnels, vos mensurations et votre suivi de compléments (compléments, horaires de rappel, stock facultatif et prises quotidiennes). Si vous envoyez un message depuis Aide et commentaires dans l'application, Firestore enregistre également la catégorie, le message, votre identifiant utilisateur, l'e-mail du compte (le cas échéant) et des informations de diagnostic de base (version de l'application, modèle d'appareil, version d'Android et langue) afin que nous puissions traiter votre demande et vous répondre. Nous utilisons ces données uniquement pour faire fonctionner et assister l'application : afficher l'historique, les graphiques de progression, les suggestions, les records et les analyses, et les synchroniser entre vos appareils."
      ],
      [
        "Informations de santé et de forme physique",
        "Le poids, les mensurations, l'historique d'entraînement, les bilans de forme et les journaux de compléments sont des informations de santé et de forme physique. Nous les utilisons uniquement pour vous fournir les fonctionnalités de l'application. Nous ne les vendons pas, ne les utilisons pas pour la publicité et ne les partageons pas avec des annonceurs. Les analyses, plans d'échauffement, plans de décharge, niveaux de force, cartes de récupération musculaire, suggestions et plannings ou modèles de compléments de l'application sont des outils généraux de forme physique et d'organisation personnelle, pas des conseils médicaux, nutritionnels ou de dosage. À partir de la version 1.11.0, si votre téléphone indique que vous êtes dans l'Espace économique européen, au Royaume-Uni ou en Suisse, l'application n'enregistre votre taille, votre poids, vos mensurations, vos bilans de forme et vos données de compléments qu'après votre accord explicite. Si vous refusez, les entraînements, le minuteur de repos et les records fonctionnent toujours. Vous pouvez changer d'avis dans Paramètres → Confidentialité → Données corporelles et de santé ; la désactivation supprime ces données après votre confirmation."
      ],
      [
        "Quand vos données sont partagées",
        "Nous ne vendons pas vos données et nous ne les partageons pas avec des annonceurs ou des réseaux publicitaires, sauf si vous choisissez de regarder une publicité avec récompense. Google AdMob ne démarre qu'après que vous avez appuyé sur le bouton pour regarder une publicité sur la page Pro. À partir de ce moment et jusqu'à la fermeture de l'application, AdMob collecte et partage des informations sur l'appareil et l'application, votre adresse IP (qui indique votre position approximative), votre identifiant publicitaire et d'autres identifiants de l'appareil, vos interactions avec la publicité et l'application, ainsi que des données de diagnostic et de plantage, à des fins de publicité, de statistiques et de prévention de la fraude. Il reçoit aussi votre identifiant utilisateur DotShredzilla afin que l'heure soit ajoutée à votre compte. Nous ne lui transmettons jamais vos séances, poids, mensurations, notes, votre nom ou votre e-mail. Si vous ne regardez jamais de publicité, AdMob ne démarre pas et ne reçoit rien. Les prestataires qui font fonctionner l'application pour nous, comme Firebase pour le compte, la synchronisation, les rapports de plantage et les statistiques d'utilisation, traitent des données pour notre compte dans les deux cas, comme décrit ci-dessous. Cela s'applique aux versions postérieures à la 1.9.1. Jusqu'à la version 1.9.1 incluse, AdMob démarrait à l'ouverture de l'application."
      ],
      [
        "Autorisations et informations sur votre appareil",
        "Les notifications affichent le minuteur de repos, les rappels d'entraînement, les rappels de prise et de stock de compléments, et les annonces de l'application. Les vibrations et un bref maintien en éveil permettent à l'alerte de fin de repos d'arriver à l'heure, même écran éteint. L'accès à l'appareil photo et aux photos est facultatif et sert uniquement à choisir une photo de profil, qui reste sur votre appareil et n'est pas envoyée. L'état du réseau sert à indiquer que vous êtes hors ligne ; les séries enregistrées hors ligne restent sur l'appareil et sont synchronisées au retour de la connexion. Lorsque vous partagez un résumé de séance, une carte de bilan mensuel ou un export CSV, le fichier est généré sur votre appareil et envoyé uniquement à l'application que vous choisissez."
      ],
      [
        "Statistiques, publicité et autres prestataires",
        "L'application inclut Firebase Analytics et Firebase Crashlytics, et Google AdMob ne diffuse que les publicités avec récompense que vous choisissez de regarder sur la page Pro. En cas de plantage, Crashlytics envoie un rapport (l'erreur et l'endroit où elle s'est produite, la version de l'application, le modèle d'appareil, la version d'Android, la langue et un identifiant d'installation) ; il n'inclut jamais vos poids, mensurations, notes ou votre nom. Vous pouvez désactiver à tout moment les rapports de plantage et les statistiques d'utilisation dans Paramètres → Confidentialité → Partager les rapports de plantage. À partir de la version 1.11.0, si la carte SIM, le réseau, la région ou le fuseau horaire de votre téléphone indique que vous êtes dans l'Espace économique européen, au Royaume-Uni ou en Suisse, les deux restent désactivés tant que vous n'avez pas accepté. L'application le vérifie sur votre appareil. Ailleurs, ils sont activés jusqu'à ce que vous les désactiviez. Firebase traite les interactions avec l'application, des informations sur l'appareil et l'application, les adresses IP et les identifiants d'instance d'application pour les statistiques d'utilisation et la correction des problèmes ; dans les versions postérieures à la 1.9.1, il ne collecte pas votre identifiant publicitaire. Ce qu'AdMob traite lorsque vous regardez une publicité est décrit dans « Quand vos données sont partagées ». Firebase Remote Config et Google Play servent à vérifier les mises à jour, et Firebase Cloud Messaging envoie les notifications. Lorsque vous envoyez un commentaire dans l'application, une Firebase Cloud Function le transmet à support@dotsuite.dev via Resend afin que nous puissions le lire et vous répondre. Google/Firebase, la connexion Google, Resend et les prestataires d'hébergement et d'e-mail utilisés pour l'assistance traitent les informations nécessaires à leurs services."
      ],
      [
        "DotShredzilla Pro, achats et publicités avec récompense",
        "Pro à vie et les pourboires sont achetés via Google Play Billing. Google Play gère le paiement ; nous ne recevons jamais vos données de carte ou de paiement, seulement le statut d'achat nécessaire pour débloquer Pro ou vous remercier d'un pourboire. Pro à vie est lié à votre compte Google Play. Les publicités avec récompense sont facultatives et ne se lancent que si vous en démarrez une sur la page Pro. Quand vous en terminez une, Google AdMob envoie à notre serveur (une Firebase Cloud Function) votre identifiant utilisateur DotShredzilla et un identifiant de transaction, signés par Google. Le serveur enregistre alors votre temps Pro dans votre compte : sa date de fin, les heures de vos dernières publicités avec récompense (pour la limite sur 24 heures) et les derniers identifiants de transaction (pour que chaque publicité ne compte qu'une fois). Votre compte conserve aussi le nombre de pourboires envoyés, pour le badge Supporter, et la couleur d'accent choisie. Nous utilisons ces données uniquement pour fournir Pro, et elles sont supprimées avec votre compte."
      ],
      [
        "Vos droits et nos bases légales",
        "Le responsable du traitement est Kareem Ehab, qui publie sous le nom FreeRave (DotSuite) ; contact : support@dotsuite.dev. Si vous êtes dans l'Espace économique européen, au Royaume-Uni ou en Suisse, nous traitons vos données sur les bases suivantes. Contrat : votre compte, votre journal d'entraînement, la synchronisation et Pro, car l'application ne peut pas fonctionner sans eux. Consentement explicite : votre taille, votre poids, vos mensurations, vos bilans de forme et vos données de compléments. Consentement : les rapports de plantage et les statistiques d'utilisation, ainsi que vos choix dans le message de consentement publicitaire de Google, qui s'affiche après que vous avez appuyé pour regarder une publicité et avant toute demande de publicité. Intérêts légitimes : la sécurité du service, la prévention des abus liés aux publicités avec récompense et la réponse à vos commentaires. Vous pouvez retirer votre consentement à tout moment dans Paramètres → Confidentialité, sous « Données corporelles et de santé », « Partager les rapports de plantage » et « Choix publicitaires » ; cela n'affecte pas les traitements antérieurs. Vous pouvez demander une copie de vos données, y compris dans un format portable, ainsi que leur rectification, leur suppression ou la limitation de leur utilisation. Vous pouvez aussi vous opposer aux traitements fondés sur les intérêts légitimes. Écrivez à support@dotsuite.dev : nous répondrons dans un délai d'un mois. Vous pouvez également saisir votre autorité de protection des données. Google et Resend peuvent traiter des données dans d'autres pays, dont les États-Unis ; leurs pages de confidentialité expliquent les garanties qu'ils appliquent."
      ],
      [
        "Âge minimum",
        "DotShredzilla est destiné aux personnes de 13 ans et plus et ne s'adresse pas aux enfants de moins de 13 ans. Si votre pays exige l'accord d'un parent ou d'un tuteur à votre âge, demandez-le avant de créer un compte. Lorsque l'âge indiqué dans le profil est inférieur à 16 ans, l'application demande des publicités avec le traitement restreint de Google pour les jeunes utilisateurs et, là où un consentement est nécessaire, ne le demande pas : les rapports de plantage et les statistiques d'utilisation restent désactivés, et les fonctions liées à la taille, au poids, aux mensurations, à la forme du jour et aux compléments ne sont pas disponibles. Si vous pensez qu'un enfant de moins de 13 ans possède un compte, écrivez à support@dotsuite.dev et nous le supprimerons."
      ],
      [
        "Conservation et contrôle",
        "Nous conservons votre compte et vos données d'entraînement tant que vous utilisez le compte, jusqu'à ce que vous supprimiez des éléments ou votre compte. Dans l'application, vous pouvez modifier ou supprimer à tout moment les séries, séances terminées, records personnels, mensurations et compléments. Supprimer votre compte dans l'application (Settings, puis Account, puis Delete account) efface immédiatement votre compte et toutes les données associées. Vous pouvez aussi demander la suppression par e-mail à support@dotsuite.dev. Désinstaller l'application ou vous déconnecter ne supprime pas les données en ligne."
      ]
    ],
    "linksTitle": "Informations des prestataires"
  },
  "ru": {
    "title": "DotShredzilla: конфиденциальность и удаление аккаунта",
    "intro": "DotShredzilla — трекер тренировок от DotSuite для Android. В этом разделе объясняется, какие данные хранит приложение, зачем, и как удалить аккаунт и все связанные с ним данные.",
    "updated": "Последнее обновление: 23 декабря 2026 г.",
    "request": "Удалить аккаунт и данные",
    "policy": "Прочитать политику DotShredzilla",
    "sections": [
      [
        "Данные аккаунта и тренировок",
        "Мы используем Firebase Authentication для входа по электронной почте и паролю или через Google. Сервис обрабатывает ваш идентификатор пользователя, адрес электронной почты, отображаемое имя и данные аутентификации. Firestore хранит ваш профиль (пол, возраст, рост и вес, указанные при настройке), настройки (единицы, общее и индивидуальное время отдыха для упражнений, тема, напоминания, недельная цель, периоды разгрузки (deload), самочувствие за день и график замеров), библиотеку упражнений и списки тренировок, каждый записанный подход (упражнение, повторения, вес или количество плиток, сторона, тип подхода, раунды дроп-сетов и rest-pause, темп, заметки и время), завершённые тренировки, личные рекорды, замеры тела и планировщик добавок (добавки, расписание напоминаний, остаток в упаковке и дневник приёма). Если вы отправляете отзыв через раздел «Помощь и отзывы» в приложении, Firestore также сохраняет категорию, текст сообщения, идентификатор пользователя, почту аккаунта (при наличии) и базовые диагностические сведения (версия приложения, модель устройства, версия Android и язык), чтобы мы могли разобраться в проблеме и ответить вам. Мы используем эти данные только для работы и поддержки приложения: чтобы показывать историю, графики прогресса, подсказки, рекорды и выводы и синхронизировать их между вашими устройствами."
      ],
      [
        "Информация о здоровье и физической форме",
        "Вес тела, замеры, история тренировок, отметки самочувствия и дневник приёма добавок относятся к информации о здоровье и физической форме. Мы используем их только для работы функций приложения. Мы не продаём их, не используем для рекламы и не передаём рекламодателям. Выводы, планы разминки, планы разгрузки (делоуда), стандарты силы, карты восстановления мышц, подсказки, а также расписания и шаблоны добавок в приложении — это общие инструменты для фитнеса и личной организации, а не медицинская, диетологическая консультация или рекомендации по дозировкам. Начиная с версии 1.11.0, если телефон указывает, что вы находитесь в Европейской экономической зоне, Великобритании или Швейцарии, приложение сохраняет рост, вес, замеры тела, отметки готовности и данные о добавках только после вашего явного согласия. Если вы откажетесь, тренировки, таймер отдыха и рекорды продолжат работать. Изменить ответ можно в разделе Настройки → Конфиденциальность → Данные о теле и здоровье; при отключении эти данные удаляются после вашего подтверждения."
      ],
      [
        "Когда ваши данные передаются",
        "Мы не продаём ваши данные и не передаём их рекламодателям или рекламным сетям, если вы сами не решите посмотреть ролик с вознаграждением. Google AdMob запускается только после того, как вы нажмёте кнопку просмотра рекламы на странице Pro. С этого момента и до закрытия приложения AdMob собирает и передаёт сведения об устройстве и приложении, ваш IP-адрес (который указывает на примерное местоположение), рекламный идентификатор и другие идентификаторы устройства, ваши взаимодействия с рекламой и приложением, а также диагностические данные и данные о сбоях — для рекламы, аналитики и предотвращения мошенничества. Он также получает ваш идентификатор пользователя DotShredzilla, чтобы час был начислен на ваш аккаунт. Мы никогда не передаём ему ваши тренировки, веса, замеры, заметки, имя или адрес почты. Если вы ни разу не посмотрите рекламу, AdMob не запустится и ничего не получит. Поставщики, которые обеспечивают работу приложения для нас, например Firebase для аккаунта, синхронизации, отчётов о сбоях и статистики использования, в обоих случаях обрабатывают данные по нашему поручению, как описано ниже. Это относится к версиям новее 1.9.1. В версии 1.9.1 и более ранних AdMob запускался при открытии приложения."
      ],
      [
        "Разрешения и данные на устройстве",
        "Уведомления показывают таймер отдыха, напоминания о тренировках, напоминания о приёме и остатке добавок и объявления приложения. Вибрация и кратковременная блокировка сна нужны, чтобы сигнал окончания отдыха приходил вовремя при выключенном экране. Доступ к камере и фото необязателен и используется только для выбора фото профиля, которое остаётся на устройстве и не загружается. Состояние сети используется, чтобы показать, что вы офлайн; подходы, записанные без интернета, хранятся на устройстве и синхронизируются при восстановлении связи. Когда вы делитесь итогом тренировки, карточкой итогов месяца или экспортом CSV, файл создаётся на вашем устройстве и отправляется только в выбранное вами приложение."
      ],
      [
        "Аналитика, реклама и другие поставщики",
        "Приложение использует Firebase Analytics и Firebase Crashlytics, а Google AdMob показывает только ролики с вознаграждением, которые вы сами запускаете на странице Pro. При сбое приложения Crashlytics отправляет отчёт (ошибку и место, где она произошла, версию приложения, модель устройства, версию Android, язык и идентификатор установки); в нём никогда нет ваших весов, замеров, заметок или имени. Отчёты о сбоях и статистику использования можно в любой момент отключить в разделе Настройки → Конфиденциальность → Отправлять отчёты о сбоях. Начиная с версии 1.11.0, если SIM-карта, сеть, регион или часовой пояс телефона указывают, что вы находитесь в Европейской экономической зоне, Великобритании или Швейцарии, и то и другое остаётся выключенным, пока вы не согласитесь. Приложение проверяет это на устройстве. В других местах они включены, пока вы их не отключите. Firebase обрабатывает взаимодействия с приложением, сведения об устройстве и приложении, IP-адреса и идентификаторы экземпляра приложения для статистики использования и исправления ошибок; в версиях новее 1.9.1 рекламный идентификатор при этом не собирается. Что обрабатывает AdMob при просмотре рекламы, описано в разделе «Когда ваши данные передаются». Firebase Remote Config и Google Play используются для проверки обновлений, а Firebase Cloud Messaging доставляет уведомления. Когда вы отправляете отзыв в приложении, Firebase Cloud Function пересылает его на support@dotsuite.dev через Resend, чтобы мы могли прочитать сообщение и ответить вам. Google/Firebase, вход через Google, Resend и поставщики хостинга и почты, используемые для поддержки, обрабатывают сведения, необходимые для их услуг."
      ],
      [
        "DotShredzilla Pro, покупки и реклама с вознаграждением",
        "Pro навсегда и чаевые покупаются через Google Play Billing. Оплату обрабатывает Google Play; мы никогда не получаем данные вашей карты или платежа — только статус покупки, нужный, чтобы открыть Pro или поблагодарить за чаевые. Pro навсегда привязан к вашему аккаунту Google Play. Реклама с вознаграждением необязательна и запускается, только если вы сами начнёте ролик на странице Pro. Когда вы досмотрите ролик, Google AdMob отправляет нашему серверу (Firebase Cloud Function) ваш идентификатор пользователя DotShredzilla и идентификатор транзакции, подписанные Google. Затем сервер сохраняет в вашем аккаунте время Pro: когда оно закончится, когда были просмотрены последние ролики (для ограничения за 24 часа) и последние идентификаторы транзакций (чтобы каждый ролик засчитывался один раз). В аккаунте также хранится число отправленных чаевых — для значка Supporter — и выбранный акцентный цвет. Мы используем эти данные только для работы Pro, и они удаляются вместе с аккаунтом."
      ],
      [
        "Ваши права и правовые основания",
        "Оператор данных — Kareem Ehab, публикующий приложения под именем FreeRave (DotSuite); контакт: support@dotsuite.dev. Если вы находитесь в Европейской экономической зоне, Великобритании или Швейцарии, мы обрабатываем ваши данные на следующих основаниях. Договор: аккаунт, журнал тренировок, синхронизация и Pro, потому что без них приложение не работает. Явное согласие: рост, вес, замеры тела, отметки готовности и данные о добавках. Согласие: отчёты о сбоях и статистика использования, а также ваш выбор в сообщении Google о согласии на рекламу, которое появляется после нажатия на просмотр рекламы и до её запроса. Законные интересы: безопасность сервиса, предотвращение злоупотреблений рекламой с вознаграждением и ответы на ваши отзывы. Вы можете отозвать согласие в любой момент в разделе Настройки → Конфиденциальность, в пунктах «Данные о теле и здоровье», «Отправлять отчёты о сбоях» и «Настройки рекламы»; это не влияет на обработку до отзыва. Вы можете запросить копию своих данных, в том числе в переносимом формате, а также их исправление, удаление или ограничение использования. Вы также можете возразить против обработки на основании законных интересов. Напишите на support@dotsuite.dev, и мы ответим в течение одного месяца. Вы также можете подать жалобу в местный орган по защите данных. Google и Resend могут обрабатывать данные в других странах, включая США; применяемые гарантии описаны на их страницах о конфиденциальности."
      ],
      [
        "Минимальный возраст",
        "DotShredzilla предназначен для людей от 13 лет и не рассчитан на детей младше 13 лет. Если в вашей стране в вашем возрасте требуется согласие родителя или опекуна, получите его до создания аккаунта. Если возраст в профиле меньше 16 лет, приложение запрашивает рекламу в ограниченном режиме Google для юных пользователей а там, где нужно согласие, не запрашивает его: отчёты о сбоях и статистика использования остаются выключенными, а функции роста, веса, замеров тела, готовности и добавок недоступны. Если вы считаете, что аккаунт есть у ребёнка младше 13 лет, напишите на support@dotsuite.dev, и мы его удалим."
      ],
      [
        "Хранение и управление",
        "Мы храним ваш аккаунт и данные тренировок, пока вы пользуетесь аккаунтом, — до удаления отдельных записей или аккаунта. В приложении можно в любой момент изменить или удалить подходы, завершённые тренировки, личные рекорды, замеры тела и добавки. Удаление аккаунта в приложении (Settings, затем Account, затем Delete account) сразу удаляет аккаунт и все связанные с ним данные. Также можно запросить удаление по адресу support@dotsuite.dev. Удаление приложения или выход из аккаунта не удаляют данные в облаке."
      ]
    ],
    "linksTitle": "Информация поставщиков услуг"
  }
} satisfies Record<PrivacyLanguage, PrivacyPolicyCopy>;

export const dotShredzillaDeletionCopy = {
  "en": {
    "title": "Delete your DotShredzilla account & associated data",
    "intro": "You can delete your account and data at any time, including after uninstalling the app. A DotSuite account is not required.",
    "inApp": "Fastest way: in the app, open Settings, then Account, then Delete account. Your account and all the data listed below are deleted right away. You may be asked to sign in again first.",
    "scope": "What is deleted",
    "items": [
      "Your DotShredzilla sign-in account (email or Google sign-in).",
      "Your profile and settings, including gender, age, height, weight, units, goals and reminders.",
      "Your exercise library, workout lists and programs.",
      "Every logged set, finished workout and personal record.",
      "Your body measurements, body-weight entries and supplement planner data (schedules, stock and dose logs).",
      "Any in-app feedback submissions linked to your account in Firestore (copies already emailed to support are deleted on request).",
      "Your Pro time from rewarded ads, Supporter badge and accent theme (Pro for life stays with your Google Play account)."
    ],
    "timing": "For requests by email, we verify that you own the account before deleting it. After verification, we complete the request within 30 days and email you when it is finished. If more information is needed to identify your account, we will explain what is needed. Never send a password or verification code in your request.",
    "warning": "Completed deletion is permanent and your training history cannot be recovered. Deleting your DotShredzilla account does not delete your Google account or a separate DotSuite account.",
    "copies": "Local copies and provider data",
    "retention": "Deletion removes the account-linked records listed above from our active systems. Your profile picture, offline data waiting to sync and app preferences stay on your device until you clear DotShredzilla's app storage or uninstall it. Workout summaries you shared are under the control of the people and apps you sent them to. Provider security/operational logs can be subject to the provider policies linked below; they are not covered by a promise that every provider copy disappears within 30 days. Anonymous aggregate statistics that no longer identify you cannot be linked back to an account. If a legal obligation requires an exception, we explain the affected information, reason and applicable retention period in our response.",
    "email": "Account email address",
    "uid": "Account ID (optional)",
    "hint": "Use the email you sign in to DotShredzilla with. If you cannot access that inbox, email support and describe the issue; do not send credentials.",
    "submit": "Prepare deletion request email",
    "fallback": "Or email us directly",
    "draft": "Your email app will open a draft. Review it and press Send there. Opening this draft does not submit a request or delete your account.",
    "preview": "Request text — you can copy this into any email app",
    "subject": "DotShredzilla — account and associated data deletion request",
    "body": "Please delete my DotShredzilla account and all associated data: profile and settings, exercise library and workout lists, logged sets, workouts, personal records, body measurements and supplement planner data.\nAccount email: ",
    "id": "\nAccount ID: ",
    "ending": "\nPlease explain the account-ownership verification steps and confirm completion by email. I understand completed deletion is permanent."
  },
  "ar": {
    "title": "حذف حساب DotShredzilla والبيانات المرتبطة به",
    "intro": "يمكنك حذف حسابك وبياناتك في أي وقت، حتى بعد إزالة التطبيق. لا يلزم وجود حساب DotSuite.",
    "inApp": "أسرع طريقة: داخل التطبيق افتح Settings ثم Account ثم Delete account. يُحذف حسابك وكل البيانات المذكورة أدناه فورًا، وقد يُطلب منك تسجيل الدخول مرة أخرى أولًا.",
    "scope": "ما الذي يُحذف",
    "items": [
      "حساب تسجيل الدخول إلى DotShredzilla (البريد الإلكتروني أو حساب Google).",
      "ملفك الشخصي وإعداداتك، بما في ذلك الجنس والعمر والطول والوزن والوحدات والأهداف والتذكيرات.",
      "مكتبة التمارين وقوائم التمرين والبرامج.",
      "كل مجموعة مسجلة وكل تمرين مكتمل وكل رقم قياسي.",
      "قياسات الجسم وسجلات وزن الجسم وبيانات مكمّلاتي (المواعيد والرصيد وسجل الجرعات).",
      "أي ملاحظات أرسلتها من داخل التطبيق ومرتبطة بحسابك في Firestore (أما النسخ التي أُرسلت بالفعل إلى بريد الدعم فتُحذف عند الطلب).",
      "وقت Pro المكتسب من الإعلانات بمكافأة وشارة Supporter واللون المميز (أما Pro مدى الحياة فيبقى مع حساب Google Play)."
    ],
    "timing": "في الطلبات عبر البريد نتحقق أولًا من ملكيتك للحساب قبل حذفه. وبعد التحقق ننفّذ الطلب خلال ٣٠ يومًا ونراسلك عند اكتماله. وإذا احتجنا معلومات إضافية لتحديد حسابك سنوضح ما نحتاجه. لا ترسل أبدًا كلمة مرور أو رمز تحقق في طلبك.",
    "warning": "الحذف المكتمل نهائي ولا يمكن استرجاع سجل تمارينك. حذف حساب DotShredzilla لا يحذف حساب Google أو حساب DotSuite المنفصل.",
    "copies": "النسخ المحلية وبيانات مزوّدي الخدمات",
    "retention": "يزيل الحذف السجلات المرتبطة بالحساب والمذكورة أعلاه من أنظمتنا النشطة. تبقى صورة ملفك الشخصي والبيانات غير المتصلة التي تنتظر المزامنة وتفضيلات التطبيق على جهازك إلى أن تمسح بيانات تطبيق DotShredzilla أو تزيله. وملخصات التمارين التي شاركتها تخضع لتحكم الأشخاص والتطبيقات التي أرسلتها إليهم. وقد تخضع سجلات الأمان والتشغيل لدى مزوّدي الخدمات لسياساتهم المرتبطة أدناه، ولا يشملها وعد باختفاء كل نسخة لدى المزوّد خلال ٣٠ يومًا. ولا يمكن ربط الإحصاءات المجمعة المجهولة التي لا تحدد هويتك بأي حساب. وإذا فرض التزام قانوني استثناءً، سنوضح في ردنا المعلومات المتأثرة والسبب ومدة الاحتفاظ المطبقة.",
    "email": "البريد الإلكتروني للحساب",
    "uid": "معرّف الحساب (اختياري)",
    "hint": "استخدم البريد الذي تسجل به الدخول إلى DotShredzilla. إذا لم تستطع الوصول إليه فراسل الدعم واشرح المشكلة، ولا ترسل بيانات الدخول.",
    "submit": "تجهيز رسالة طلب الحذف",
    "fallback": "أو راسلنا مباشرة",
    "draft": "سيفتح تطبيق البريد مسودة. راجعها ثم اضغط إرسال هناك. فتح المسودة لا يرسل الطلب ولا يحذف حسابك.",
    "preview": "نص الطلب — يمكنك نسخه إلى أي تطبيق بريد",
    "subject": "DotShredzilla — طلب حذف الحساب والبيانات المرتبطة به",
    "body": "يرجى حذف حسابي في DotShredzilla وكل البيانات المرتبطة به: الملف الشخصي والإعدادات ومكتبة التمارين وقوائم التمرين والمجموعات المسجلة والتمارين والأرقام القياسية وقياسات الجسم وبيانات مكمّلاتي.\nالبريد الإلكتروني للحساب: ",
    "id": "\nمعرّف الحساب: ",
    "ending": "\nيرجى توضيح خطوات التحقق من ملكية الحساب وتأكيد اكتمال الحذف عبر البريد. أدرك أن الحذف المكتمل نهائي."
  },
  "de": {
    "title": "DotShredzilla-Konto und zugehörige Daten löschen",
    "intro": "Sie können Ihr Konto und Ihre Daten jederzeit löschen, auch nach der Deinstallation der App. Ein DotSuite-Konto ist nicht erforderlich.",
    "inApp": "Am schnellsten: Öffnen Sie in der App Settings, dann Account, dann Delete account. Ihr Konto und alle unten aufgeführten Daten werden sofort gelöscht. Eventuell müssen Sie sich vorher erneut anmelden.",
    "scope": "Was gelöscht wird",
    "items": [
      "Ihr DotShredzilla-Anmeldekonto (E-Mail oder Google-Anmeldung).",
      "Ihr Profil und Ihre Einstellungen, einschließlich Geschlecht, Alter, Größe, Gewicht, Einheiten, Ziele und Erinnerungen.",
      "Ihre Übungsbibliothek, Trainingslisten und Programme.",
      "Jeder erfasste Satz, jedes abgeschlossene Training und jeder persönliche Rekord.",
      "Ihre Körpermaße, Gewichtseinträge und Daten Ihres Supplement-Planers (Zeitpläne, Vorrat und Einnahmen).",
      "Alle mit Ihrem Konto verknüpften In-App-Feedback-Nachrichten in Firestore (bereits per E-Mail an den Support zugestellte Kopien werden auf Anfrage gelöscht).",
      "Ihre Pro-Zeit aus Werbung mit Belohnung, das Supporter-Abzeichen und die Akzentfarbe (Pro auf Lebenszeit bleibt bei Ihrem Google-Play-Konto)."
    ],
    "timing": "Bei Anfragen per E-Mail prüfen wir vor der Löschung, dass Ihnen das Konto gehört. Nach der Prüfung erledigen wir die Anfrage innerhalb von 30 Tagen und benachrichtigen Sie per E-Mail. Falls wir weitere Angaben zur Identifizierung Ihres Kontos brauchen, erklären wir, was nötig ist. Senden Sie niemals ein Passwort oder einen Bestätigungscode.",
    "warning": "Eine abgeschlossene Löschung ist endgültig, Ihr Trainingsverlauf kann nicht wiederhergestellt werden. Das Löschen Ihres DotShredzilla-Kontos löscht weder Ihr Google-Konto noch ein separates DotSuite-Konto.",
    "copies": "Lokale Kopien und Daten bei Anbietern",
    "retention": "Die Löschung entfernt die oben aufgeführten kontobezogenen Datensätze aus unseren aktiven Systemen. Ihr Profilbild, offline gespeicherte Daten, die noch synchronisiert werden müssen, und App-Einstellungen bleiben auf Ihrem Gerät, bis Sie den App-Speicher von DotShredzilla löschen oder die App deinstallieren. Geteilte Trainingszusammenfassungen liegen bei den Personen und Apps, an die Sie sie gesendet haben. Sicherheits- und Betriebsprotokolle der Anbieter können den unten verlinkten Richtlinien unterliegen; für sie gilt kein Versprechen, dass jede Kopie beim Anbieter innerhalb von 30 Tagen verschwindet. Anonyme aggregierte Statistiken, die Sie nicht mehr identifizieren, lassen sich keinem Konto zuordnen. Falls eine gesetzliche Pflicht eine Ausnahme erfordert, nennen wir in unserer Antwort die betroffenen Informationen, den Grund und die geltende Speicherdauer.",
    "email": "E-Mail-Adresse des Kontos",
    "uid": "Konto-ID (optional)",
    "hint": "Verwenden Sie die E-Mail, mit der Sie sich bei DotShredzilla anmelden. Wenn Sie keinen Zugriff darauf haben, schreiben Sie dem Support und beschreiben Sie das Problem; senden Sie keine Zugangsdaten.",
    "submit": "E-Mail zur Löschanfrage vorbereiten",
    "fallback": "Oder schreiben Sie uns direkt",
    "draft": "Ihre E-Mail-App öffnet einen Entwurf. Prüfen Sie ihn und tippen Sie dort auf Senden. Das Öffnen des Entwurfs sendet keine Anfrage und löscht Ihr Konto nicht.",
    "preview": "Text der Anfrage — Sie können ihn in jede E-Mail-App kopieren",
    "subject": "DotShredzilla — Anfrage zur Löschung von Konto und zugehörigen Daten",
    "body": "Bitte löschen Sie mein DotShredzilla-Konto und alle zugehörigen Daten: Profil und Einstellungen, Übungsbibliothek und Trainingslisten, erfasste Sätze, Trainings, persönliche Rekorde, Körpermaße und Supplement-Planer-Daten.\nE-Mail des Kontos: ",
    "id": "\nKonto-ID: ",
    "ending": "\nBitte erklären Sie die Schritte zur Bestätigung der Kontoinhaberschaft und bestätigen Sie den Abschluss per E-Mail. Mir ist bewusst, dass eine abgeschlossene Löschung endgültig ist."
  },
  "fr": {
    "title": "Supprimer le compte et les données DotShredzilla",
    "intro": "Vous pouvez supprimer votre compte et vos données à tout moment, même après avoir désinstallé l'application. Un compte DotSuite n'est pas nécessaire.",
    "inApp": "Le plus rapide : dans l'application, ouvrez Settings, puis Account, puis Delete account. Votre compte et toutes les données listées ci-dessous sont supprimés immédiatement. Il peut vous être demandé de vous reconnecter avant.",
    "scope": "Ce qui est supprimé",
    "items": [
      "Votre compte de connexion DotShredzilla (e-mail ou connexion Google).",
      "Votre profil et vos réglages, y compris le genre, l'âge, la taille, le poids, les unités, les objectifs et les rappels.",
      "Votre bibliothèque d'exercices, vos listes d'entraînement et vos programmes.",
      "Chaque série enregistrée, séance terminée et record personnel.",
      "Vos mensurations, relevés de poids et données de suivi des compléments (planning, stock et prises).",
      "Les messages de retour envoyés dans l'application et liés à votre compte dans Firestore (les copies déjà transmises par e-mail à l'assistance sont supprimées sur demande).",
      "Votre temps Pro obtenu par publicité, le badge Supporter et la couleur d'accent (Pro à vie reste lié à votre compte Google Play)."
    ],
    "timing": "Pour les demandes par e-mail, nous vérifions que le compte vous appartient avant de le supprimer. Après vérification, nous traitons la demande sous 30 jours et vous prévenons par e-mail. Si d'autres informations sont nécessaires pour identifier votre compte, nous vous indiquerons lesquelles. N'envoyez jamais de mot de passe ni de code de vérification.",
    "warning": "Une suppression terminée est définitive et votre historique d'entraînement ne peut pas être récupéré. Supprimer votre compte DotShredzilla ne supprime ni votre compte Google ni un compte DotSuite distinct.",
    "copies": "Copies locales et données des prestataires",
    "retention": "La suppression retire de nos systèmes actifs les enregistrements liés au compte listés ci-dessus. Votre photo de profil, les données hors ligne en attente de synchronisation et les préférences de l'application restent sur votre appareil jusqu'à ce que vous effaciez le stockage de DotShredzilla ou le désinstalliez. Les résumés de séance que vous avez partagés relèvent des personnes et applications auxquelles vous les avez envoyés. Les journaux de sécurité et d'exploitation des prestataires peuvent relever des politiques liées ci-dessous ; ils ne sont pas couverts par une promesse que chaque copie disparaisse sous 30 jours. Les statistiques agrégées anonymes qui ne vous identifient plus ne peuvent pas être rattachées à un compte. Si une obligation légale impose une exception, nous expliquons dans notre réponse les informations concernées, la raison et la durée de conservation applicable.",
    "email": "Adresse e-mail du compte",
    "uid": "Identifiant du compte (facultatif)",
    "hint": "Utilisez l'e-mail avec lequel vous vous connectez à DotShredzilla. Si vous n'y avez plus accès, écrivez à l'assistance en décrivant le problème ; n'envoyez pas vos identifiants.",
    "submit": "Préparer l'e-mail de demande de suppression",
    "fallback": "Ou écrivez-nous directement",
    "draft": "Votre application de messagerie ouvrira un brouillon. Vérifiez-le puis appuyez sur Envoyer. Ouvrir ce brouillon n'envoie aucune demande et ne supprime pas votre compte.",
    "preview": "Texte de la demande — vous pouvez le copier dans n'importe quelle messagerie",
    "subject": "DotShredzilla — demande de suppression du compte et des données associées",
    "body": "Merci de supprimer mon compte DotShredzilla et toutes les données associées : profil et réglages, bibliothèque d'exercices et listes d'entraînement, séries enregistrées, séances, records personnels, mensurations et données de suivi des compléments.\nE-mail du compte : ",
    "id": "\nIdentifiant du compte : ",
    "ending": "\nMerci d'expliquer les étapes de vérification de la propriété du compte et de confirmer la suppression par e-mail. Je comprends qu'une suppression terminée est définitive."
  },
  "ru": {
    "title": "Удаление аккаунта DotShredzilla и связанных данных",
    "intro": "Вы можете удалить аккаунт и данные в любой момент, в том числе после удаления приложения. Аккаунт DotSuite не требуется.",
    "inApp": "Быстрее всего: в приложении откройте Settings, затем Account, затем Delete account. Аккаунт и все перечисленные ниже данные удаляются сразу. Возможно, сначала потребуется войти снова.",
    "scope": "Что удаляется",
    "items": [
      "Ваш аккаунт для входа в DotShredzilla (почта или вход через Google).",
      "Профиль и настройки, включая пол, возраст, рост, вес, единицы, цели и напоминания.",
      "Библиотека упражнений, списки тренировок и программы.",
      "Все записанные подходы, завершённые тренировки и личные рекорды.",
      "Замеры тела, записи веса и данные планировщика добавок (расписание, остатки и журнал приёма).",
      "Отзывы, отправленные из приложения и связанные с вашим аккаунтом в Firestore (копии, уже пересланные на почту поддержки, удаляются по запросу).",
      "Время Pro, полученное за рекламу, значок Supporter и акцентный цвет (Pro навсегда остаётся привязанным к аккаунту Google Play)."
    ],
    "timing": "При запросе по почте мы сначала проверяем, что аккаунт принадлежит вам. После проверки выполняем запрос в течение 30 дней и сообщаем об этом по почте. Если для поиска аккаунта понадобятся дополнительные сведения, мы объясним, какие именно. Никогда не отправляйте пароль или код подтверждения.",
    "warning": "Завершённое удаление необратимо, историю тренировок восстановить нельзя. Удаление аккаунта DotShredzilla не удаляет ваш аккаунт Google или отдельный аккаунт DotSuite.",
    "copies": "Локальные копии и данные поставщиков",
    "retention": "Удаление убирает перечисленные выше записи, связанные с аккаунтом, из наших рабочих систем. Фото профиля, офлайн-данные, ожидающие синхронизации, и настройки приложения остаются на устройстве, пока вы не очистите хранилище DotShredzilla или не удалите приложение. Итоги тренировок, которыми вы поделились, остаются у людей и в приложениях, куда вы их отправили. Журналы безопасности и работы поставщиков могут регулироваться их политиками по ссылкам ниже; на них не распространяется обещание, что каждая копия у поставщика исчезнет в течение 30 дней. Анонимную сводную статистику, которая больше не идентифицирует вас, нельзя связать с аккаунтом. Если правовая обязанность требует исключения, мы укажем в ответе затронутые сведения, причину и применимый срок хранения.",
    "email": "Электронная почта аккаунта",
    "uid": "Идентификатор аккаунта (необязательно)",
    "hint": "Укажите почту, с которой вы входите в DotShredzilla. Если доступа к ней нет, напишите в поддержку и опишите проблему; не отправляйте учётные данные.",
    "submit": "Подготовить письмо с запросом на удаление",
    "fallback": "Или напишите нам напрямую",
    "draft": "Почтовое приложение откроет черновик. Проверьте его и нажмите «Отправить». Открытие черновика не отправляет запрос и не удаляет аккаунт.",
    "preview": "Текст запроса — его можно скопировать в любое почтовое приложение",
    "subject": "DotShredzilla — запрос на удаление аккаунта и связанных данных",
    "body": "Прошу удалить мой аккаунт DotShredzilla и все связанные данные: профиль и настройки, библиотеку упражнений и списки тренировок, записанные подходы, тренировки, личные рекорды, замеры тела и данные планировщика добавок.\nПочта аккаунта: ",
    "id": "\nИдентификатор аккаунта: ",
    "ending": "\nПожалуйста, объясните порядок проверки владельца аккаунта и подтвердите удаление по электронной почте. Я понимаю, что завершённое удаление необратимо."
  }
} satisfies Record<PrivacyLanguage, DeletionRequestCopy>;
