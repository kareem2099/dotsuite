import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  CircleHelp,
  ClipboardList,
  Code2,
  FileText,
  FolderTree,
  HardDriveDownload,
  History,
  ImageIcon,
  KeyRound,
  Lock,
  Mail,
  Scale,
  ScanSearch,
  Search,
  Shield,
  ShieldCheck,
  Smartphone,
  Tags,
  Terminal,
  Timer,
} from "lucide-react";
import { getPrivacyLanguage } from "@/components/privacy/privacy-language";
import InstallTabs, { type InstallTab } from "@/components/dotshare/landing/InstallTabs";
import { SUPPORT_EMAIL } from "@/lib/support";
import { LOCALIZED_PRODUCTS_LABEL, normalizeLocale } from "@/lib/seo";
import { mobileProductPath } from "@/config/mobile-apps";
import { COMPARE_SUPPORT, DGB_LINUX_FALLBACK_VERSION, DGB_REPO, ghostLinuxCopy } from "./dotghostboard-landing-copy";
import styles from "@/components/dotshare/landing/dotshare-landing.module.css";

// The DotShare landing layout, in DotGhostBoard's neon green.
const GHOST_THEME = {
  "--ds-accent": "#39ff88",
  "--ds-accent-2": "#22c55e",
  "--ds-glow": "#14532d",
  "--ds-surface": "#0f2418",
  "--ds-base": "#050c08",
  "--ds-on-accent": "#04140a",
} as CSSProperties;

const FLOW_ICONS = [ClipboardList, Tags, ShieldCheck, Search] as const;
const CLIP_ICONS = [Tags, Search, FolderTree, ImageIcon] as const;
const VAULT_ICONS = [ScanSearch, Timer, ImageIcon, HardDriveDownload] as const;
const TRUST_ICONS = [KeyRound, Lock, Terminal, Code2] as const;
const DISTROS = ["Kali", "Debian", "Ubuntu", "Arch", "AppImage"];

const SHOTS = {
  history: { src: "/products/dotghostboard/linux-history.webp", width: 1280, height: 800 },
  vault: { src: "/products/dotghostboard/linux-vault.webp", width: 1600, height: 756 },
  lock: { src: "/products/dotghostboard/linux-lock.webp", width: 420, height: 290 },
} as const;

