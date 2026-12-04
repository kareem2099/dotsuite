import type { Metadata } from "next";
import AppTermsPage, { appTermsMetadata } from "@/components/terms/AppTermsPage";
import { dotGlideTerms } from "@/lib/dotglide-terms";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return appTermsMetadata(dotGlideTerms, (await params).locale);
}

export default async function DotGlideTermsPage({ params }: Props) {
  return <AppTermsPage app={dotGlideTerms} locale={(await params).locale} />;
}
