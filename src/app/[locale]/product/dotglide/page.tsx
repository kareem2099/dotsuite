import MobileProduct, { mobileProductMetadata } from "@/components/mobile/MobileProduct";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  return mobileProductMetadata("dotglide", (await params).locale);
}

export default async function Page({ params }: Props) {
  return <MobileProduct appId="dotglide" locale={(await params).locale} />;
}
