import documents from "@/content/dotglide-terms.json";
import type { PrivacyLanguage } from "@/components/privacy/privacy-language";
import { appTermsPath, type AppTerms, type TermsLabels } from "@/lib/app-terms";

export const dotGlideTermsLabels = {
  en: {
    terms: "dotglide Terms of Use",
    languages: "Languages",
    privacy: "Privacy policy",
    deletion: "Delete local data",
    source: "Source repository",
    description: "Terms of use for dotglide: local-network encrypted KVM control, optional Accessibility permissions, Wake-on-LAN, LAN file sharing, and Apache 2.0 licensing.",
  },
  ar: {
    terms: "شروط استخدام dotglide",
    languages: "اللغات",
    privacy: "سياسة الخصوصية",
    deletion: "حذف البيانات المحلية",
    source: "المستودع المصدري",
    description: "شروط استخدام dotglide: التحكم المشفّر عبر الشبكة المحلية، أذونات إمكانية الوصول الاختيارية، Wake-on-LAN، مشاركة الملفات، وترخيص Apache 2.0.",
  },
  de: {
    terms: "dotglide-Nutzungsbedingungen",
    languages: "Sprachen",
    privacy: "Datenschutzerklärung",
    deletion: "Lokale Daten löschen",
    source: "Quellcode-Repository",
    description: "Nutzungsbedingungen für dotglide: verschlüsselte LAN-KVM-Steuerung, optionale Bedienungshilfen, Wake-on-LAN, Dateiübertragung und Apache-2.0-Lizenz.",
  },
  fr: {
    terms: "Conditions d’utilisation de dotglide",
    languages: "Langues",
    privacy: "Politique de confidentialité",
    deletion: "Supprimer les données locales",
    source: "Dépôt source",
    description: "Conditions d’utilisation de dotglide : contrôle KVM chiffré sur réseau local, accessibilité facultative, Wake-on-LAN, transfert de fichiers et licence Apache 2.0.",
  },
  ru: {
    terms: "Условия использования dotglide",
    languages: "Языки",
    privacy: "Политика конфиденциальности",
    deletion: "Удалить локальные данные",
    source: "Исходный репозиторий",
    description: "Условия использования dotglide: зашифрованное KVM-управление по LAN, специальные возможности, Wake-on-LAN, обмен файлами и лицензия Apache 2.0.",
  },
} satisfies Record<PrivacyLanguage, TermsLabels>;

export const dotGlideTerms: AppTerms = {
  slug: "dotglide",
  documents,
  labels: dotGlideTermsLabels,
  sourceRepo: "kareem2099/Glide",
};

export const dotGlideTermsPath = (language: PrivacyLanguage) => appTermsPath(dotGlideTerms, language);
