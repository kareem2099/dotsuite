import type { Metadata } from "next";
import LegalDocument, { legalMetadata } from "@/components/legal/LegalDocument";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return legalMetadata("terms", (await params).locale);
}

export default async function TermsPage({ params }: Props) {
  return <LegalDocument doc="terms" locale={(await params).locale} />;
}
