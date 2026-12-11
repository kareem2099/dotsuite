import type { PrivacyLanguage } from "@/components/privacy/privacy-language";
import type { LegalTexts } from "./types";
import en from "./en";
import ar from "./ar";
import de from "./de";
import fr from "./fr";
import ru from "./ru";

export type { LegalDoc, LegalTexts } from "./types";

export const legalTexts: Record<PrivacyLanguage, LegalTexts> = { en, ar, de, fr, ru };

/** Where each general legal page lives, after /{locale}. */
export const legalPaths = { terms: "/terms", refund: "/refund-policy", privacy: "/privacy" } as const;
