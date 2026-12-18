"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  CircleHelp,
  ClipboardList,
  FileText,
  Fingerprint,
  KeyRound,
  Languages,
  Layers,
  Lock,
  Mail,
  Monitor,
  Search,
  Shield,
  ShieldCheck,
  Trash2,
  WifiOff,
  X,
} from "lucide-react";
import { getPrivacyLanguage } from "@/components/privacy/privacy-language";
import { ghostAndroidCopy, type GhostScreen } from "@/components/dotghostboard/dotghostboard-landing-copy";
import { mobileAppCopy } from "@/config/mobile-app-copy";
import { mobileApps, mobileAsset, mobileDocumentPath } from "@/config/mobile-apps";
import { SUPPORT_EMAIL } from "@/lib/support";
import styles from "./dotshredzilla-landing.module.css";
import ghost from "./dotghostboard-android.module.css";

const APP = "dotghostboard" as const;

// Keyboard screenshots, in the order of copy.keyboardShots.
const KEYBOARD_SHOTS = [
  { image: "keyboard-english", width: 720, height: 520 },
  { image: "keyboard-arabic", width: 720, height: 520 },
  { image: "keyboard-vault", width: 720, height: 736 },
  { image: "keyboard-offer", width: 720, height: 520 },
] as const;
const KEYBOARD_ICONS = [ClipboardList, Languages, Search, ShieldCheck] as const;
const TRUST_ICONS = [WifiOff, Layers, Lock, Fingerprint] as const;

