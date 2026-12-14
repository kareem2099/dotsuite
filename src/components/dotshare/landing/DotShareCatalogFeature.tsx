import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getPrivacyLanguage } from "@/components/privacy/privacy-language";
import { products } from "@/config/products";
import { normalizeLocale } from "@/lib/seo";
import { dotShareLandingCopy } from "./dotshare-landing-copy";
import { DOTSHARE_SHOTS, dotShareShotSrc } from "./screenshots";
import styles from "./dotshare-catalog.module.css";

const PLATFORMS = ["X", "LinkedIn", "Bluesky", "Mastodon", "Telegram", "Discord", "Dev.to"];
const product = products.find((p) => p.slug === "dotshare")!;

/** DotShare's own section in the products catalog, next to the Android apps. */
export default function DotShareCatalogFeature({ locale }: { locale: string }) {
  const copy = dotShareLandingCopy[getPrivacyLanguage(locale)];
  const loc = normalizeLocale(locale);
  const description = (product.translations[loc] ?? product.translations.en).description;
  const shot = DOTSHARE_SHOTS["preview-table"];

  return (
    <section id="dotshare" className={styles.section} aria-labelledby="dotshare-catalog-title">
      <h2 id="dotshare-catalog-title">{copy.catalogTitle}</h2>
      <Link href={`/${locale}/product/dotshare`} className={styles.card}>
        <div className={styles.text}>
          <span className={styles.icon}>
            <Image src="/products/dotshare/icon.png" alt="DotShare logo" width={30} height={37} />
          </span>
          <p className={styles.eyebrow}>{copy.eyebrow}</p>
          <h3>DotShare</h3>
          <p className={styles.description}>{description}</p>
          <ul className={styles.platforms} aria-label={copy.platformsTitle}>
            {PLATFORMS.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
          <span className={styles.cta}>
            {copy.catalogCta}
            <ArrowUpRight size={15} aria-hidden />
          </span>
        </div>
        {shot.ready && (
          <div className={styles.art} aria-hidden="true">
            <Image
              src={dotShareShotSrc("preview-table")}
              alt="DotShare preview of one post on each platform"
              width={shot.width}
              height={shot.height}
              sizes="(max-width: 760px) 80vw, 420px"
            />
          </div>
        )}
      </Link>
    </section>
  );
}
