import DotShredzillaLanding from "@/components/mobile/DotShredzillaLanding";
import { mobileProductMetadata } from "@/components/mobile/MobileProduct";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  return mobileProductMetadata("dotshredzilla", (await params).locale);
}

export default async function Page({ params }: Props) {
  return <DotShredzillaLanding locale={(await params).locale} />;
}
