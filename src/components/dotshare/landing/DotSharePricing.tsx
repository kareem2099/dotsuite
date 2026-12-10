"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { DEFAULT_PRICING, type PricingTierItem } from "@/components/pricing/PricingTiers";
import type { DotShareLandingCopy } from "./dotshare-landing-copy";
import styles from "./dotshare-landing.module.css";

// Same source and fallback as components/pricing/PricingTiers, so this section
// always shows the prices DotSuite actually charges.
const UNLIMITED = 4294967295;
const fill = (template: string, value: string | number) => template.replace(/\{(?:count|price)\}/, () => String(value));

type TierName = "free" | "pro" | "max";

export default function DotSharePricing({
  locale,
  copy,
}: {
  locale: string;
  copy: Pick<
    DotShareLandingCopy,
    | "perMonth"
    | "yearly"
    | "tierDesc"
    | "featDirect"
    | "featScheduled"
    | "featImages"
    | "featWindow"
    | "featUnlimitedPosts"
    | "featUnlimitedImages"
    | "featVideo"
    | "featPriority"
    | "featInstant"
    | "featByok"
    | "ctaFree"
    | "ctaPaid"
    | "popular"
  >;
}) {
  const [tiers, setTiers] = useState<PricingTierItem[]>(DEFAULT_PRICING);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/pricing")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && Array.isArray(data) && data.length) setTiers(data);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const tier = (name: TierName) =>
    tiers.find((t) => t.name === name) ?? DEFAULT_PRICING.find((t) => t.name === name)!;
  const dollars = (cents: number) => `$${cents / 100}`;
  const quota = (value: number, limited: string, unlimited: string) =>
    value >= UNLIMITED ? unlimited : fill(limited, value);

  const free = tier("free");
  const pro = tier("pro");
  const max = tier("max");

  const plans: {
    name: TierName;
    label: string;
    data: PricingTierItem;
    features: string[];
    href: string;
    cta: string;
    popular?: boolean;
  }[] = [
    {
      name: "free",
      label: "Free",
      data: free,
      features: [
        copy.featDirect,
        quota(free.post_quota, copy.featScheduled, copy.featUnlimitedPosts),
        quota(free.image_quota, copy.featImages, copy.featUnlimitedImages),
        fill(copy.featWindow, free.scheduler_interval_minutes || 60),
      ],
      href: `/${locale}/dashboard/keys`,
      cta: copy.ctaFree,
    },
    {
      name: "pro",
      label: "Pro",
      data: pro,
      features: [
        quota(pro.post_quota, copy.featScheduled, copy.featUnlimitedPosts),
        quota(pro.image_quota, copy.featImages, copy.featUnlimitedImages),
        copy.featVideo,
        fill(copy.featPriority, pro.scheduler_interval_minutes || 5),
      ],
      href: `/${locale}/dashboard/dotshare/upgrade`,
      cta: copy.ctaPaid,
      popular: true,
    },
    {
      name: "max",
      label: "Max",
      data: max,
      features: [
        quota(max.post_quota, copy.featScheduled, copy.featUnlimitedPosts),
        quota(max.image_quota, copy.featImages, copy.featUnlimitedImages),
        copy.featVideo,
        copy.featInstant,
        copy.featByok,
      ],
      href: `/${locale}/dashboard/dotshare/upgrade`,
      cta: copy.ctaPaid,
    },
  ];

  return (
    <div className={styles.pricingGrid}>
      {plans.map((plan) => (
        <div key={plan.name} className={plan.popular ? styles.planCardPopular : styles.planCard}>
          {plan.popular && <span className={styles.planBadge}>{copy.popular}</span>}
          <h3>{plan.label}</h3>
          <p className={styles.planSub}>{copy.tierDesc[plan.name]}</p>
          <p className={styles.planPrice}>
            <span dir="ltr">{dollars(plan.data.price_usd_cents)}</span>
            {plan.data.price_usd_cents > 0 && <small>{copy.perMonth}</small>}
          </p>
          <p className={styles.planYearly}>
            {plan.data.price_usd_cents > 0 ? fill(copy.yearly, dollars(plan.data.price_usd_cents * 10)) : " "}
          </p>
          <ul className={styles.planList}>
            {plan.features.map((feature) => (
              <li key={feature}>
                <Check size={16} aria-hidden />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <Link className={plan.popular ? styles.primaryBtn : styles.planBtn} href={plan.href}>
            {plan.cta}
          </Link>
        </div>
      ))}
    </div>
  );
}
