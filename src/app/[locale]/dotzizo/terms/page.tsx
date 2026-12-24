import type { Metadata } from "next";
import AppTermsPage, { appTermsMetadata } from "@/components/terms/AppTermsPage";
import { dotZizoTerms } from "@/lib/dotzizo-terms";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return appTermsMetadata(dotZizoTerms, (await params).locale);
}

export default async function DotZizoTermsPage({ params }: Props) {
  return <AppTermsPage app={dotZizoTerms} locale={(await params).locale} />;
}
