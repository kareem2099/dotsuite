"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  Check,
  Code2,
  Database,
  FileText,
  Flame,
  Lock,
  Mail,
  Palette,
  Pause,
  Play,
  Shield,
  ShieldCheck,
  Sparkles,
  Trash2,
  WifiOff,
  X,
} from "lucide-react";
import { getPrivacyLanguage } from "@/components/privacy/privacy-language";
import { mobileAppCopy } from "@/config/mobile-app-copy";
import { mobileApps, mobileAsset, mobileDocumentPath } from "@/config/mobile-apps";
import { SUPPORT_EMAIL } from "@/lib/support";
import { dotShredzillaLandingCopy, type ShredzillaFeatureCard } from "./dotshredzilla-landing-copy";
import styles from "./dotshredzilla-landing.module.css";

type AccentKey = "volt" | "default" | "inferno" | "ocean" | "gold";

const THEME_SWATCHES: { key: AccentKey; color: string }[] = [
  { key: "volt", color: "linear-gradient(135deg, #a6f74d, #34d399)" },
  { key: "default", color: "linear-gradient(135deg, #d8c8ff, #7c5cff)" },
  { key: "inferno", color: "linear-gradient(135deg, #ff8c42, #ff4f5e)" },
  { key: "ocean", color: "linear-gradient(135deg, #38bdf8, #0284c7)" },
  { key: "gold", color: "linear-gradient(135deg, #fde047, #f59e0b)" },
];

const DEMO_ICONS = [Activity, ShieldCheck, Flame, Lock] as const;
const TRUST_ICONS = [WifiOff, Sparkles, Database, Code2] as const;

