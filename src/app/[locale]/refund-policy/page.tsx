import type { Metadata } from "next";
import LegalDocument, { legalMetadata } from "@/components/legal/LegalDocument";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return legalMetadata("refund", (await params).locale);
}

export default async function RefundPolicyPage({ params }: Props) {
  return <LegalDocument doc="refund" locale={(await params).locale} />;
}
