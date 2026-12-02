import documents from "@/content/dotghostboard-terms.json";
import type { PrivacyLanguage } from "@/components/privacy/privacy-language";
import { appTermsPath, type AppTerms, type TermsLabels } from "@/lib/app-terms";

export const dotGhostBoardTermsLabels = {
  en: {
    terms: "DotGhostBoard Terms of Use",
    languages: "Languages",
    privacy: "Privacy policy",
    deletion: "Delete local data",
    source: "Source repository",
    description: "Terms of use for DotGhostBoard Offline for Android: local encrypted Vault, clipboard history, optional keyboard, recovery kit, and offline-first storage.",
  },
  ar: {
    terms: "شروط استخدام DotGhostBoard",
    languages: "اللغات",
    privacy: "سياسة الخصوصية",
    deletion: "حذف البيانات المحلية",
    source: "المستودع المصدري",
    description: "شروط استخدام DotGhostBoard Offline لأندرويد: الخزنة المشفّرة المحلية، سجل الحافظة، لوحة المفاتيح الاختيارية، مفتاح الاسترداد، والتخزين دون إنترنت.",
  },
  de: {
    terms: "DotGhostBoard-Nutzungsbedingungen",
    languages: "Sprachen",
    privacy: "Datenschutzerklärung",
    deletion: "Lokale Daten löschen",
    source: "Quellcode-Repository",
    description: "Nutzungsbedingungen für DotGhostBoard Offline für Android: lokaler verschlüsselter Tresor, Zwischenablageverlauf, optionale Tastatur und Offline-Speicherung.",
  },
  fr: {
    terms: "Conditions d’utilisation de DotGhostBoard",
    languages: "Langues",
    privacy: "Politique de confidentialité",
    deletion: "Supprimer les données locales",
    source: "Dépôt source",
    description: "Conditions d’utilisation de DotGhostBoard Offline pour Android : coffre chiffré local, historique du presse-papiers, clavier optionnel et stockage hors ligne.",
  },
  ru: {
    terms: "Условия использования DotGhostBoard",
    languages: "Языки",
    privacy: "Политика конфиденциальности",
    deletion: "Удалить локальные данные",
    source: "Исходный репозиторий",
    description: "Условия использования DotGhostBoard Offline для Android: локальное зашифрованное хранилище, история буфера обмена, клавиатура и офлайн-хранение.",
  },
} satisfies Record<PrivacyLanguage, TermsLabels>;

export const dotGhostBoardTerms: AppTerms = {
  slug: "dotghostboard",
  documents,
  labels: dotGhostBoardTermsLabels,
  sourceRepo: null,
};

export const dotGhostBoardTermsPath = (language: PrivacyLanguage) => appTermsPath(dotGhostBoardTerms, language);