export default function DotGhostBoardAndroidLanding({ locale }: { locale: string }) {
  const language = getPrivacyLanguage(locale);
  const common = mobileAppCopy[language];
  const copy = ghostAndroidCopy[language];
  const app = mobileApps[APP];
  const isRtl = language === "ar";

  const [keyboard, setKeyboard] = useState(0);
  const [lightbox, setLightbox] = useState<GhostScreen | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  // Google Play closed testing adds testers by their Google account email.
  const betaHref = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("DotGhostBoard Android beta")}`;
  const linuxHref = `/${language}/product/dotghostboard`;
  const shot = KEYBOARD_SHOTS[keyboard];

  const resources = [
    { label: common.terms, href: mobileDocumentPath(language, APP, "terms"), icon: FileText },
    { label: common.privacy, href: mobileDocumentPath(language, APP, "privacy"), icon: Shield },
    { label: common.deletion, href: mobileDocumentPath(language, APP, "delete-account"), icon: Trash2 },
    { label: common.support, href: `mailto:${SUPPORT_EMAIL}?subject=${app.name}`, icon: Mail },
  ];

  return (
    <div className={styles.page} data-theme="volt" lang={language} dir={isRtl ? "rtl" : "ltr"}>
      <nav className={styles.breadcrumb} aria-label={common.catalog}>
        <Link href={`/${language}/product#android-apps`}>{common.catalog}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{app.name} · Android</span>
      </nav>

      {/* Hero */}
      <section className={styles.hero} aria-labelledby="dgb-a-hero-title">
        <div className={styles.heroIntro}>
          <div className={styles.brandRow}>
            <Image src={mobileAsset(APP, "icon")} alt="DotGhostBoard icon" width={56} height={56} />
            <div>
              <p className={styles.brandTag}>{copy.eyebrow}</p>
              <p className={styles.brandName}>{app.name}</p>
            </div>
          </div>

          <h1 id="dgb-a-hero-title">{copy.headline}</h1>
          <p className={styles.subheadline}>{copy.subheadline}</p>

          <div className={styles.heroActions}>
            <a className={styles.primaryBtn} href="#beta">
              {copy.betaCta}
              <ArrowUpRight size={17} aria-hidden />
            </a>
            <Link className={styles.secondaryBtn} href={linuxHref}>
              <Monitor size={16} aria-hidden />
              {copy.linuxCta}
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

        <div className={styles.heroStage} aria-hidden="true">
          <div className={`${styles.phoneFrame} ${styles.heroPhoneBack}`}>
            <Image
              src={mobileAsset(APP, "android-vault-editor")}
              alt=""
              width={720}
              height={1584}
              sizes="(max-width: 768px) 45vw, 260px"
            />
          </div>
          <div className={`${styles.phoneFrame} ${styles.heroPhoneFront}`}>
            <Image
              src={mobileAsset(APP, "android-history")}
              alt=""
              width={720}
              height={1584}
              sizes="(max-width: 768px) 55vw, 300px"
              priority
            />
          </div>
        </div>
      </section>

      {/* Ghost Keyboard */}
      <section id="keyboard" className={styles.section} aria-labelledby="dgb-a-kb-title">
        <p className={styles.eyebrow}>{copy.keyboardEyebrow}</p>
        <h2 id="dgb-a-kb-title">{copy.keyboardTitle}</h2>
        <p className={styles.sectionSub}>{copy.keyboardSub}</p>

        <div className={styles.demoGrid}>
          <div className={styles.demoPhoneWrap}>
            <div className={ghost.kbFrame}>
              <Image
                key={shot.image}
                src={mobileAsset(APP, shot.image)}
                alt={`Ghost Keyboard · ${copy.keyboardShots[keyboard].title}`}
                width={shot.width}
                height={shot.height}
                sizes="(max-width: 820px) 90vw, 420px"
              />
            </div>
            <p className={ghost.kbCaption}>{copy.keyboardShots[keyboard].title}</p>
          </div>

          <div className={styles.demoPoints}>
            {copy.keyboardShots.map((point, index) => {
              const Icon = KEYBOARD_ICONS[index];
              return (
                <button
                  type="button"
                  key={point.title}
                  className={`${styles.demoCard} ${ghost.kbCard}`}
                  aria-pressed={keyboard === index}
                  onClick={() => setKeyboard(index)}
                >
                  <div className={styles.demoIcon}>
                    <Icon size={19} aria-hidden />
                  </div>
                  <h3>{point.title}</h3>
                  <p>{point.text}</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Screens */}
      <section className={styles.section} aria-labelledby="dgb-a-gallery-title">
        <p className={styles.eyebrow}>{copy.galleryEyebrow}</p>
        <h2 id="dgb-a-gallery-title">{copy.galleryTitle}</h2>
        <p className={styles.sectionSub}>{copy.gallerySub}</p>

        <div className={`${styles.gallery} ${ghost.gallery3}`}>
          {copy.screens.map((screen, index) => (
            <figure className={styles.featureCard} key={screen.image}>
              <button
                type="button"
                className={styles.featureArtBtn}
                onClick={() => setLightbox(screen)}
                aria-label={`${app.name} · ${screen.title}`}
              >
                <Image
                  src={mobileAsset(APP, screen.image)}
                  alt={`${app.name} for Android · ${screen.title}`}
                  width={720}
                  height={1584}
                  sizes="(max-width: 768px) 90vw, 340px"
                />
              </button>
              <figcaption className={styles.featureBody}>
                <div className={styles.featureMeta}>
                  <span className={styles.featureNum}>{String(index + 1).padStart(2, "0")}</span>
                  <span className={styles.badgeFree}>{screen.tag}</span>
                </div>
                <h3>{screen.title}</h3>
                <p>{screen.description}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Beta */}
      <section id="beta" className={styles.section} aria-labelledby="dgb-a-beta-title">
        <p className={styles.eyebrow}>{copy.betaEyebrow}</p>
        <h2 id="dgb-a-beta-title">{copy.betaTitle}</h2>
        <p className={styles.sectionSub}>{copy.betaSub}</p>

        <div className={styles.pricingGrid}>
          <div className={styles.planCard}>
            <div className={styles.planHeader}>
              <h3>{copy.freeTitle}</h3>
              <span className={styles.planPrice}>{copy.freePrice}</span>
            </div>
            <p className={styles.planSub}>{copy.freeSub}</p>
            <ul className={styles.planList}>
              {copy.freeItems.map((item) => (
                <li key={item}>
                  <Check size={17} aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={ghost.betaCard}>
            <div className={ghost.betaHeader}>
              <h3>{copy.betaPlanTitle}</h3>
              <span className={ghost.betaPrice}>{copy.betaPlanPrice}</span>
            </div>
            <p className={ghost.betaSub}>{copy.betaPlanSub}</p>
            <ul className={ghost.betaList}>
              {copy.betaPlanItems.map((item) => (
                <li key={item}>
                  <Check size={17} aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className={ghost.betaNote}>{copy.betaPlanNote}</p>
            <a className={`${styles.primaryBtn} ${ghost.betaButton}`} href={betaHref}>
              <Mail size={17} aria-hidden />
              {copy.betaCta}
            </a>
          </div>
        </div>

        <div className={styles.trustGrid}>
          {copy.trust.map((item, index) => {
            const Icon = TRUST_ICONS[index];
            return (
              <div className={styles.trustCard} key={item.title}>
                <Icon className={styles.trustIcon} size={20} aria-hidden />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Linux companion */}
      <section className={styles.section} aria-labelledby="dgb-a-linux-title">
        <div className={ghost.linuxBand}>
          <div>
            <p className={styles.eyebrow}>{copy.linuxEyebrow}</p>
            <h2 id="dgb-a-linux-title">{copy.linuxTitle}</h2>
            <p>{copy.linuxText}</p>
            <Link className={styles.primaryBtn} href={linuxHref}>
              <KeyRound size={17} aria-hidden />
              {copy.linuxCta}
            </Link>
          </div>
          <Link href={linuxHref} aria-label={copy.linuxCta}>
            <Image
              src="/products/dotghostboard/linux-vault.webp"
              alt="DotGhostBoard for Linux with The Vault open"
              width={1600}
              height={756}
              sizes="(max-width: 820px) 90vw, 620px"
            />
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.section} aria-labelledby="dgb-a-faq-title">
        <p className={`${styles.eyebrow} ${ghost.faqEyebrow}`}>
          <CircleHelp size={14} aria-hidden /> FAQ
        </p>
        <h2 id="dgb-a-faq-title">{copy.faqTitle}</h2>
        <div className={ghost.faq}>
          {copy.faq.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Support & legal */}
      <section id="app-resources" className={`${styles.section} ${styles.resources}`} aria-labelledby="dgb-a-resources-title">
        <div>
          <p className={styles.eyebrow}>{app.name}</p>
          <h2 id="dgb-a-resources-title">{common.resources}</h2>
          <p className={styles.resourceIntro}>{common.resourceIntro}</p>
          {app.repository && (
            <a className={styles.sourceLink} href={`https://github.com/${app.repository}`} target="_blank" rel="noreferrer">
              {common.source}
              <ArrowUpRight size={16} aria-hidden />
            </a>
          )}
        </div>
        <ul className={styles.resourceLinks}>
          {resources.map(({ label, href, icon: Icon }) => (
            <li key={href}>
              {href.startsWith("mailto:") ? (
                <a href={href}>
                  <Icon size={19} aria-hidden />
                  <span>
                    {label}
                    <small dir="ltr">{" · "}{SUPPORT_EMAIL}</small>
                  </span>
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
        </ul>
      </section>

      {lightbox && (
        <div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={() => setLightbox(null)}
        >
          <div className={styles.lightboxInner} onClick={(e) => e.stopPropagation()}>
            <button type="button" className={styles.lightboxClose} onClick={() => setLightbox(null)} aria-label="Close">
              <X size={18} />
            </button>
            <Image
              src={mobileAsset(APP, lightbox.image)}
              alt={`${app.name} for Android · ${lightbox.title}`}
              width={720}
              height={1584}
              sizes="(max-width: 768px) 95vw, 480px"
            />
            <h3>{lightbox.title}</h3>
            <p>{lightbox.description}</p>
          </div>
        </div>
      )}
    </div>
  );
}
