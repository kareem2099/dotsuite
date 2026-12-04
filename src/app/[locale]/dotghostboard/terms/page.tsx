import type { Metadata } from "next";
import AppTermsPage, { appTermsMetadata } from "@/components/terms/AppTermsPage";
import { dotGhostBoardTerms } from "@/lib/dotghostboard-terms";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return appTermsMetadata(dotGhostBoardTerms, (await params).locale);
}

export default async function DotGhostBoardTermsPage({ params }: Props) {
  return <AppTermsPage app={dotGhostBoardTerms} locale={(await params).locale} />;
}
