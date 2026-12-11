export type LegalDocText = { title: string; description: string; body: string };
export type LegalTexts = {
  updated: string;
  languages: string;
  pricingLabel: string;
  /** Shown above translated texts: the English version applies if they differ. Empty in English. */
  translationNote: string;
  terms: LegalDocText;
  refund: LegalDocText;
  privacy: LegalDocText;
};
export type LegalDoc = "terms" | "refund" | "privacy";
