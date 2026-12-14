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
                <Link href={`/${locale}/free-tools`} className="hover:text-(--primary) transition-colors">
                  {locale === "ar" ? "أدوات مجانية أونلاين" : "Free Online Tools"}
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
                <Link href={`/${locale}/pricing`} className="hover:text-(--primary) transition-colors">
                  {t("pricing")}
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
              <li>
                <Link href={`/${locale}/refund-policy`} className="hover:text-(--primary) transition-colors">
                  {t("refundPolicy")}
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
              {locale === "ar"
                ? "الأدوات والفئات"
                : locale === "fr"
                ? "Outils et catégories"
                : locale === "de"
                ? "Tools & Kategorien"
                : locale === "ru"
                ? "Инструменты и категории"
                : "Tools & Categories"}
            </h4>
            <ul className="space-y-2 text-sm text-(--text-muted)">
              <li>
                <Link href={`/${locale}/tools/vscode-extensions`} className="hover:text-(--primary) transition-colors">
                  {locale === "ar" ? "إضافات VS Code" : locale === "fr" ? "Extensions VS Code" : locale === "de" ? "VS Code-Erweiterungen" : locale === "ru" ? "Расширения VS Code" : "VS Code Extensions"}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/tools/python-linux-tools`} className="hover:text-(--primary) transition-colors">
                  {locale === "ar" ? "أدوات لينكس و Python" : locale === "fr" ? "Outils Linux & Python" : locale === "de" ? "Linux- & Python-Tools" : locale === "ru" ? "Утилиты Linux и Python" : "Linux & Python Tools"}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/tools/android-apps`} className="hover:text-(--primary) transition-colors">
                  {locale === "ar" ? "تطبيقات أندرويد" : locale === "fr" ? "Applications Android" : locale === "de" ? "Android-Apps" : locale === "ru" ? "Приложения Android" : "Android Apps"}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/tools/ai-developer-tools`} className="hover:text-(--primary) transition-colors">
                  {locale === "ar" ? "أدوات الذكاء الاصطناعي و MCP" : locale === "fr" ? "Outils IA & MCP" : locale === "de" ? "KI- & MCP-Tools" : locale === "ru" ? "ИИ и MCP-инструменты" : "AI & MCP Tools"}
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
                href="https://bsky.app/profile/freerave.bsky.social"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Bluesky"
                className="w-10 h-10 flex items-center justify-center border border-(--card-border) rounded-lg hover:border-(--primary) hover:text-(--primary) transition-colors"
                title="Bluesky"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5.202 2.857C7.954 4.922 10.913 9.11 12 11.358c1.087-2.247 4.046-6.436 6.798-8.501C20.783 1.366 24 .213 24 3.883c0 .732-.42 6.156-.667 7.037-.856 3.061-3.978 3.842-6.755 3.37 4.854.826 6.089 3.562 3.422 6.299-5.065 5.196-7.28-1.304-7.847-2.97-.104-.305-.152-.448-.153-.327 0-.121-.05.022-.153.327-.568 1.666-2.782 8.166-7.847 2.97-2.667-2.737-1.432-5.473 3.422-6.3-2.777.473-5.899-.308-6.755-3.369C.42 10.04 0 4.615 0 3.883c0-3.67 3.217-2.517 5.202-1.026" />
                </svg>
              </a>
              <a
                href="https://mastodon.social/@FreeRave"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mastodon"
                className="w-10 h-10 flex items-center justify-center border border-(--card-border) rounded-lg hover:border-(--primary) hover:text-(--primary) transition-colors"
                title="Mastodon"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23.268 5.313c-.35-2.578-2.617-4.61-5.304-5.004C17.51.242 15.792 0 11.813 0h-.03c-3.98 0-4.835.242-5.288.309C3.882.692 1.496 2.518.917 5.127.64 6.412.61 7.837.661 9.143c.074 1.874.088 3.745.26 5.611.118 1.24.325 2.47.62 3.68.55 2.237 2.777 4.098 4.96 4.857 2.336.792 4.849.923 7.256.38.265-.061.527-.132.786-.213.585-.184 1.27-.39 1.774-.753a.057.057 0 0 0 .023-.043v-1.809a.052.052 0 0 0-.02-.041.053.053 0 0 0-.046-.01 20.282 20.282 0 0 1-4.709.545c-2.73 0-3.463-1.284-3.674-1.818a5.593 5.593 0 0 1-.319-1.433.053.053 0 0 1 .066-.054c1.517.363 3.072.546 4.632.546.376 0 .75 0 1.125-.01 1.57-.044 3.224-.124 4.768-.422.038-.008.077-.015.11-.024 2.435-.464 4.753-1.92 4.989-5.604.008-.145.03-1.52.03-1.67.002-.512.167-3.63-.024-5.545zm-3.748 9.195h-2.561V8.29c0-1.309-.55-1.976-1.67-1.976-1.23 0-1.846.79-1.846 2.35v3.403h-2.546V8.663c0-1.56-.617-2.35-1.848-2.35-1.112 0-1.668.668-1.67 1.977v6.218H4.822V8.102c0-1.31.337-2.35 1.011-3.12.696-.77 1.608-1.164 2.74-1.164 1.311 0 2.302.5 2.962 1.498l.638 1.06.638-1.06c.66-.999 1.65-1.498 2.96-1.498 1.13 0 2.043.395 2.74 1.164.675.77 1.012 1.81 1.012 3.12z" />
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
                  <path d="M7.42 10.05c-.18-.16-.46-.23-.84-.23H6l.02 2.44.04 2.45.56-.02c.41 0 .63-.07.83-.26.24-.24.26-.36.26-2.2 0-1.91-.02-1.96-.29-2.18zM0 4.94v14.12h24V4.94H0zM8.56 15.3c-.44.58-1.06.77-2.53.77H4.71V8.53h1.4c1.67 0 2.16.18 2.6.9.27.43.29.6.32 2.57.05 2.23-.02 2.73-.47 3.3zm5.09-5.47h-2.47v1.77h1.52v1.28l-.72.04-.75.03v1.77l1.22.03 1.2.04v1.28h-1.6c-1.53 0-1.6-.01-1.87-.3l-.3-.28v-3.16c0-3.02.01-3.18.25-3.48.23-.31.25-.31 1.88-.31h1.64v1.29zm4.68 5.45c-.17.43-.64.79-1 .79-.18 0-.45-.15-.67-.39-.32-.32-.45-.63-.82-2.08l-.9-3.39-.45-1.67h.76c.4 0 .75.02.75.05 0 .06 1.16 4.54 1.26 4.83.04.15.32-.7.73-2.3l.66-2.52.74-.04c.4-.02.73 0 .73.04 0 .14-1.67 6.38-1.8 6.68z" />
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
              <a
                href="https://freerave.dev"
                target="_blank"
                rel="noopener"
                className="hover:text-(--primary) transition-colors"
              >
                freerave.dev
              </a>
              <span aria-hidden="true">·</span>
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
