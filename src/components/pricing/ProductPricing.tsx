import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { Check } from "lucide-react";
import { products } from "@/config/products";
import type { PublicPlan } from "@/lib/pricing-catalog";

/**
 * One product's public prices: a Free card and one card per paid tier, read from the
 * plan catalog. Display only: buying happens on the product's upgrade page.
 */

/** Paid products and where they are bought. A product missing here still shows its prices. */
export const PRICED_PRODUCTS: Record<string, { upgrade: string; page: string }> = {
  dotshare: { upgrade: "/dashboard/dotshare/upgrade", page: "/product/dotshare" },
  dotscramble: { upgrade: "/dashboard/dotscramble/upgrade", page: "/product/dotscramble" },
};

const TIER_ORDER = ["pro", "max"];

export function productTitle(slug: string, locale: string) {
  const product = products.find((p) => p.slug === slug);
  const translations = product?.translations as Record<string, { title: string }> | undefined;
  return translations?.[locale]?.title ?? translations?.en?.title ?? slug;
}

export default async function ProductPricing({
  product,
  plans,
  locale,
  headingLevel = 2,
}: {
  product: string;
  plans: PublicPlan[];
  locale: string;
  headingLevel?: 2 | 3;
}) {
  const t = await getTranslations({ locale, namespace: "PricingPage" });
  const own = plans.filter((p) => p.product === product);
  if (!own.length) return null;

  const money = (cents: number) =>
    new Intl.NumberFormat(locale, { style: "currency", currency: "USD", minimumFractionDigits: cents % 100 ? 2 : 0 }).format(cents / 100);
  const price = (tier: string, cycle: string) =>
    own.find((p) => p.tier === tier && p.cycle === cycle)?.price_cents;
  const has = (tier: string, type: string) => own.some((p) => p.tier === tier && p.payment_type === type);
  const tiers = [...new Set(own.map((p) => p.tier))].sort((a, b) => TIER_ORDER.indexOf(a) - TIER_ORDER.indexOf(b));
  const text = (key: string) => (t.has(`${product}.${key}`) ? t(`${product}.${key}`) : null);
  const upgrade = `/${locale}${PRICED_PRODUCTS[product]?.upgrade ?? "/dashboard"}`;
  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <section id={product} aria-labelledby={`${product}-pricing`} className="scroll-mt-24">
      <Heading id={`${product}-pricing`} className="text-2xl font-semibold mb-2">
        {t("productPricing", { product: productTitle(product, locale) })}
      </Heading>
      {text("intro") && <p className="text-(--text-muted) leading-relaxed mb-6">{text("intro")}</p>}

      <div className="grid gap-4 md:grid-cols-3">
        <div className="bg-(--card-bg) border border-(--card-border) rounded-xl p-6 flex flex-col">
          <h3 className="text-xl font-semibold">{t("free")}</h3>
          <p className="text-3xl font-bold my-3">{money(0)}</p>
          {text("free") && <p className="text-(--text-muted) text-sm leading-relaxed">{text("free")}</p>}
        </div>

        {tiers.map((tier) => {
          const monthly = price(tier, "monthly");
          const yearly = price(tier, "annually");
          const lifetime = price(tier, "lifetime");
          const subscription = has(tier, "subscription");
          const oneTime = has(tier, "one_time");
          return (
            <div key={tier} className="bg-(--card-bg) border border-(--card-border) rounded-xl p-6 flex flex-col">
              <h3 className="text-xl font-semibold capitalize">{tier}</h3>
              <p className="my-3">
                {monthly !== undefined ? (
                  <>
                    <span className="text-3xl font-bold">{money(monthly)}</span>
                    <span className="text-(--text-muted) text-sm"> {t("perMonth")}</span>
                  </>
                ) : lifetime !== undefined ? (
                  <>
                    <span className="text-3xl font-bold">{money(lifetime)}</span>
                    <span className="text-(--text-muted) text-sm"> {t("once")}</span>
                  </>
                ) : null}
              </p>
              {monthly !== undefined && yearly !== undefined && (
                <p className="text-sm mb-1">{t("orYearly", { price: money(yearly) })}</p>
              )}
              {monthly !== undefined && lifetime !== undefined && (
                <p className="text-sm mb-1">{t("orLifetime", { price: money(lifetime) })}</p>
              )}
              {text(tier) && <p className="text-(--text-muted) text-sm leading-relaxed mt-2">{text(tier)}</p>}
              <ul className="text-sm space-y-1 mt-4 mb-6">
                {subscription && (
                  <li className="flex gap-2"><Check aria-hidden className="w-4 h-4 mt-0.5 shrink-0 text-(--primary)" />{t("renews")}</li>
                )}
                {oneTime && (
                  <li className="flex gap-2"><Check aria-hidden className="w-4 h-4 mt-0.5 shrink-0 text-(--primary)" />{t("payOnce")}</li>
                )}
              </ul>
              <Link
                href={upgrade}
                className="mt-auto text-center px-4 py-2 rounded-lg bg-(--primary) text-(--primary-text) hover:bg-(--primary-hover) transition-colors"
              >
                {t("choose", { tier: tier[0].toUpperCase() + tier.slice(1) })}
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
}
