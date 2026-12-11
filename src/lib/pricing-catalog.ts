import "server-only";

/**
 * The prices DotSuite charges, for public pages. They come from Core's plan catalog,
 * the same list checkout and the upgrade pages use, so a price changed there changes
 * everywhere. Provider IDs are dropped: public pages only need what a plan costs.
 */

export type PlanCycle = "monthly" | "annually" | "lifetime";
export type PaymentType = "subscription" | "one_time";
export type PublicPlan = {
  product: string;
  tier: string;
  cycle: PlanCycle;
  payment_type: PaymentType;
  price_cents: number;
};

/** Shown only when Core can't be reached; keep it in step with Core's catalog. */
const FALLBACK: PublicPlan[] = [
  ...(["subscription", "one_time"] as const).flatMap((payment_type) => [
    { product: "dotshare", tier: "pro", cycle: "monthly" as const, payment_type, price_cents: 1500 },
    { product: "dotshare", tier: "pro", cycle: "annually" as const, payment_type, price_cents: 15000 },
    { product: "dotshare", tier: "max", cycle: "monthly" as const, payment_type, price_cents: 3000 },
    { product: "dotshare", tier: "max", cycle: "annually" as const, payment_type, price_cents: 30000 },
    { product: "dotscramble", tier: "max", cycle: "monthly" as const, payment_type, price_cents: 1000 },
    { product: "dotscramble", tier: "max", cycle: "annually" as const, payment_type, price_cents: 10000 },
  ]),
];

const isPlan = (p: unknown): p is PublicPlan => {
  const v = p as Record<string, unknown>;
  return typeof v?.product === "string" && typeof v.tier === "string" && typeof v.price_cents === "number"
    && ["monthly", "annually", "lifetime"].includes(v.cycle as string)
    && ["subscription", "one_time"].includes(v.payment_type as string);
};

export async function getPublicCatalog(): Promise<PublicPlan[]> {
  const base = process.env.CORE_API_URL;
  const secret = process.env.INTERNAL_API_SECRET;
  if (!base || !secret) return FALLBACK;
  try {
    const response = await fetch(`${base}/internal/billing/plans`, {
      headers: { "X-Internal-Secret": secret },
      next: { revalidate: 300 },
    });
    if (!response.ok) return FALLBACK;
    const data: unknown = await response.json();
    const plans = Array.isArray(data) ? data.filter(isPlan) : [];
    return plans.length
      ? plans.map(({ product, tier, cycle, payment_type, price_cents }) => ({ product, tier, cycle, payment_type, price_cents }))
      : FALLBACK;
  } catch {
    return FALLBACK;
  }
}