function Shot({ id, alt, caption }: { id: keyof typeof SHOTS; alt: string; caption: string }) {
  const shot = SHOTS[id];
  return (
    <figure className={styles.shot}>
      <a href={shot.src} target="_blank" rel="noreferrer">
        <Image
          src={shot.src}
          alt={alt}
          width={shot.width}
          height={shot.height}
          sizes={`(max-width: 820px) 94vw, ${Math.min(shot.width, 1180)}px`}
          style={{ maxWidth: shot.width }}
        />
      </a>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function Mark({ on }: { on: boolean }) {
  return on ? (
    <Check className={styles.yes} size={17} aria-label="✓" />
  ) : (
    <span className={styles.no} aria-label="—">
      —
    </span>
  );
}

export default function DotGhostBoardLanding({ locale, version = DGB_LINUX_FALLBACK_VERSION }: { locale: string; version?: string }) {
  const language = getPrivacyLanguage(locale);
  const copy = ghostLinuxCopy[language];
  const isRtl = language === "ar";
  const download = `${DGB_REPO}/releases/download/v${version}`;
  const androidPath = mobileProductPath(language, "dotghostboard");
  const releasesLink = { label: copy.releases, href: `${DGB_REPO}/releases/latest` };

  const installTabs: InstallTab[] = [
    {
      id: "deb",
      label: copy.installTabs.deb,
      commands: [
        `wget ${download}/dotghostboard_${version}_amd64.deb`,
        `sudo apt install ./dotghostboard_${version}_amd64.deb`,
        "dotghostboard",
      ],
      note: copy.installNotes.deb,
      links: [releasesLink],
    },
    {
      id: "appimage",
      label: copy.installTabs.appimage,
      commands: [
        `wget ${download}/DotGhostBoard-${version}-x86_64.AppImage`,
        `chmod +x DotGhostBoard-${version}-x86_64.AppImage`,
        `./DotGhostBoard-${version}-x86_64.AppImage`,
      ],
      note: copy.installNotes.appimage,
      links: [releasesLink],
    },
    {
      id: "arch",
      label: copy.installTabs.arch,
      commands: [
        `wget ${download}/dotghostboard-${version}-1-x86_64.pkg.tar.zst`,
        `sudo pacman -U ./dotghostboard-${version}-1-x86_64.pkg.tar.zst`,
        "dotghostboard",
      ],
      note: copy.installNotes.arch,
      links: [releasesLink],
    },
    {
      id: "source",
      label: copy.installTabs.source,
      commands: [
        `git clone ${DGB_REPO}.git`,
        "cd DotGhostBoard",
        "python3 -m venv venv --system-site-packages",
        "source venv/bin/activate",
        "pip install -r requirements.txt",
        "python3 main.py",
      ],
      note: copy.installNotes.source,
      links: [{ label: copy.source, href: DGB_REPO }],
    },
  ];

  const resources = [
    { label: copy.android, href: androidPath, icon: Smartphone, external: false },
    { label: copy.changelog, href: `${DGB_REPO}/blob/main/CHANGELOG.md`, icon: History, external: true },
    { label: copy.source, href: DGB_REPO, icon: Code2, external: true },
    { label: copy.privacy, href: `/${language}/dotghostboard/privacy`, icon: Shield, external: false },
    { label: copy.terms, href: `/${language}/dotghostboard/terms`, icon: Scale, external: false },
  ];

  return (
    <div className={styles.page} style={GHOST_THEME} lang={language} dir={isRtl ? "rtl" : "ltr"}>
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <Link href={`/${language}/product`}>{LOCALIZED_PRODUCTS_LABEL[normalizeLocale(locale)]}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">DotGhostBoard</span>
      </nav>

      {/* Hero */}
      <section className={styles.hero} aria-labelledby="dgb-hero-title">
        <div className={styles.heroIntro}>
          <div className={styles.brandRow}>
            <span className={styles.brandIcon}>
              <Image src="/products/dotghostboard/icon.webp" alt="DotGhostBoard logo" width={40} height={40} priority />
            </span>
            <div>
              <p className={styles.brandTag}>{copy.eyebrow}</p>
              <p className={styles.brandName}>
                DotGhostBoard <span dir="ltr">v{version}</span>
              </p>
            </div>
          </div>

          <h1 id="dgb-hero-title">{copy.headline}</h1>
          <p className={styles.subheadline}>{copy.subheadline}</p>

          <div className={styles.heroActions}>
            <a className={styles.primaryBtn} href="#install">
              <Terminal size={17} aria-hidden />
              {copy.ctaInstall}
            </a>
            <Link className={styles.secondaryBtn} href={androidPath}>
              <Smartphone size={16} aria-hidden />
              {copy.ctaAndroid}
            </Link>
          </div>

          <ul className={styles.highlights}>
            {copy.highlights.map((item) => (
              <li key={item}>
                <Check size={14} aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.heroStage}>
          <p className={styles.flowLabel}>{copy.flowLabel}</p>
          <ol className={styles.flow}>
            {copy.flow.map((step, index) => {
              const Icon = FLOW_ICONS[index];
              return (
                <li key={step.title} className={index === 2 ? styles.flowGate : undefined}>
                  <span className={styles.flowIcon}>
                    <Icon size={18} aria-hidden />
                  </span>
                  <span>
                    <strong>{step.title}</strong>
                    <small>{step.text}</small>
                  </span>
                </li>
              );
            })}
          </ol>
          <ul className={styles.flowPlatforms} aria-label={copy.installTitle}>
            {DISTROS.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Screenshots */}
      <section className={styles.section} aria-labelledby="dgb-shots-title">
        <p className={styles.eyebrow}>{copy.shotsEyebrow}</p>
        <h2 id="dgb-shots-title">{copy.shotsTitle}</h2>
        <p className={styles.sectionSub}>{copy.shotsSub}</p>
        <Shot id="history" {...copy.historyShot} />
      </section>

      {/* Clipboard */}
      <section className={styles.section} aria-labelledby="dgb-clip-title">
        <p className={styles.eyebrow}>{copy.clipEyebrow}</p>
        <h2 id="dgb-clip-title">{copy.clipTitle}</h2>
        <p className={styles.sectionSub}>{copy.clipSub}</p>
        <div className={styles.steps}>
          {copy.clipFeatures.map((item, index) => {
            const Icon = CLIP_ICONS[index];
            return (
              <article key={item.title} className={styles.stepCard}>
                <span className={styles.cardIcon}>
                  <Icon size={19} aria-hidden />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Vault */}
      <section className={`${styles.section} ${styles.newBand}`} aria-labelledby="dgb-vault-title">
        <p className={styles.eyebrow}>{copy.vaultEyebrow}</p>
        <h2 id="dgb-vault-title">{copy.vaultTitle}</h2>
        <p className={styles.sectionSub}>{copy.vaultSub}</p>
        <div className={styles.steps}>
          {copy.vaultFeatures.map((item, index) => {
            const Icon = VAULT_ICONS[index];
            return (
              <article key={item.title} className={styles.stepCard}>
                <span className={styles.cardIcon}>
                  <Icon size={19} aria-hidden />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            );
          })}
        </div>
        <Shot id="vault" {...copy.vaultShot} />
        <Shot id="lock" {...copy.lockShot} />
      </section>

      {/* Linux + Android */}
      <section className={styles.section} aria-labelledby="dgb-compare-title">
        <p className={styles.eyebrow}>{copy.compareEyebrow}</p>
        <h2 id="dgb-compare-title">{copy.compareTitle}</h2>
        <p className={styles.sectionSub}>{copy.compareSub}</p>
        <div className={styles.tableWrap}>
          <table className={styles.platformTable}>
            <thead>
              <tr>
                <th scope="col">{copy.compareCols.feature}</th>
                <th scope="col">{copy.compareCols.linux}</th>
                <th scope="col">
                  <Link href={androidPath}>{copy.compareCols.android}</Link>
                </th>
              </tr>
            </thead>
            <tbody>
              {copy.compareRows.map((label, index) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  <td>
                    <Mark on={COMPARE_SUPPORT[index][0]} />
                  </td>
                  <td>
                    <Mark on={COMPARE_SUPPORT[index][1]} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Link className={styles.inlineLink} href={androidPath}>
          {copy.android}
          <ArrowUpRight size={15} aria-hidden />
        </Link>
      </section>

      {/* Trust */}
      <section className={styles.section} aria-labelledby="dgb-trust-title">
        <p className={styles.eyebrow}>{copy.trustEyebrow}</p>
        <h2 id="dgb-trust-title">{copy.trustTitle}</h2>
        <p className={styles.sectionSub}>{copy.trustSub}</p>
        <div className={styles.trustGrid}>
          {copy.trust.map((item, index) => {
            const Icon = TRUST_ICONS[index];
            return (
              <div key={item.title} className={styles.trustCard}>
                <Icon className={styles.trustIcon} size={20} aria-hidden />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Install */}
      <section id="install" className={styles.section} aria-labelledby="dgb-install-title">
        <p className={styles.eyebrow}>{copy.installEyebrow}</p>
        <h2 id="dgb-install-title">{copy.installTitle}</h2>
        <p className={styles.sectionSub}>{copy.installSub}</p>
        <InstallTabs tabs={installTabs} copyLabel={copy.copy} copiedLabel={copy.copied} />
      </section>

      {/* FAQ */}
      <section className={styles.section} aria-labelledby="dgb-faq-title">
        <p className={styles.eyebrow}>
          <CircleHelp size={14} aria-hidden /> FAQ
        </p>
        <h2 id="dgb-faq-title">{copy.faqTitle}</h2>
        <div className={styles.faq}>
          {copy.faq.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Resources */}
      <section className={`${styles.section} ${styles.resources}`} aria-labelledby="dgb-resources-title">
        <div>
          <p className={styles.eyebrow}>DotGhostBoard</p>
          <h2 id="dgb-resources-title">{copy.resourcesTitle}</h2>
          <p className={styles.resourceIntro}>{copy.resourcesIntro}</p>
        </div>
        <ul className={styles.resourceLinks}>
          {resources.map(({ label, href, icon: Icon, external }) => (
            <li key={href}>
              {external ? (
                <a href={href} target="_blank" rel="noreferrer">
                  <Icon size={19} aria-hidden />
                  <span>{label}</span>
                  <ArrowUpRight size={16} aria-hidden />
                </a>
              ) : (
                <Link href={href}>
                  <Icon size={19} aria-hidden />
                  <span>{label}</span>
                  <ArrowUpRight size={16} aria-hidden />
                </Link>
              )}
            </li>
          ))}
          <li>
            <a href={`mailto:${SUPPORT_EMAIL}?subject=DotGhostBoard`}>
              <Mail size={19} aria-hidden />
              <span>
                {copy.support}
                <small dir="ltr">{SUPPORT_EMAIL}</small>
              </span>
              <ArrowUpRight size={16} aria-hidden />
            </a>
          </li>
          <li>
            <a href={`${DGB_REPO}/blob/main/SECURITY.md`} target="_blank" rel="noreferrer">
              <FileText size={19} aria-hidden />
              <span>SECURITY.md</span>
              <ArrowUpRight size={16} aria-hidden />
            </a>
          </li>
        </ul>
      </section>
    </div>
  );
}
