// General legal pages, English. This version applies if a translation differs.
// Markdown (GitHub flavour). {locale} in links becomes the reader's language.
import type { LegalTexts } from "./types";

const en: LegalTexts = {
  updated: "Last updated: 11 December 2026",
  translationNote: "",
  languages: "Languages",
  pricingLabel: "Pricing",
  terms: {
    title: "Terms of Service",
    description: "The terms for your DotSuite account, paid plans, payments through our reseller (Lemon Squeezy, moving to Paddle), acceptable use and liability.",
    body: `
By creating a DotSuite account, buying a DotSuite plan, or using any DotSuite service, you agree to these Terms. If you do not agree, do not use the services.

## 1. Who we are

DotSuite is provided by Kareem Ehab, an individual based in Egypt ("DotSuite", "we", "us"). Contact: [support@dotsuite.dev](mailto:support@dotsuite.dev).

## 2. What these Terms cover

These Terms cover dotsuite.dev, your DotSuite account, and every DotSuite product and service: VS Code extensions (such as DotShare), desktop and Python tools (such as DotScramble), the DotShare CLI and MCP server, Android apps, and the cloud services behind them (account, licences, scheduling, media storage).

Some products have additional terms, linked from the product's page and listed in section 15. Those terms apply on top of these Terms for that product, and win only on matters specific to that product. Payments, subscriptions and refunds for anything bought on dotsuite.dev are always governed by these Terms and the [Refund Policy](/{locale}/refund-policy). Purchases made through Google Play follow Google Play's terms instead (section 6).

## 3. Your account

- Give accurate information and keep it up to date.
- Keep your credentials private. You are responsible for activity on your account.
- Tell us at once if you suspect unauthorised use.
- You must have the legal capacity to accept these Terms. Where the law requires a parent's or guardian's permission, get it first.

## 4. Paid plans and pricing

Current plans and prices are listed on the [Pricing page](/{locale}/pricing). Prices are shown before you pay; taxes are calculated at checkout.

| Plan type | How it works |
| --- | --- |
| Subscription (monthly or yearly) | Renews automatically at the end of each period until you cancel. |
| Fixed term (one month or one year) | One payment for one month or one year of the named product. It does not renew. |

- A plan unlocks only the product it is bought for. A DotShare plan does not unlock DotScramble, and the reverse.
- DotScramble licences can be active on up to 2 computers at a time.
- DotShare plans include a monthly X budget and daily limits for X posts, as described in the [DotShare privacy policy](/{locale}/dotshare/privacy). The budget resets on the 1st of each month (UTC) and has no cash value.
- We may change prices. Changes never affect a period you have already paid for, and existing subscribers get at least 30 days' notice before a new price applies to their renewal.

## 5. Payments through our reseller

Our order process is currently conducted by our online reseller Lemon Squeezy (lemonsqueezy.com), which is the Merchant of Record for our orders. We are moving our sales to Paddle.com: orders placed through a Paddle checkout are conducted by Paddle.com, which is the Merchant of Record for those orders. The checkout and your receipt show which reseller handles your order. That reseller provides all customer service inquiries and handles returns, processes your payment, charges and remits sales tax or VAT, and issues your invoice, and its buyer terms apply to the purchase: [Lemon Squeezy's Buyer Terms](https://www.lemonsqueezy.com/buyer-terms) or [Paddle's Buyer Terms](https://www.paddle.com/legal/buyer-terms). DotSuite never receives your full card details.

Lemon Squeezy stops processing payments on 31 March 2027. Everything else in these Terms and the Refund Policy applies the same way, whichever reseller handled your payment.

## 6. Purchases through Google Play

In-app purchases and tips in DotSuite Android apps are processed by Google Play under Google Play's terms. Refunds for them follow Google Play's refund policies and the law that applies to you; you can also contact us.

## 7. Cancelling

You can cancel a subscription at any time from the product's Upgrade page in your dashboard (for example Dashboard → DotShare → Upgrade). Cancelling stops future renewals; you keep access until the end of the period you paid for. Refunds are covered by the [Refund Policy](/{locale}/refund-policy).

## 8. Acceptable use

You are responsible for the content you publish, schedule or store through DotSuite, and for following the terms of the platforms you post to (such as X, LinkedIn, Bluesky, Mastodon, Telegram, Discord and Dev.to). You must not use DotSuite for:

- sexually explicit or adult content;
- promoting or selling illegal drugs or controlled substances;
- illegal gambling, pyramid schemes or financial fraud;
- piracy or infringement of others' intellectual property;
- inciting violence, terrorism, hate speech or discrimination;
- spam, automated mass posting, or abuse of our scheduling or posting infrastructure;
- impersonating a person, organisation or brand in a misleading way;
- malware, phishing, or content designed to harm others;
- collecting or storing other people's personal data without consent;
- circumventing payments, licence checks, budgets or usage limits;
- anything that breaks the law that applies to you or to us.

## 9. Suspension and termination

We may remove content, suspend, or close an account that breaks these Terms. Except for severe violations, we tell you why and give you a chance to respond first. You can appeal within 14 days by emailing support@dotsuite.dev.

If we close an account for a violation, active subscriptions are cancelled and no refund is due for the remaining period, except where the law requires one. If we stop offering a paid product, we refund the unused part of any prepaid period.

## 10. Our commitments

- We protect stored credentials and tokens with AES-256-GCM encryption, and we do not sell your personal data.
- We give at least 14 days' notice of material changes to these Terms.
- We provide reasonable support for account and billing questions at support@dotsuite.dev.

## 11. Your rights

- Cancel a subscription at any time from the product's Upgrade page in your dashboard.
- Delete your account from Dashboard → Settings. Before deleting, the dashboard asks you to cancel every active subscription and to finish any refund request, and lets you request a refund for payments that qualify under the Refund Policy. Deletion then happens right away; see the [Privacy Policy](/{locale}/privacy) for what is removed and what is kept.
- Get a copy of your personal data by emailing support@dotsuite.dev. We send it within 30 days.
- Disconnect a social account stored on DotSuite at any time from the DotShare dashboard → Connected Accounts → Disconnect.

## 12. Open-source software

Some DotSuite products publish their source code under an open-source licence, such as Apache License 2.0. These Terms do not reduce the rights such a licence grants for the published code. Third-party components stay under their own licences.

## 13. Disclaimer and limitation of liability

Nothing in these Terms excludes or limits a consumer right, warranty or liability that cannot lawfully be excluded under the law that applies to you. Outside those rights, the services are provided "as is", and we are not liable for indirect, incidental or consequential damages. Our total liability is limited to the amount you paid us in the 3 months before the claim.

## 14. Governing law and changes

These Terms are governed by the laws of the Arab Republic of Egypt, without affecting mandatory consumer protections of the country where you live. We publish the effective date of every version. Material changes are announced at least 14 days before they take effect; continuing to use the services after that date means you accept them.

## 15. Product-specific terms

- DotShare: [Privacy Policy](/{locale}/dotshare/privacy)
- DotGhostBoard (Android): [Terms](/{locale}/dotghostboard/terms) · [Privacy](/{locale}/dotghostboard/privacy)
- dotglide: [Terms](/{locale}/dotglide/terms) · [Privacy](/{locale}/dotglide/privacy)
- DotReminder: [Terms](/{locale}/dotreminder/terms) · [Privacy](/{locale}/dotreminder/privacy)
- DotShredzilla: [Terms](/{locale}/dotshredzilla/terms) · [Privacy](/{locale}/dotshredzilla/privacy)
- DotZizo: [Terms](/{locale}/dotzizo/terms) · [Privacy](/{locale}/dotzizo/privacy)

## 16. Contact

Questions, appeals and data requests: [support@dotsuite.dev](mailto:support@dotsuite.dev).
`,
  },
  refund: {
    title: "Refund Policy",
    description: "Full refunds for unused plans within 14 days (monthly) or 60 days (yearly), and how used plans are refunded.",
    body: `
If you haven't used a plan, you get all your money back: within 14 days of a monthly payment, or within 60 days of a yearly payment. If you have used it, we deduct what you used, as set out below. This policy applies to every paid plan bought on dotsuite.dev (currently DotShare Pro and Max, and DotScramble Max), subscriptions and fixed-term plans alike.

## 1. How to ask

Use **Request refund** when deleting your account in Dashboard → Settings, or email [support@dotsuite.dev](mailto:support@dotsuite.dev) from the address on your DotSuite account, with the date and amount of the payment or your order number. Refunds can't be requested from the dashboard after an account is deleted. You can also contact the reseller that processed your order (Lemon Squeezy or Paddle) directly through the link in your receipt. We reply within 3 business days.

## 2. What is refunded

| Situation | Refund |
| --- | --- |
| First payment for a product, not used | Full refund: monthly within 14 days, yearly within 60 days |
| First monthly payment, used, within 14 days | The payment minus costs we paid for your use (below) |
| First yearly payment, used, within 60 days | The payment minus each month started since the payment, at the monthly price, minus costs we paid for your use |
| Renewal or later purchase of the same product | Full refund if not used since that payment, within the same 14 or 60 days; no refund once used |
| A refund for the same product in the last 12 months | No further refund for that product for 12 months |
| Charged by mistake (duplicate payment, renewal after you cancelled, billing error) | Full refund, no time limit |
| Account closed for breaking the Terms | No refund, except where the law requires one |
| We stop offering a paid product | Refund of the unused part of the prepaid period |

**Used** means, since the payment: a post published or an X post charged through DotShare's cloud, or any Pro feature used in DotScramble.

**Costs we paid for your use** are charges DotSuite paid to third parties for your activity, such as X's charge for each post published through DotShare. They are shown in your dashboard and deducted at what X actually charged.

Examples: DotShare Pro monthly ($15), used for 10 days with $0.80 of X posts: $14.20 refunded. DotShare Pro yearly ($150), used for 20 days with $0.80 of X posts: $150 − $15 − $0.80 = $134.20 refunded. DotScramble Max yearly ($100), used for 40 days: $100 − 2 × $10 = $80 refunded.

## 3. What happens after a refund

- The reseller that processed your order (Lemon Squeezy or Paddle) returns the money to the original payment method. Banks usually take 5–10 business days to show it.
- Any refund under this policy ends paid access for the refunded period right away. To stop future renewals, also cancel the subscription from your dashboard.
- For DotShare, X posts already published during the refunded period stay published.

## 4. Fair use

The 12-month limit and the deductions are there because each refund of a used plan costs us real money. We may also refuse requests that show other abuse, such as chargebacks after a refund. Your statutory rights are not affected.

## 5. Purchases outside dotsuite.dev

Purchases made in DotSuite Android apps through Google Play follow Google Play's refund policies. Request those refunds from Google Play; you can also contact us.

## 6. Your legal rights

This policy does not limit any right you have under the consumer law of the country where you live, including any right of withdrawal.

## 7. Contact

[support@dotsuite.dev](mailto:support@dotsuite.dev)
`,
  },
  privacy: {
    title: "Privacy Policy",
    description: "What DotSuite collects through dotsuite.dev, your account, paid plans and shared services, and your rights.",
    body: `
This policy explains what DotSuite collects through dotsuite.dev, your DotSuite account, paid plans and the services shared by all products. Each product's own privacy policy adds the details specific to it (section 10).

## 1. Who is responsible

Kareem Ehab, an individual based in Egypt, is responsible for your personal data. Contact: [support@dotsuite.dev](mailto:support@dotsuite.dev).

## 2. What we collect

| Data | When | Why |
| --- | --- | --- |
| Name, email address, password hash, sign-in provider (Google or GitHub) | You create an account or sign in | Run your account and sign you in |
| Plan, subscription status, payment dates, amounts, refunds, payment provider customer and subscription IDs | You buy, renew, cancel or are refunded | Grant the access you paid for and handle refunds |
| DotScramble licence data: anonymous computer ID, computer name, app version, daily counts of Pro use | Pro is activated, then about once a day | Enforce the 2-computer limit, show your devices, answer support and refund questions |
| DotShare cloud data: connected accounts (encrypted tokens), scheduled posts, X budget records | You use DotShare cloud scheduling or X posting | Publish and schedule your posts; see the [DotShare privacy policy](/{locale}/dotshare/privacy) |
| Email delivery records | We send you an email | Investigate emails that do not arrive (section 5) |
| Messages you send us | You contact support | Answer you |
| Basic usage and performance data, without advertising cookies | You visit dotsuite.dev | Keep the website fast and working |

DotScramble processes your photos on your computer. Photos, file names and their metadata never leave your device, and the Free plan sends nothing. With Pro, the computer ID is a one-way hash of the operating system's machine ID, the computer name is the operating system and host name, and the daily counts are only numbers: photos saved with Pro, processed by Batch or cleaned with Pro metadata modes, and AI detection or AI Evasion runs.

## 3. Payments

Our online reseller is the Merchant of Record for purchases on dotsuite.dev: currently Lemon Squeezy, and Paddle.com as we move our sales to it; your receipt shows which one handled your payment. The provider collects your payment details, billing address and tax information directly, under its own privacy policy. DotSuite receives only what it needs to manage your plan: your email, the product and plan, amounts, dates, status, country, and the provider's IDs. DotSuite never receives your full card number. Purchases in Android apps are processed by Google Play.

## 4. Service providers

We share data only with providers that help run DotSuite, and only what each needs:

| Provider | Purpose |
| --- | --- |
| Lemon Squeezy (and Paddle as we move to it) | Payments, tax, invoices, refunds |
| Vercel | Website hosting, privacy-friendly analytics and performance measurement |
| Railway | Hosting of the DotSuite API and its PostgreSQL database |
| Cloudflare | Media storage (R2), receiving email sent to @dotsuite.dev addresses |
| Resend | Sending account and service emails |
| Google, GitHub | Sign-in, if you choose them |
| Social platforms you connect (X, LinkedIn and others) | Publishing the posts you ask us to publish |

We do not sell your personal data and do not use it for advertising.

## 5. Emails

We send emails through Resend and do not track opens or clicks:

| Email | Sent from | What it contains |
| --- | --- | --- |
| Account emails: verification, password reset, welcome, security and billing notices | support@dotsuite.dev | The message itself |
| Failed scheduled post alerts (DotShare) | alerts@dotsuite.dev | The first 80 characters of the post's text with links removed, which platforms failed and why. Never media, links or credentials. At most 5 a day per user. |

For account emails we keep a short delivery record: the type, language and time, whether sending succeeded, the result Resend reports afterwards (delivered, delayed, bounced or marked as spam, with email addresses removed from any bounce reason), and a one-way hash of your address with its domain instead of the address itself. These records are deleted after 90 days, or earlier when you delete your account. Failed-post alerts are marked on the post itself and keep no separate record. Resend keeps its own delivery records under its privacy policy.

## 6. How long we keep data

- **Deleted right away when you delete your account:** your profile, connected social accounts and their tokens, scheduled posts and their images, uploaded media, API keys, DotScramble activations and usage counts, DotShare X budget records, your plan and billing history on DotSuite, and email delivery records.
- **Kept after deletion:** security audit logs, refund requests and records of account bans, for 2 years, to protect the service and handle disputes.
- **Kept by the payment provider:** invoices and transaction records, which Lemon Squeezy or Paddle keeps as Merchant of Record for the period tax law requires.
- **Email delivery records:** 90 days.

## 7. Security

Stored credentials and tokens are encrypted with AES-256-GCM. Access to customer data is limited to DotSuite staff handling your account.

## 8. Your rights

You can access, correct, export or delete your personal data, object to or restrict its use, and withdraw consent where we rely on it. Correct your details in Dashboard → Profile, delete your account in Dashboard → Settings, and email support@dotsuite.dev for a copy of your data or anything else; we answer within 30 days. You can also complain to the data protection authority where you live.

## 9. International transfers

Our providers may process data outside your country. Where the law requires it, transfers use appropriate safeguards such as standard contractual clauses.

## 10. Product privacy policies

DotShare, DotGhostBoard, dotglide, DotReminder, DotShredzilla and DotZizo have their own privacy policies with product-specific details, linked below.

## 11. Changes and contact

We publish the date of every version and announce material changes at least 14 days ahead. Questions: [support@dotsuite.dev](mailto:support@dotsuite.dev).
`,
  },
};

export default en;
