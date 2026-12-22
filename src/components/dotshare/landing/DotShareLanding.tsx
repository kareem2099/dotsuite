import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Bot,
  CalendarClock,
  Check,
  CircleHelp,
  Code2,
  Eye,
  History,
  KeyRound,
  ListChecks,
  Lock,
  Mail,
  PenLine,
  RotateCcw,
  Scale,
  Send,
  Shield,
  ShieldCheck,
  Terminal,
  Wallet,
  Activity,
} from "lucide-react";
import { getPrivacyLanguage } from "@/components/privacy/privacy-language";
import { SUPPORT_EMAIL } from "@/lib/support";
import { LOCALIZED_PRODUCTS_LABEL, normalizeLocale } from "@/lib/seo";
import { DOTSHARE_RELEASE, dotShareLandingCopy } from "./dotshare-landing-copy";
import { DOTSHARE_SHOTS, dotShareShotSrc, type DotShareShotId } from "./screenshots";
import DotSharePricing from "./DotSharePricing";
import InstallTabs, { type InstallTab } from "./InstallTabs";
import styles from "./dotshare-landing.module.css";

// Guides, comparisons and tools about DotShare elsewhere on the site
const LEARN_COPY = {
  en: { title: "Learn more", intro: "Step-by-step guides, an honest comparison and a free tool built on the same counting DotShare uses.",
    skill: "Agent skill guide", library: "Publishing library guide", compare: "DotShare vs Buffer & Typefully", guide: "Publish release notes from Claude Code via MCP", checker: "Free 7-platform post checker" },
  ar: { title: "اقرأ أكثر", intro: "أدلة خطوة بخطوة، ومقارنة صريحة، وأداة مجانية تعدّ الحروف بنفس طريقة DotShare.",
    skill: "دليل الـ agent skill", library: "دليل مكتبة النشر", compare: "DotShare مقابل Buffer وTypefully", guide: "انشر ملاحظات الإصدار من Claude Code عبر MCP", checker: "فاحص البوستات المجاني لـ 7 منصات" },
  de: { title: "Mehr erfahren", intro: "Schritt-für-Schritt-Anleitungen, ein ehrlicher Vergleich und ein kostenloses Tool mit derselben Zählung wie DotShare.",
    skill: "Anleitung zum Agent-Skill", library: "Anleitung zur Publishing-Bibliothek", compare: "DotShare vs. Buffer & Typefully", guide: "Release Notes aus Claude Code per MCP veröffentlichen", checker: "Kostenloser Post-Checker für 7 Plattformen" },
  fr: { title: "En savoir plus", intro: "Des guides pas à pas, une comparaison honnête et un outil gratuit qui compte comme DotShare.",
    skill: "Guide du skill d'agent", library: "Guide de la bibliothèque de publication", compare: "DotShare vs Buffer et Typefully", guide: "Publier des notes de version depuis Claude Code via MCP", checker: "Vérificateur de posts gratuit pour 7 plateformes" },
  ru: { title: "Подробнее", intro: "Пошаговые руководства, честное сравнение и бесплатный инструмент с тем же подсчётом, что и в DotShare.",
    skill: "Руководство по навыку агента", library: "Руководство по библиотеке публикаций", compare: "DotShare против Buffer и Typefully", guide: "Публикация заметок о релизе из Claude Code через MCP", checker: "Бесплатная проверка постов для 7 платформ" },
} as const;

const REPO = "https://github.com/kareem2099/DotShare";
const MARKETPLACE = "https://marketplace.visualstudio.com/items?itemName=freerave.dotshare";
const OPEN_VSX = "https://open-vsx.org/extension/freerave/dotshare";
const NPM = "https://www.npmjs.com/package/dotshare-cli";

// From the "Supported Platforms" table in the DotShare README.
const PLATFORMS: {
  name: string;
  posts: "yes" | "articles";
  threads: boolean;
  images: string;
  scheduling: boolean;
}[] = [
  { name: "X", posts: "yes", threads: true, images: "4", scheduling: true },
  { name: "LinkedIn", posts: "yes", threads: false, images: "1", scheduling: true },
  { name: "Bluesky", posts: "yes", threads: true, images: "4", scheduling: true },
  { name: "Mastodon", posts: "yes", threads: true, images: "4", scheduling: true },
  { name: "Telegram", posts: "yes", threads: false, images: "10", scheduling: true },
  { name: "Discord", posts: "yes", threads: false, images: "10", scheduling: false },
  { name: "Dev.to", posts: "articles", threads: false, images: "cover", scheduling: false },
];

