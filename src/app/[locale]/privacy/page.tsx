import Link from "next/link";
import type { Metadata } from "next";
import LegalDocument, { legalMetadata } from "@/components/legal/LegalDocument";
import LegacyAppPrivacyLinks from "@/components/privacy/LegacyAppPrivacyLinks";
import { getPrivacyLanguage } from "@/components/privacy/privacy-language";
import { dotSharePrivacyCopy } from "@/components/privacy/dotshare-privacy-copy";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return legalMetadata("privacy", (await params).locale);
}

export default async function PrivacyPage({ params }: Props) {
  const language = getPrivacyLanguage((await params).locale);
  return (
    <LegalDocument doc="privacy" locale={language}>
      {/* Product privacy policies (section 10). */}
      <Link href={`/${language}/dotshare/privacy`}
        className="mt-10 block rounded-xl border border-(--card-border) bg-(--card-bg) p-5 hover:border-(--primary) transition-colors">
        <span className="font-semibold">{dotSharePrivacyCopy[language].title}</span>
        <span className="block text-sm text-(--text-muted) mt-1">{dotSharePrivacyCopy[language].description}</span>
      </Link>
      <LegacyAppPrivacyLinks language={language} />
    </LegalDocument>
  );
}
