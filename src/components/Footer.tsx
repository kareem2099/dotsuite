"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useSession } from "next-auth/react";
import { useToast } from "@/components/Toast";

const FOOTER_LOCALES = [
  { code: "en", label: "English" },
  { code: "ar", label: "العربية" },
  { code: "fr", label: "Français" },
  { code: "de", label: "Deutsch" },
  { code: "ru", label: "Русский" },
] as const;

export default function Footer() {
  const [email, setEmail] = useState("");
  const params = useParams();
  const locale = (params.locale as string) || "en";
  const { data: session } = useSession();
  const { toast } = useToast();

  const t = useTranslations("Footer");
  const tNav = useTranslations("Navigation");

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    toast.success(t("subscribeSuccess"));
    setEmail("");
  };

  return (
    <footer className="border-t border-(--card-border) bg-(--background)">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href={`/${locale}`} className="text-2xl font-bold text-(--primary)">
              dotsuite
            </Link>
            <p className="mt-4 text-(--text-muted) text-sm leading-relaxed">
              {t("brand")}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">{t("quickLinks")}</h4>
            <ul className="space-y-2 text-sm text-(--text-muted)">
              <li>
                <Link href={`/${locale}`} className="hover:text-(--primary) transition-colors">
                  {tNav("home")}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/product`} className="hover:text-(--primary) transition-colors">
                  {tNav("product")}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/blog`} className="hover:text-(--primary) transition-colors">
                  {locale === "ar" ? "المدونة والأدلة" : "Blog & Guides"}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/compare`} className="hover:text-(--primary) transition-colors">
                  {locale === "ar" ? "المقارنات" : "Comparisons"}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/about`} className="hover:text-(--primary) transition-colors">
                  {tNav("about")}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/contact`} className="hover:text-(--primary) transition-colors">
                  {tNav("contact")}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/privacy`} className="hover:text-(--primary) transition-colors">
                  {t("privacy")}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/terms`} className="hover:text-(--primary) transition-colors">
                  {t("terms")}
                </Link>
              </li>
              {!session && (
                <>
                  <li>
                    <Link href={`/${locale}/login`} className="hover:text-(--primary) transition-colors">
                      {tNav("login")}
                    </Link>
                  </li>
                  <li>
                    <Link href={`/${locale}/register`} className="hover:text-(--primary) transition-colors">
                      {tNav("register")}
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>

          {/* Flagship Tools & Categories (Internal Linking Hub) */}
          <div>
            <h4 className="font-semibold mb-4">
              {locale === "ar" ? "الأدوات والفئات" : "Tools & Categories"}
            </h4>
            <ul className="space-y-2 text-sm text-(--text-muted)">
              <li>
                <Link href={`/${locale}/tools/vscode-extensions`} className="hover:text-(--primary) transition-colors">
                  VS Code Extensions
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/tools/python-linux-tools`} className="hover:text-(--primary) transition-colors">
                  Linux &amp; Python Tools
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/tools/android-apps`} className="hover:text-(--primary) transition-colors">
                  Android Apps
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/tools/ai-developer-tools`} className="hover:text-(--primary) transition-colors">
                  AI &amp; MCP Tools
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/product/dotfetch`} className="hover:text-(--primary) transition-colors">
                  DotFetch (HTTP Client)
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/product/dotshare`} className="hover:text-(--primary) transition-colors">
                  DotShare (MCP Publisher)
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/product/dotmorph`} className="hover:text-(--primary) transition-colors">
                  DotMorph (Linux Converter)
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/product/dotshredzilla`} className="hover:text-(--primary) transition-colors">
                  DotShredzilla (Android)
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="font-semibold mb-4">{t("followUs")}</h4>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://github.com/kareem2099"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 flex items-center justify-center border border-(--card-border) rounded-lg hover:border-(--primary) hover:text-(--primary) transition-colors"
                title="GitHub"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.79-.26.79-.58v-2.23c-3.34.73-4.03-1.42-4.03-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49 1 .11-.78.42-1.31.76-1.6-2.67-.31-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 016 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.19.69.8.58C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/freerave/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 flex items-center justify-center border border-(--card-border) rounded-lg hover:border-(--primary) hover:text-(--primary) transition-colors"
                title="LinkedIn"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a
                href="https://www.tiktok.com/@dotfreerave"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="w-10 h-10 flex items-center justify-center border border-(--card-border) rounded-lg hover:border-(--primary) hover:text-(--primary) transition-colors"
                title="TikTok"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                </svg>
              </a>
              <a
                href="https://x.com/FreeRave2"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
                className="w-10 h-10 flex items-center justify-center border border-(--card-border) rounded-lg hover:border-(--primary) hover:text-(--primary) transition-colors"
                title="X (Twitter)"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/@DotFreeRave"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-10 h-10 flex items-center justify-center border border-(--card-border) rounded-lg hover:border-(--primary) hover:text-(--primary) transition-colors"
                title="YouTube"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a
                href="https://dev.to/freerave"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Dev.to"
                className="w-10 h-10 flex items-center justify-center border border-(--card-border) rounded-lg hover:border-(--primary) hover:text-(--primary) transition-colors"
                title="Dev.to"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7.882 18.275l-.476-1.549H4.48l.476 1.549a.949.949 0 0 1-.674.351l-2.204.308a.488.488 0 0 1-.45-.267.5.5 0 0 1 .27-.593l2.756-.386a.962.962 0 0 1 .823.18l.714.523 1.104-1.263-2.252-1.635a.961.961 0 0 1-.165-1.133.968.968 0 0 1 .752-.439l2.228.313.423-1.549H6.38l-.476-1.549a.949.949 0 0 1 .674-.351l2.204-.308a.488.488 0 0 1 .45.267.5.5 0 0 1-.27.593l-2.756.386a.962.962 0 0 1-.823-.18l-.714-.523-1.104 1.263 2.252 1.635a.961.961 0 0 1 .165 1.133.968.968 0 0 1-.752.439l-2.228-.313-.423 1.549h1.826l.476 1.548a.949.949 0 0 1-.674.351l-2.204.308a.488.488 0 0 1-.45-.267.5.5 0 0 1 .27-.593l2.756-.386a.962.962 0 0 1 .823.18l.714.523 1.104-1.263-2.252-1.635a.961.961 0 0 1-.165-1.133.968.968 0 0 1 .752-.439l2.228.313.423-1.549h-1.826z" />
                </svg>
              </a>
              <a
                href="https://medium.com/@freerave"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Medium"
                className="w-10 h-10 flex items-center justify-center border border-(--card-border) rounded-lg hover:border-(--primary) hover:text-(--primary) transition-colors"
                title="Medium"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61582297589938"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 flex items-center justify-center border border-(--card-border) rounded-lg hover:border-(--primary) hover:text-(--primary) transition-colors"
                title="Facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/dotfreerave/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 flex items-center justify-center border border-(--card-border) rounded-lg hover:border-(--primary) hover:text-(--primary) transition-colors"
                title="Instagram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>
            <div className="mt-4 flex flex-wrap gap-3 text-xs text-(--text-muted)">
              <a href="/rss.xml" className="hover:text-(--primary) transition-colors">
                RSS Feed
              </a>
              <span aria-hidden="true">·</span>
              <a href="/llms.txt" className="hover:text-(--primary) transition-colors">
                llms.txt
              </a>
              <span aria-hidden="true">·</span>
              <a href="/sitemap.xml" className="hover:text-(--primary) transition-colors">
                Sitemap
              </a>
            </div>
          </div>

          {/* Newsletter Form */}
          <div>
            <h4 className="font-semibold mb-4">{t("stayUpdated")}</h4>
            <p className="text-sm text-(--text-muted) mb-4">
              {t("subscribeDesc")}
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("emailPlaceholder")}
                aria-label={t("emailPlaceholder")}
                required
                className="w-full px-4 py-2 bg-(--card-bg) border border-(--card-border) rounded-lg text-sm focus:border-(--primary) focus:outline-none transition-colors"
              />
              <button
                type="submit"
                className="w-full px-4 py-2 bg-(--primary) text-(--background) font-semibold rounded-lg hover:bg-(--primary-hover) transition-colors text-sm"
              >
                {t("subscribe")}
              </button>
            </form>
          </div>
        </div>

        {/* Crawlable Cross-Locale Links & Copyright */}
        <div className="mt-12 pt-8 border-t border-(--card-border) flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-(--text-muted)">
          <p>
            {t("copyright")} {t("allRightsReserved")}
          </p>
          <nav aria-label="Languages" className="flex flex-wrap items-center gap-3 text-xs">
            {FOOTER_LOCALES.map((lang) => (
              <Link
                key={lang.code}
                href={`/${lang.code}`}
                hrefLang={lang.code}
                lang={lang.code}
                className={
                  locale === lang.code
                    ? "text-(--primary) font-semibold"
                    : "hover:text-(--primary) transition-colors"
                }
              >
                {lang.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
