import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getPrivacyLanguage } from "@/components/privacy/privacy-language";
import { ghostLinuxCopy } from "./dotghostboard-landing-copy";
import styles from "./dotghostboard-catalog.module.css";

const TAGS = ["Linux", "Android", "AES-256-GCM", "Offline", "Open source"];

/** DotGhostBoard's own section in the products catalog, like DotShare's. */
export default function DotGhostBoardCatalogFeature({ locale }: { locale: string }) {
  const copy = ghostLinuxCopy[getPrivacyLanguage(locale)];

  return (
    <section id="dotghostboard" className={styles.section} aria-labelledby="dotghostboard-catalog-title">
      <h2 id="dotghostboard-catalog-title">{copy.catalogTitle}</h2>
      <Link href={`/${locale}/product/dotghostboard`} className={styles.card}>
        <div className={styles.text}>
          <span className={styles.icon}>
            <Image src="/products/dotghostboard/icon.webp" alt="DotGhostBoard logo" width={34} height={34} />
          </span>
          <p className={styles.eyebrow}>{copy.catalogEyebrow}</p>
          <h3>DotGhostBoard</h3>
          <p className={styles.description}>{copy.catalogDescription}</p>
          <ul className={styles.platforms} aria-label="DotGhostBoard">
            {TAGS.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
          <span className={styles.cta}>
            {copy.catalogCta}
            <ArrowUpRight size={15} aria-hidden />
          </span>
        </div>
        <div className={styles.art} aria-hidden="true">
          <Image
            src="/products/dotghostboard/linux-history.webp"
            alt="DotGhostBoard clipboard history on Linux"
            width={1280}
            height={800}
            sizes="(max-width: 760px) 80vw, 420px"
          />
        </div>
      </Link>
    </section>
  );
}