export default function DotShredzillaLanding({ locale }: { locale: string }) {
  const language = getPrivacyLanguage(locale);
  const common = mobileAppCopy[language];
  const copy = dotShredzillaLandingCopy[language];
  const app = mobileApps.dotshredzilla;
  const isRtl = language === "ar";

  const [theme, setTheme] = useState<AccentKey>("volt");
  const [isPlaying, setIsPlaying] = useState(true);
  const [lightbox, setLightbox] = useState<ShredzillaFeatureCard | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  const toggleVideo = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      void vid.play();
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const playStoreUrl = `https://play.google.com/store/apps/details?id=${app.packageId}`;
  const resources = [
    { label: common.terms, href: mobileDocumentPath(language, "dotshredzilla", "terms"), icon: FileText },
    { label: common.privacy, href: mobileDocumentPath(language, "dotshredzilla", "privacy"), icon: Shield },
    { label: common.deletion, href: mobileDocumentPath(language, "dotshredzilla", "delete-account"), icon: Trash2 },
    { label: common.support, href: `mailto:${SUPPORT_EMAIL}?subject=${app.name}`, icon: Mail },
  ];

  return (
    <div
      className={styles.page}
      data-theme={theme}
      lang={language}
      dir={isRtl ? "rtl" : "ltr"}
    >
      <nav className={styles.breadcrumb} aria-label={common.catalog}>
        <Link href={`/${language}/product#android-apps`}>{common.catalog}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{app.name}</span>
      </nav>

      {/* 1. Hero */}
      <section className={styles.hero} aria-labelledby="sz-hero-title">
        <div className={styles.heroIntro}>
          <div className={styles.brandRow}>
            <Image src={mobileAsset("dotshredzilla", "icon")} alt="DotShredzilla icon" width={56} height={56} />
            <div>
              <p className={styles.brandTag}>{copy.eyebrow}</p>
              <p className={styles.brandName}>{app.name}</p>
            </div>
          </div>

          <h1 id="sz-hero-title">{copy.headline}</h1>
          <p className={styles.subheadline}>{copy.subheadline}</p>

          <div className={styles.heroActions}>
            <a className={styles.primaryBtn} href={playStoreUrl} target="_blank" rel="noreferrer">
              {copy.installCta}
              <ArrowUpRight size={17} aria-hidden />
            </a>
            <a className={styles.secondaryBtn} href="#live-demo">
              <Play size={16} aria-hidden />
              {copy.demoCta}
            </a>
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
              src={mobileAsset("dotshredzilla", "home")}
              alt="DotShredzilla home screen"
              width={720}
              height={1584}
              sizes="(max-width: 768px) 45vw, 260px"
            />
          </div>
          <div className={`${styles.phoneFrame} ${styles.heroPhoneFront}`}>
            <Image
              src={mobileAsset("dotshredzilla", "heatmap")}
              alt="DotShredzilla muscle heatmap"
              width={720}
              height={1584}
              sizes="(max-width: 768px) 55vw, 300px"
              priority
            />
          </div>
        </div>
      </section>

      {/* 2. Interactive Live Theme Preview Bar */}
      <div className={styles.themeBar}>
        <span className={styles.themeLabel}>
          <Palette size={17} aria-hidden />
          {copy.themeBarLabel}
        </span>
        <div className={styles.themeSwatches} role="group" aria-label={copy.themeBarLabel}>
          {THEME_SWATCHES.map(({ key, color }) => (
            <button
              key={key}
              type="button"
              className={styles.swatchBtn}
              data-active={theme === key}
              onClick={() => setTheme(key)}
            >
              <span className={styles.swatchDot} style={{ background: color }} aria-hidden="true" />
              <span>{copy.themeNames[key]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 3. Live App Video Demo Showcase */}
      <section id="live-demo" className={styles.section} aria-labelledby="demo-title">
        <p className={styles.eyebrow}>{copy.demoEyebrow}</p>
        <h2 id="demo-title">{copy.demoTitle}</h2>
        <p className={styles.sectionSub}>{copy.demoSubtitle}</p>

        <div className={styles.demoGrid}>
          <div className={styles.demoPhoneWrap}>
            <div className={`${styles.phoneFrame} ${styles.demoPhone}`}>
              <video
                ref={videoRef}
                src="/products/dotshredzilla/demo.mp4"
                poster={mobileAsset("dotshredzilla", "home")}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
              />
            </div>
            <button type="button" className={styles.videoToggle} onClick={toggleVideo}>
              {isPlaying ? <Pause size={14} aria-hidden /> : <Play size={14} aria-hidden />}
              <span>{isPlaying ? copy.demoPause : copy.demoPlay}</span>
            </button>
          </div>

          <div className={styles.demoPoints}>
            {copy.demoPoints.map((point, index) => {
              const Icon = DEMO_ICONS[index % DEMO_ICONS.length];
              return (
                <article className={styles.demoCard} key={point.title}>
                  <div className={styles.demoIcon}>
                    <Icon size={19} aria-hidden />
                  </div>
                  <h3>{point.title}</h3>
                  <p>{point.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. 8-Screen Visual Feature Gallery */}
      <section className={styles.section} aria-labelledby="gallery-title">
        <p className={styles.eyebrow}>{copy.galleryEyebrow}</p>
        <h2 id="gallery-title">{copy.galleryTitle}</h2>
        <p className={styles.sectionSub}>{copy.gallerySubtitle}</p>

        <div className={styles.gallery}>
          {copy.features.map((feature, index) => (
            <figure className={styles.featureCard} key={feature.image}>
              <button
                type="button"
                className={styles.featureArtBtn}
                onClick={() => setLightbox(feature)}
                aria-label={`${app.name} · ${feature.title}`}
              >
                <Image
                  src={mobileAsset("dotshredzilla", feature.image)}
                  alt={`${app.name} · ${feature.title}`}
                  width={720}
                  height={1584}
                  sizes="(max-width: 768px) 90vw, 340px"
                />
              </button>
              <figcaption className={styles.featureBody}>
                <div className={styles.featureMeta}>
                  <span className={styles.featureNum}>{String(index + 1).padStart(2, "0")}</span>
                  <span className={feature.badge === "pro" ? styles.badgePro : styles.badgeFree}>
                    {feature.badge === "pro" ? copy.proTag : copy.freeTag}
                  </span>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 5. Honest Free vs Pro Comparison */}
      <section className={styles.section} aria-labelledby="pricing-title">
        <p className={styles.eyebrow}>{copy.pricingEyebrow}</p>
        <h2 id="pricing-title">{copy.pricingTitle}</h2>
        <p className={styles.sectionSub}>{copy.pricingSubtitle}</p>

        <div className={styles.pricingGrid}>
          <div className={styles.planCard}>
            <div className={styles.planHeader}>
              <h3>{copy.freePlanTitle}</h3>
              <span className={styles.planPrice}>{copy.freePlanPrice}</span>
            </div>
            <p className={styles.planSub}>{copy.freePlanSub}</p>
            <ul className={styles.planList}>
              {copy.freePlanItems.map((item) => (
                <li key={item}>
                  <Check size={17} aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.planCardPro}>
            <div className={styles.planHeader}>
              <h3>{copy.proPlanTitle}</h3>
              <span className={styles.planPrice}>{copy.proPlanPrice}</span>
            </div>
            <p className={styles.planSub}>{copy.proPlanSub}</p>
            <ul className={styles.planList}>
              {copy.proPlanItems.map((item) => (
                <li key={item}>
                  <Check size={17} aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className={styles.planNote}>{copy.proPlanNote}</p>
          </div>
        </div>

        {/* 6. Trust & Engineering Strip */}
        <div className={styles.trustGrid}>
          {copy.trustItems.map((item, idx) => {
            const Icon = TRUST_ICONS[idx % TRUST_ICONS.length];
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

      {/* 7. Support, Source & Legal */}
      <section id="app-resources" className={`${styles.section} ${styles.resources}`} aria-labelledby="resources-title">
        <div>
          <p className={styles.eyebrow}>{app.name}</p>
          <h2 id="resources-title">{common.resources}</h2>
          <p className={styles.resourceIntro}>{common.resourceIntro}</p>
          {app.repository && (
            <a
              className={styles.sourceLink}
              href={`https://github.com/${app.repository}`}
              target="_blank"
              rel="noreferrer"
            >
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

      {/* Lightbox Modal for full-size screenshot inspection */}
      {lightbox && (
        <div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={() => setLightbox(null)}
        >
          <div className={styles.lightboxInner} onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className={styles.lightboxClose}
              onClick={() => setLightbox(null)}
              aria-label="Close"
            >
              <X size={18} />
            </button>
            <Image
              src={mobileAsset("dotshredzilla", lightbox.image)}
              alt={`${app.name} · ${lightbox.title}`}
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
