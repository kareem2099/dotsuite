import type { Metadata, Viewport } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";
import { ToastProvider } from "@/components/Toast";
import { ConfirmProvider } from "@/components/ConfirmModal";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";
import JsonLd from "@/components/JsonLd";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import localFont from "next/font/local";
import {
  SITE_URL,
  SITE_NAME,
  TWITTER_HANDLE,
  TOTAL_PRODUCTS_COUNT,
  normalizeLocale,
  getOgLocale,
  getAlternateOgLocales,
  buildOgImageUrl,
  buildOrganizationSchema,
  buildWebSiteSchema,
} from "@/lib/seo";

const inter = localFont({
  src: "../fonts/InterVariable.woff2",
  weight: "100 900",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#10b981" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);

  const titles: Record<string, string> = {
    en: "dotsuite — VS Code Extensions, Linux Tools & Android Apps",
    ar: "dotsuite — إضافات VS Code وأدوات لينكس وتطبيقات أندرويد",
    fr: "dotsuite — Extensions VS Code, Outils Linux & Apps Android",
    de: "dotsuite — VS Code-Erweiterungen, Linux-Tools & Android-Apps",
    ru: "dotsuite — Расширения VS Code, инструменты Linux и приложения Android",
  };

  const descriptions: Record<string, string> = {
    en: `dotsuite builds ${TOTAL_PRODUCTS_COUNT}+ open-source VS Code extensions, Python & Linux utilities, and offline-first Android apps trusted by 13,000+ developers worldwide.`,
    ar: `dotsuite تبني أكثر من ${TOTAL_PRODUCTS_COUNT} إضافة VS Code وأدوات Python ولينكس وتطبيقات أندرويد مفتوحة المصدر وموثوقة من أكثر من 13,000 مطور حول العالم.`,
    fr: `dotsuite crée plus de ${TOTAL_PRODUCTS_COUNT} extensions VS Code, outils Python & Linux et applications Android open source utilisés par plus de 13 000 développeurs.`,
    de: `dotsuite entwickelt über ${TOTAL_PRODUCTS_COUNT} Open-Source VS Code-Erweiterungen, Python- & Linux-Tools sowie Offline-first Android-Apps für über 13.000 Entwickler.`,
    ru: `dotsuite создаёт более ${TOTAL_PRODUCTS_COUNT} расширений VS Code, утилит Python и Linux и Android-приложений с открытым исходным кодом для 13 000+ разработчиков.`,
  };

  const title = titles[locale] ?? titles.en;
  const description = descriptions[locale] ?? descriptions.en;
  const defaultOgImage = buildOgImageUrl({
    title: SITE_NAME,
    subtitle: "VS Code Extensions, Linux Tools & Android Apps",
    brand: "dotsuite.dev",
    locale: "en",
  });

  const verificationOther: Record<string, string> = {};
  if (process.env.BING_SITE_VERIFICATION) {
    verificationOther["msvalidate.01"] = process.env.BING_SITE_VERIFICATION;
  }

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: title,
      template: `%s | ${SITE_NAME}`,
    },
    description,
    applicationName: SITE_NAME,
    keywords: [
      "VS Code extensions",
      "developer tools",
      "developer productivity",
      "Linux file converter",
      "Python developer tools",
      "MCP server",
      "offline Android apps",
      "dotsuite",
      "DotFetch",
      "DotShare",
      "DotMorph",
      "DotAegis",
      "DotGhostBoard",
      "DotShredzilla",
      "open source developer tools",
    ],
    authors: [{ name: "Kareem (FreeRave)", url: "https://github.com/kareem2099" }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    category: "Software",
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    appleWebApp: {
      capable: true,
      title: SITE_NAME,
      statusBarStyle: "black-translucent",
    },
    openGraph: {
      type: "website",
      locale: getOgLocale(locale),
      alternateLocale: getAlternateOgLocales(locale),
      siteName: SITE_NAME,
      title,
      description,
      images: [
        {
          url: defaultOgImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: TWITTER_HANDLE,
      site: TWITTER_HANDLE,
      images: [defaultOgImage],
    },
    alternates: {
      types: {
        "application/rss+xml": `${SITE_URL}/rss.xml`,
      },
    },
    manifest: "/manifest.json",
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    verification: {
      ...(process.env.GOOGLE_SITE_VERIFICATION
        ? { google: process.env.GOOGLE_SITE_VERIFICATION }
        : {}),
      ...(process.env.YANDEX_VERIFICATION
        ? { yandex: process.env.YANDEX_VERIFICATION }
        : {}),
      ...(Object.keys(verificationOther).length ? { other: verificationOther } : {}),
    },
    other: {
      "mobile-web-app-capable": "yes",
      "msapplication-TileColor": "#0a0a0a",
    },
  };
}

// ─── Root Layout ──────────────────────────────────────────────────────────────

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const messages = await getMessages();

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} suppressHydrationWarning>
      <body className={`${inter.className} antialiased min-h-screen flex flex-col`}>
        {/* Organization + WebSite JSON-LD in initial SSR HTML */}
        <JsonLd data={[buildOrganizationSchema(), buildWebSiteSchema(locale)]} />

        <NextIntlClientProvider messages={messages}>
          <Providers>
            <ToastProvider>
              <ConfirmProvider>
                <ServiceWorkerRegister />
                <Analytics />
                <SpeedInsights />
                <a
                  href="#main-content"
                  className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:px-4 focus:py-2 focus:bg-(--primary) focus:text-(--background) focus:rounded-lg focus:font-semibold focus:shadow-lg"
                >
                  Skip to main content
                </a>
                <Header />
                <main id="main-content" className="pt-20 flex-1">
                  {children}
                </main>
                <Footer />
              </ConfirmProvider>
            </ToastProvider>
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
