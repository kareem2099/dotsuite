import MobileProduct, { mobileProductMetadata } from "@/components/mobile/MobileProduct";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  return mobileProductMetadata("dotzizo", (await params).locale);
}

export default async function Page({ params }: Props) {
  return <MobileProduct appId="dotzizo" locale={(await params).locale} />;
}
