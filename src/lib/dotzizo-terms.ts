import documents from "@/content/dotzizo-terms.json";
import type { PrivacyLanguage } from "@/components/privacy/privacy-language";
import { appTermsPath, type AppTerms, type TermsLabels } from "@/lib/app-terms";

export const dotZizoTermsLabels = {
  en: {
    terms: "DotZizo Terms of Use",
    languages: "Languages",
    privacy: "Privacy policy",
    deletion: "Delete local data",
    source: "Source repository",
    description: "Terms of use for DotZizo, the offline Cairo driving game for Android: playing and sharing, in-game coins, saved progress, safe play and credits."
  },
  ar: {
    terms: "شروط استخدام DotZizo",
    languages: "اللغات",
    privacy: "سياسة الخصوصية",
    deletion: "حذف البيانات المحلية",
    source: "المستودع المصدري",
    description: "شروط استخدام DotZizo، لعبة القيادة في شوارع القاهرة دون إنترنت على أندرويد: اللعب والمشاركة، وعملات اللعبة، وحفظ التقدّم، واللعب الآمن."
  },
  de: {
    terms: "DotZizo-Nutzungsbedingungen",
    languages: "Sprachen",
    privacy: "Datenschutzerklärung",
    deletion: "Lokale Daten löschen",
    source: "Quellcode-Repository",
    description: "Nutzungsbedingungen für DotZizo, das Offline-Fahrspiel in Kairo für Android: Spielen und Teilen, Spielmünzen, Fortschritt und sicheres Spielen."
  },
  fr: {
    terms: "Conditions d’utilisation de DotZizo",
    languages: "Langues",
    privacy: "Politique de confidentialité",
    deletion: "Supprimer les données locales",
    source: "Dépôt source",
    description: "Conditions d’utilisation de DotZizo, le jeu de conduite hors ligne au Caire pour Android : partage, pièces du jeu, progression et jeu responsable."
  },
  ru: {
    terms: "Условия использования DotZizo",
    languages: "Языки",
    privacy: "Политика конфиденциальности",
    deletion: "Удалить локальные данные",
    source: "Исходный репозиторий",
    description: "Условия использования DotZizo — офлайн-игры о вождении в Каире для Android: игра и видео, монеты, прогресс и безопасная игра."
  }
} satisfies Record<PrivacyLanguage, TermsLabels>;

export const dotZizoTerms: AppTerms = {
  slug: "dotzizo",
  documents,
  labels: dotZizoTermsLabels,
  sourceRepo: null,
};

export const dotZizoTermsPath = (language: PrivacyLanguage) => appTermsPath(dotZizoTerms, language);
