import PrivacyArticle from "./PrivacyArticle";
import type { Metadata } from "next";
import { buildOgImageUrl, fitMetaDescription, TWITTER_HANDLE } from "@/lib/seo";
import AppLegalNav from "@/components/mobile/AppLegalNav";
import { mobileApps, mobileDocumentPath } from "@/config/mobile-apps";
import { dotReminderTermsLabels } from "@/lib/dotreminder-terms";
import { dotShredzillaTermsLabels } from "@/lib/dotshredzilla-terms";
import DeletionRequest from "./DeletionRequest";
import { deletionRequestCopy } from "./deletion-request-copy";
import { dotGhostBoardDeletionCopy, dotGhostBoardPolicyCopy } from "./dotghostboard-privacy-copy";
import { dotGlideDeletionCopy, dotGlidePolicyCopy } from "./dotglide-privacy-copy";
import { dotShredzillaDeletionCopy, dotShredzillaPolicyCopy } from "./dotshredzilla-privacy-copy";
import { dotZizoDeletionCopy, dotZizoPolicyCopy } from "./dotzizo-privacy-copy";
import { getPrivacyLanguage, privacyLanguages } from "./privacy-language";
import { privacyPolicyCopy } from "./privacy-policy-copy";
import { dotGhostBoardTermsLabels } from "@/lib/dotghostboard-terms";
import { dotGlideTermsLabels } from "@/lib/dotglide-terms";
import { dotZizoTermsLabels } from "@/lib/dotzizo-terms";

export type PrivacyDocument = "privacy" | "delete-account";

const googlePrivacy = { href: "https://policies.google.com/privacy", label: "Google / Firebase / AdMob" };
const appCopy = {
  dotreminder: {
    policy: privacyPolicyCopy,
    deletion: deletionRequestCopy,
    labels: dotReminderTermsLabels,
    providers: [
      googlePrivacy,
      { href: "https://ai.google.dev/gemini-api/terms", label: "Gemini API" },
      { href: "https://www.facebook.com/privacy/policy/", label: "Facebook" },
    ],
  },
  dotshredzilla: {
    policy: dotShredzillaPolicyCopy,
    deletion: dotShredzillaDeletionCopy,
    labels: dotShredzillaTermsLabels,
    providers: [
      googlePrivacy,
      { href: "https://resend.com/legal/privacy-policy", label: "Resend (Support Email Alerts)" },
    ],
  },
  dotglide: {
    policy: dotGlidePolicyCopy,
    deletion: dotGlideDeletionCopy,
    labels: dotGlideTermsLabels,
    providers: [
      { href: "https://github.com/kareem2099/Glide", label: "GitHub (Apache 2.0 Source)" },
      { href: "https://play.google.com/about/play-terms/", label: "Google Play" },
    ],
  },
  dotghostboard: {
    policy: dotGhostBoardPolicyCopy,
    deletion: dotGhostBoardDeletionCopy,
    labels: dotGhostBoardTermsLabels,
    providers: [
      { href: "https://github.com/kareem2099/DotGhostBoard", label: "DotGhostBoard Linux (GitHub)" },
      { href: "https://play.google.com/about/play-terms/", label: "Google Play" },
    ],
  },
  dotzizo: {
    policy: dotZizoPolicyCopy,
    deletion: dotZizoDeletionCopy,
    labels: dotZizoTermsLabels,
    providers: [
      { href: "https://policies.google.com/privacy", label: "Google" },
      { href: "https://play.google.com/about/play-terms/", label: "Google Play" },
    ],
  },
};

function getCopy(app: keyof typeof appCopy, locale: string, document: PrivacyDocument) {
  const language = getPrivacyLanguage(locale);
  const copy = appCopy[app];
  const policy = copy.policy[language];
  const deletion = copy.deletion[language];
  const labels = copy.labels[language];
  const title = document === "privacy" ? `${mobileApps[app].name} · ${labels.privacy}` : deletion.title;
  return { language, policy, deletion, labels, title, providers: copy.providers };
}

// A short, localized summary of an app's privacy policy for its product page
export function appPrivacySummary(app: keyof typeof appCopy, locale: string) {
  const { policy } = getCopy(app, locale, "privacy");
  return { intro: policy.intro, headings: policy.sections.map((section) => section[0]) };
}

export function appPrivacyMetadata(app: keyof typeof appCopy, locale: string, document: PrivacyDocument): Metadata {
  const { language, policy, deletion, title } = getCopy(app, locale, document);
  const description = fitMetaDescription(document === "privacy" ? policy.intro : deletion.intro);
  const path = mobileDocumentPath(language, app, document);
  const ogImage = buildOgImageUrl({ title, subtitle: description, category: "android", brand: "dotsuite.dev", locale: language });
  return {
    title, description,
    alternates: {
      canonical: path,
      languages: {
        ...Object.fromEntries(privacyLanguages.map(other => [other, mobileDocumentPath(other, app, document)])),
        "x-default": mobileDocumentPath("en", app, document),
      },
    },
    openGraph: { type: "article", title, description, url: path, images: [{ url: ogImage, width: 1200, height: 630, alt: title }] },
    twitter: { card: "summary_large_image", title, description, creator: TWITTER_HANDLE, site: TWITTER_HANDLE, images: [ogImage] },
  };
}

export default function AppPrivacy({ app, locale, document }: { app: keyof typeof appCopy; locale: string; document: PrivacyDocument }) {
  const { language, policy, deletion, labels, title, providers } = getCopy(app, locale, document);
  return (
    <div lang={language} dir={language === "ar" ? "rtl" : "ltr"} className="max-w-4xl mx-auto px-5 sm:px-6 py-12 sm:py-16">
      <p className="text-xs uppercase tracking-widest text-(--primary) font-semibold mb-3">DotSuite · Android</p>
      <AppLegalNav app={app} language={language} document={document} languagesLabel={labels.languages} />
      {document === "privacy" ? (
        <PrivacyArticle app={app} title={title} intro={policy.intro} updated={policy.updated} sections={policy.sections} />
      ) : <DeletionRequest appId={app} copy={deletion} />}
      <section className="mt-6 rounded-2xl border border-(--card-border) bg-(--card-bg) p-5 sm:p-8">
        <h2 className="font-semibold mb-3">{policy.linksTitle}</h2>
        <ul className="flex flex-wrap gap-x-5 gap-y-3 text-(--primary) underline underline-offset-4">
          {providers.map(link => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}
        </ul>
      </section>
    </div>
  );
}
