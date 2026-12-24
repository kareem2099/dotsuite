import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, FileText, Mail, Shield, Trash2 } from "lucide-react";
import { getPrivacyLanguage } from "@/components/privacy/privacy-language";
import { appPrivacySummary } from "@/components/privacy/AppPrivacy";
import { mobileAppCopy } from "@/config/mobile-app-copy";
import { mobileApps, mobileAsset, mobileDocumentPath, mobileProductPath, type MobileAppId } from "@/config/mobile-apps";
import { getFreeToolForProduct } from "@/config/free-tools";
import { SUPPORT_EMAIL } from "@/lib/support";
import JsonLd from "@/components/JsonLd";
import {
  SITE_URL,
  TWITTER_HANDLE,
  LOCALIZED_HOME_LABEL,
  LOCALIZED_PRODUCTS_LABEL,
  buildAlternates,
  buildOgImageUrl,
  buildMobileApplicationSchema,
  buildBreadcrumbSchema,
  fitMetaDescription,
} from "@/lib/seo";
import styles from "./mobile.module.css";

export function mobileProductMetadata(appId: MobileAppId, locale: string): Metadata {
  const language = getPrivacyLanguage(locale);
  const app = mobileApps[appId];
  const { category, intro: fullIntro } = mobileAppCopy[language].apps[appId];
  const intro = fitMetaDescription(fullIntro);
  const title = `${app.name} — ${category}`;
  const pathWithoutLocale = mobileProductPath("", appId);
  const fullUrl = `${SITE_URL}${mobileProductPath(language, appId)}`;
  const ogImageUrl = buildOgImageUrl({
    title: app.name,
    subtitle: intro,
    category: "android",
    brand: "dotsuite.dev",
    locale: language,
  });

  return {
    title,
    description: intro,
    keywords: [
      app.name,
      `${app.name} Android`,
      `${app.name} download`,
      category,
      "Android app",
      "offline Android app",
      "dotsuite",
    ],
    alternates: buildAlternates(language, pathWithoutLocale),
    openGraph: {
      type: "website",
      title: `${title} | dotsuite`,
      description: intro,
      url: fullUrl,
      siteName: "dotsuite",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${app.name} — ${category}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | dotsuite`,
      description: intro,
      creator: TWITTER_HANDLE,
      site: TWITTER_HANDLE,
      images: [ogImageUrl],
    },
  };
}

const PRIVACY_SUMMARY_TITLE: Record<string, string> = {
  en: "Privacy at a glance",
  ar: "الخصوصية باختصار",
  de: "Datenschutz auf einen Blick",
  fr: "La confidentialité en bref",
  ru: "Конфиденциальность вкратце",
};

export default function MobileProduct({ appId, locale }: { appId: MobileAppId; locale: string }) {
  const language = getPrivacyLanguage(locale);
  const t = mobileAppCopy[language];
  const app = mobileApps[appId];
  const copy = t.apps[appId];
  const desktopLabel = language === "ar" ? "نسخة Linux بلغة Python" : "Linux · Python";
  const companionTool = getFreeToolForProduct(appId);
  const privacy = appPrivacySummary(appId, language);
  const privacyTitle = PRIVACY_SUMMARY_TITLE[language];
  const resources = [
    { label: t.terms, href: mobileDocumentPath(language, appId, "terms"), icon: FileText },
    { label: t.privacy, href: mobileDocumentPath(language, appId, "privacy"), icon: Shield },
    { label: t.deletion, href: mobileDocumentPath(language, appId, "delete-account"), icon: Trash2 },
    ...(companionTool
      ? [{ label: companionTool.shortName[language] ?? companionTool.shortName.en, href: `/${language}/free-tools/${companionTool.slug}`, icon: ArrowUpRight }]
      : []),
    { label: t.support, href: `mailto:${SUPPORT_EMAIL}?subject=${app.name}`, icon: Mail },
  ];

  const appSchema = buildMobileApplicationSchema(appId, language);
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: LOCALIZED_HOME_LABEL[language], url: `${SITE_URL}/${language}` },
    { name: LOCALIZED_PRODUCTS_LABEL[language], url: `${SITE_URL}/${language}/product` },
    { name: app.name, url: `${SITE_URL}${mobileProductPath(language, appId)}` },
  ]);

  return (
    <div className={styles.page} data-app={appId} lang={language} dir={language === "ar" ? "rtl" : "ltr"}>
      <JsonLd data={[appSchema, breadcrumbSchema]} />

      <nav className={styles.breadcrumb} aria-label={t.catalog}>
        <Link href={`/${language}/product#android-apps`}>{t.catalog}</Link>
        <span aria-hidden="true">/</span><span aria-current="page">{app.name}</span>
      </nav>
      <section className={styles.hero} aria-labelledby="app-title">
        <div className={styles.intro}>
          <div className={styles.brand}>
            <Image src={mobileAsset(appId, "icon")} alt={`${app.name} icon`} width={58} height={58} />
            <p>DotSuite / Android</p>
          </div>
          <h1 id="app-title">{app.name}</h1>
          <p className={styles.headline}>{copy.headline}</p>
          <p className={styles.description}>{copy.intro}</p>
          <div className={styles.actions}>
            {app.packageId ? <a className={styles.primary} href={`https://play.google.com/store/apps/details?id=${app.packageId}`}>{t.install}<ArrowUpRight size={17} aria-hidden /></a> : appId === "dotghostboard" ? <Link className={styles.primary} href={`/${language}/product/dotghostboard`}>{desktopLabel}<ArrowUpRight size={17} aria-hidden /></Link> : <span className={styles.soon}>{t.comingSoon}</span>}
            <a className={styles.secondary} href="#app-resources">{t.resources}<ArrowDown size={16} aria-hidden /></a>
          </div>
        </div>
        <div className={styles.stage} aria-hidden="true">
          <div className={`${styles.phone} ${styles.phoneBehind}`}>
            <Image
              src={mobileAsset(appId, app.screens[1])}
              alt={`${app.name} screenshot`}
              width={720}
              height={1490}
              sizes="(max-width: 768px) 45vw, 260px"
            />
          </div>
          <div className={`${styles.phone} ${styles.phoneFront}`}>
            <Image
              src={mobileAsset(appId, app.screens[0])}
              alt={`${app.name} screenshot`}
              width={720}
              height={1490}
              sizes="(max-width: 768px) 55vw, 300px"
              priority
            />
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="screens-title">
        <p className={styles.eyebrow}>{copy.category}</p>
        <h2 id="screens-title">{t.screenshots}</h2>
        <div className={styles.gallery}>
          {copy.features.map(([title, description], index) => (
            <figure className={styles.feature} key={app.screens[index]}>
              <div className={styles.featureArt}>
                <Image
                  src={mobileAsset(appId, app.screens[index])}
                  alt={`${app.name} · ${title}`}
                  width={720}
                  height={1490}
                  sizes="(max-width: 768px) 90vw, 340px"
                />
              </div>
              <figcaption>
                <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className={styles.section} aria-labelledby="privacy-summary-title">
        <p className={styles.eyebrow}>{app.name}</p>
        <h2 id="privacy-summary-title">{privacyTitle}</h2>
        <p className={styles.resourceIntro}>{privacy.intro}</p>
        <ul className="mt-4 space-y-2 list-disc ps-5 text-(--text-muted)">
          {privacy.headings.map((heading) => (
            <li key={heading}>{heading}</li>
          ))}
        </ul>
        <Link className={styles.source} href={mobileDocumentPath(language, appId, "privacy")}>
          {t.privacy}
          <ArrowUpRight size={16} aria-hidden />
        </Link>
      </section>

      <section id="app-resources" className={`${styles.section} ${styles.resources}`} aria-labelledby="resources-title">
        <div>
          <p className={styles.eyebrow}>{app.name}</p>
          <h2 id="resources-title">{t.resources}</h2>
          <p className={styles.resourceIntro}>{t.resourceIntro}</p>
          {app.repository && <a className={styles.source} href={`https://github.com/${app.repository}`}>{t.source}<ArrowUpRight size={16} aria-hidden /></a>}
        </div>
        <ul className={styles.resourceLinks}>
          {resources.map(({ label, href, icon: Icon }) => (
            <li key={href}>
              {href.startsWith("mailto:") ? (
                <a href={href}><Icon size={19} aria-hidden /><span>{label}<small dir="ltr">{SUPPORT_EMAIL}</small></span><ArrowUpRight size={16} aria-hidden /></a>
              ) : (
                <Link href={href}><Icon size={19} aria-hidden /><span>{label}</span><ArrowUpRight size={16} aria-hidden /></Link>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