const FLOW_ICONS = [PenLine, Eye, ShieldCheck, Send] as const;
const STEP_ICONS = [PenLine, Eye, ListChecks, RotateCcw] as const;
const TRUST_ICONS = [KeyRound, ShieldCheck, History, Lock] as const;
const CLOUD_ICONS = [CalendarClock, Wallet] as const;
const NEW_ICONS = [Mail, KeyRound, Activity] as const;

function Shot({ id, alt, caption }: { id: DotShareShotId; alt: string; caption: string }) {
  const shot = DOTSHARE_SHOTS[id];
  if (shot.ready) {
    return (
      <figure className={styles.shot}>
        <a href={dotShareShotSrc(id)} target="_blank" rel="noreferrer">
          <Image
            src={dotShareShotSrc(id)}
            alt={alt}
            width={shot.width}
            height={shot.height}
            sizes={`(max-width: 820px) 94vw, ${shot.width}px`}
            style={{ maxWidth: shot.width }}
          />
        </a>
        <figcaption>{caption}</figcaption>
      </figure>
    );
  }
  if (process.env.NODE_ENV === "production") return null;
  return (
    <figure className={styles.shotSlot} dir="ltr" data-shot-slot={id}>
      <strong>Screenshot slot · public/products/dotshare/{id}.webp</strong>
      <span>
        {shot.width}×{shot.height} · {shot.brief}
      </span>
      <span>Set ready: true in components/dotshare/landing/screenshots.ts. Hidden in production until then.</span>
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

export default function DotShareLanding({ locale, version = DOTSHARE_RELEASE.version }: { locale: string; version?: string }) {
  const language = getPrivacyLanguage(locale);
  const copy = dotShareLandingCopy[language];
  const isRtl = language === "ar";

  const installTabs: InstallTab[] = [
    {
      id: "agents",
      label: copy.installTabs.agents,
      commands: [
        "npm install -g dotshare-cli",
        "dotshare-agent setup --client claude",
        "dotshare-agent accounts connect work-linkedin --platform linkedin",
        "dotshare-agent doctor --check-accounts",
      ],
      note: copy.installNotes.agents,
      links: [
        { label: copy.npm, href: NPM },
        { label: copy.docs, href: `${REPO}/blob/master/docs/AGENT_INTEGRATION.md` },
      ],
    },
    {
      id: "vscode",
      label: copy.installTabs.vscode,
      commands: ["code --install-extension freerave.dotshare"],
      note: copy.installNotes.vscode,
      links: [
        { label: copy.marketplace, href: MARKETPLACE },
        { label: copy.openVsx, href: OPEN_VSX },
      ],
    },
    {
      id: "cli",
      label: copy.installTabs.cli,
      commands: [
        "npm install -g dotshare-cli",
        "dotshare-agent drafts create --input draft.json",
        "dotshare-agent drafts preview DRAFT_ID --revision 1",
        "dotshare-agent drafts publish DRAFT_ID --revision 1 --preview-id PREVIEW_ID --request-id my-first-post",
      ],
      note: copy.installNotes.cli,
      links: [{ label: copy.npm, href: NPM }],
    },
  ];

  const learn = LEARN_COPY[language];
  const learnLinks = [
    { label: learn.guide, href: "/en/blog/publish-release-notes-from-ai-agents-with-mcp", icon: BookOpen },
    { label: learn.compare, href: "/en/compare/dotshare-vs-buffer", icon: Scale },
    { label: learn.checker, href: `/${locale}/free-tools/social-post-checker`, icon: Code2 },
    { label: learn.skill, href: `/${locale}/product/dotshare/docs/agent-skill`, icon: BookOpen },
    { label: learn.library, href: `/${locale}/product/dotshare/docs/publishing-library`, icon: BookOpen },
  ];

  const resources = [
    { label: copy.docs, href: `/${locale}/product/dotshare/docs`, icon: BookOpen, external: false },
    { label: copy.changelog, href: `${REPO}/blob/master/CHANGELOG.md`, icon: History, external: true },
    { label: copy.source, href: REPO, icon: Code2, external: true },
    { label: copy.privacy, href: `/${locale}/dotshare/privacy`, icon: Shield, external: false },
    { label: copy.terms, href: `/${locale}/terms`, icon: Scale, external: false },
  ];

  return (
    <div className={styles.page} lang={language} dir={isRtl ? "rtl" : "ltr"}>
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <Link href={`/${locale}/product`}>{LOCALIZED_PRODUCTS_LABEL[normalizeLocale(locale)]}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">DotShare</span>
      </nav>

      {/* Hero */}
      <section className={styles.hero} aria-labelledby="ds-hero-title">
        <div className={styles.heroIntro}>
          <div className={styles.brandRow}>
            <span className={styles.brandIcon}>
              <Image src="/products/dotshare/icon.png" alt="DotShare logo" width={36} height={45} priority />
            </span>
            <div>
              <p className={styles.brandTag}>{copy.eyebrow}</p>
              <p className={styles.brandName}>
                DotShare <span dir="ltr">v{version}</span>
              </p>
            </div>
          </div>

          <h1 id="ds-hero-title">{copy.headline}</h1>
          <p className={styles.subheadline}>{copy.subheadline}</p>

          <div className={styles.heroActions}>
            <a className={styles.primaryBtn} href="#install">
              <Bot size={17} aria-hidden />
              {copy.ctaAgents}
            </a>
            <a className={styles.secondaryBtn} href={MARKETPLACE} target="_blank" rel="noreferrer">
              {copy.ctaVsCode}
              <ArrowUpRight size={16} aria-hidden />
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
          <ul className={styles.flowPlatforms} aria-label={copy.platformsTitle}>
            {PLATFORMS.map((p) => (
              <li key={p.name}>{p.name}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className={styles.section} aria-labelledby="ds-how-title">
        <p className={styles.eyebrow}>{copy.howEyebrow}</p>
        <h2 id="ds-how-title">{copy.howTitle}</h2>
        <p className={styles.sectionSub}>{copy.howSub}</p>
        <div className={styles.steps}>
          {copy.steps.map((step, index) => {
            const Icon = STEP_ICONS[index];
            return (
              <article key={step.title} className={styles.stepCard}>
                <span className={styles.cardIcon}>
                  <Icon size={19} aria-hidden />
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            );
          })}
        </div>
        <Shot id="preview-table" {...copy.previewShot} />
      </section>

      {/* Platforms */}
      <section className={styles.section} aria-labelledby="ds-platforms-title">
        <p className={styles.eyebrow}>{copy.platformsEyebrow}</p>
        <h2 id="ds-platforms-title">{copy.platformsTitle}</h2>
        <p className={styles.sectionSub}>{copy.platformsSub}</p>
        <div className={styles.tableWrap}>
          <table className={styles.platformTable}>
            <thead>
              <tr>
                <th scope="col">{copy.platformCols.platform}</th>
                <th scope="col">{copy.platformCols.posts}</th>
                <th scope="col">{copy.platformCols.threads}</th>
                <th scope="col">{copy.platformCols.images}</th>
                <th scope="col">{copy.platformCols.scheduling}</th>
              </tr>
            </thead>
            <tbody>
              {PLATFORMS.map((p) => (
                <tr key={p.name}>
                  <th scope="row">{p.name}</th>
                  <td>{p.posts === "articles" ? copy.articles : <Mark on />}</td>
                  <td>
                    <Mark on={p.threads} />
                  </td>
                  <td>{p.images === "cover" ? copy.coverUrl : p.images}</td>
                  <td>
                    <Mark on={p.scheduling} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Three ways in */}
      <section className={styles.section} aria-labelledby="ds-ways-title">
        <p className={styles.eyebrow}>{copy.waysEyebrow}</p>
        <h2 id="ds-ways-title">{copy.waysTitle}</h2>
        <p className={styles.sectionSub}>{copy.waysSub}</p>
        <div className={styles.ways}>
          <article className={styles.wayCard}>
            <span className={styles.cardIcon}>
              <Bot size={19} aria-hidden />
            </span>
            <h3>{copy.ways.agent.title}</h3>
            <p>{copy.ways.agent.text}</p>
            <p className={styles.promptLabel}>{copy.agentPromptLabel}</p>
            <blockquote className={styles.prompt} dir="ltr">
              {copy.agentPrompt}
            </blockquote>
          </article>
          <article className={styles.wayCard}>
            <span className={styles.cardIcon}>
              <Terminal size={19} aria-hidden />
            </span>
            <h3>{copy.ways.terminal.title}</h3>
            <p>{copy.ways.terminal.text}</p>
            <Shot id="cli" {...copy.cliShot} />
          </article>
          <article className={styles.wayCard}>
            <span className={styles.cardIcon}>
              <Code2 size={19} aria-hidden />
            </span>
            <h3>{copy.ways.vscode.title}</h3>
            <p>{copy.ways.vscode.text}</p>
            <Shot id="vscode-library" {...copy.vscodeShot} />
          </article>
        </div>
      </section>

      {/* Trust */}
      <section className={styles.section} aria-labelledby="ds-trust-title">
        <p className={styles.eyebrow}>{copy.trustEyebrow}</p>
        <h2 id="ds-trust-title">{copy.trustTitle}</h2>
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

      {/* DotSuite cloud */}
      <section className={styles.section} aria-labelledby="ds-cloud-title">
        <p className={styles.eyebrow}>{copy.cloudEyebrow}</p>
        <h2 id="ds-cloud-title">{copy.cloudTitle}</h2>
        <p className={styles.sectionSub}>{copy.cloudSub}</p>
        <div className={styles.cloudGrid}>
          {copy.cloud.map((item, index) => {
            const Icon = CLOUD_ICONS[index];
            return (
              <article key={item.title} className={styles.cloudCard}>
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

      {/* What's new */}
      <section className={`${styles.section} ${styles.newBand}`} aria-labelledby="ds-new-title">
        <p className={styles.eyebrow}>{copy.newEyebrow}</p>
        <h2 id="ds-new-title">{copy.newTitle}</h2>
        <p className={styles.sectionSub}>{copy.newSub}</p>
        <div className={styles.newGrid}>
          {copy.newItems.map((item, index) => {
            const Icon = NEW_ICONS[index];
            return (
              <article key={item.title} className={styles.newCard}>
                <span className={styles.cardIcon}>
                  <Icon size={19} aria-hidden />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            );
          })}
        </div>
        <div className={styles.shotPair}>
          <Shot id="failure-email" {...copy.emailShot} />
          <Shot id="dashboard-connections" {...copy.dashboardShot} />
        </div>
        <a className={styles.inlineLink} href={`${REPO}/blob/master/CHANGELOG.md`} target="_blank" rel="noreferrer">
          {copy.whatsNewLink}
          <ArrowUpRight size={15} aria-hidden />
        </a>
      </section>

      {/* Pricing */}
      <section id="pricing" className={styles.section} aria-labelledby="ds-pricing-title">
        <p className={styles.eyebrow}>{copy.pricingEyebrow}</p>
        <h2 id="ds-pricing-title">{copy.pricingTitle}</h2>
        <p className={styles.sectionSub}>{copy.pricingSub}</p>
        <DotSharePricing locale={locale} copy={copy} />
        <p className={styles.pricingNote}>{copy.pricingNote}</p>
      </section>

      {/* Install */}
      <section id="install" className={styles.section} aria-labelledby="ds-install-title">
        <p className={styles.eyebrow}>{copy.installEyebrow}</p>
        <h2 id="ds-install-title">{copy.installTitle}</h2>
        <p className={styles.sectionSub}>{copy.installSub}</p>
        <InstallTabs tabs={installTabs} copyLabel={copy.copy} copiedLabel={copy.copied} />
      </section>

      {/* FAQ */}
      <section className={styles.section} aria-labelledby="ds-faq-title">
        <p className={styles.eyebrow}>
          <CircleHelp size={14} aria-hidden /> FAQ
        </p>
        <h2 id="ds-faq-title">{copy.faqTitle}</h2>
        <div className={styles.faq}>
          {copy.faq.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Learn more: guides, comparison, free tool */}
      <section className={`${styles.section} ${styles.resources}`} aria-labelledby="ds-learn-title">
        <div>
          <p className={styles.eyebrow}>DotShare</p>
          <h2 id="ds-learn-title">{learn.title}</h2>
          <p className={styles.resourceIntro}>{learn.intro}</p>
        </div>
        <ul className={styles.resourceLinks}>
          {learnLinks.map(({ label, href, icon: Icon }) => (
            <li key={href}>
              <Link href={href}>
                <Icon size={19} aria-hidden />
                <span>{label}</span>
                <ArrowUpRight size={16} aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Resources */}
      <section className={`${styles.section} ${styles.resources}`} aria-labelledby="ds-resources-title">
        <div>
          <p className={styles.eyebrow}>DotShare</p>
          <h2 id="ds-resources-title">{copy.resourcesTitle}</h2>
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
            <a href={`mailto:${SUPPORT_EMAIL}?subject=DotShare`}>
              <Mail size={19} aria-hidden />
              <span>
                {copy.support}
                <small dir="ltr">{SUPPORT_EMAIL}</small>
              </span>
              <ArrowUpRight size={16} aria-hidden />
            </a>
          </li>
        </ul>
      </section>
    </div>
  );
}
