"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { signOut, useSession } from "next-auth/react";
import { useLocale, useTranslations } from "next-intl";
import { SUPPORT_EMAIL } from "@/lib/support";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

interface LiveSubscription { id: string; product: string | null; tier: string | null; cycle: string | null; status: string; renews_at: string | null }
interface Deduction { reason: "months_used" | "third_party_costs" | string; cents: number; months?: number }
interface RefundablePayment { kind: "order" | "invoice"; id: string; product: string | null; amount_cents: number; refund_cents: number; deductions: Deduction[]; paid_at: string | null; refundable_until: string | null }
interface UnsettledRefund { id: string | null; product: string | null; amount_cents: number; refund_cents?: number; status: string; waiting_for: "review" | "provider" }
interface DeletionStatus { ready: boolean; subscriptions: LiveSubscription[]; refundable_payments: RefundablePayment[]; refund_requests: UnsettledRefund[]; has_password?: boolean }

/** Products whose subscription the dashboard can cancel itself */
const SELF_SERVICE_PRODUCTS = ["dotshare", "dotscramble"];
const PRODUCT_NAMES: Record<string, string> = { dotshare: "DotShare", dotscramble: "DotScramble", dotglide: "dotglide" };

const productName = (product: string | null) => (product && PRODUCT_NAMES[product]) || "DotSuite";
const supportLink = (subject: string) => `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}`;

async function errorOf(res: Response, fallback: string) {
  const data = await res.json().catch(() => ({}));
  return typeof data?.error === "string" ? data.error : fallback;
}

function Spinner() {
  return <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" aria-hidden />;
}

export default function DeleteAccountModal({ isOpen, onClose }: Props) {
  const { data: session } = useSession();
  const t = useTranslations("DeleteAccount");
  const locale = useLocale();
  const [step, setStep] = useState<"settle" | "confirm">("settle");
  const [status, setStatus] = useState<DeletionStatus | null>(null);
  const [loadError, setLoadError] = useState("");
  const [busy, setBusy] = useState<Record<string, boolean>>({});
  const [rowErrors, setRowErrors] = useState<Record<string, string>>({});
  const [input, setInput] = useState("");
  const [password, setPassword] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const userEmail = session?.user?.email ?? "";
  // Accounts made with Google or GitHub may have no password: those confirm with their email only
  const isOAuthUser = status?.has_password === false;
  const isMatch = input === userEmail;
  const isReady = isMatch && (isOAuthUser || password.length > 0);

  const date = (iso: string | null) => (iso ? new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(new Date(iso)) : "");
  const money = (cents: number) => new Intl.NumberFormat(locale, { style: "currency", currency: "USD" }).format(cents / 100);
  const planName = (s: LiveSubscription) => [productName(s.product), s.tier && s.tier[0].toUpperCase() + s.tier.slice(1),
    s.cycle === "monthly" ? t("monthly") : s.cycle === "annually" ? t("yearly") : null].filter(Boolean).join(" · ");
  const deductionText = (d: Deduction) => d.reason === "months_used"
    ? t("deductionMonths", { months: d.months ?? 1, amount: money(d.cents) })
    : d.reason === "third_party_costs" ? t("deductionCosts", { amount: money(d.cents) }) : `−${money(d.cents)}`;

  const loadStatus = useCallback(async () => {
    setLoadError("");
    try {
      const res = await fetch("/api/account/deletion-status", { cache: "no-store" });
      if (!res.ok) throw new Error(await errorOf(res, t("loadError")));
      const next: DeletionStatus = await res.json();
      setStatus(next);
      return next;
    } catch (e) {
      setLoadError(e instanceof Error ? e.message : t("loadError"));
      return null;
    }
  }, [t]);

  const [prevIsOpen, setPrevIsOpen] = useState(isOpen);
  if (isOpen !== prevIsOpen) {
    setPrevIsOpen(isOpen);
    if (isOpen) {
      setStep("settle");
      setStatus(null);
      setBusy({});
      setRowErrors({});
      setInput("");
      setPassword("");
      setError("");
    }
  }

  useEffect(() => {
    if (!isOpen) return;
    loadStatus().then((next) => {
      // Nothing to settle: go straight to the confirmation
      if (next?.ready && !next.subscriptions.length && !next.refundable_payments.length && !next.refund_requests.length) setStep("confirm");
    });
  }, [isOpen, loadStatus]);

  useEffect(() => {
    if (isOpen && step === "confirm") {
      const timer = setTimeout(() => inputRef.current?.focus(), 100);
      return () => clearTimeout(timer);
    }
  }, [isOpen, step]);

  const run = async (key: string, action: () => Promise<void>) => {
    setBusy((b) => ({ ...b, [key]: true }));
    setRowErrors((e) => ({ ...e, [key]: "" }));
    try {
      await action();
      return true;
    } catch (e) {
      setRowErrors((errs) => ({ ...errs, [key]: e instanceof Error ? e.message : t("actionFailed") }));
      return false;
    } finally {
      setBusy((b) => ({ ...b, [key]: false }));
    }
  };

  const cancelOne = async (sub: LiveSubscription) => {
    const res = await fetch("/api/billing/subscription", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ product: sub.product, action: "cancel" }),
    });
    if (!res.ok) throw new Error(await errorOf(res, t("actionFailed")));
  };

  const cancelSubscription = (sub: LiveSubscription) =>
    run(`sub:${sub.id}`, async () => { await cancelOne(sub); await loadStatus(); });

  const cancelAll = async () => {
    setBusy((b) => ({ ...b, all: true }));
    for (const sub of (status?.subscriptions ?? []).filter((s) => SELF_SERVICE_PRODUCTS.includes(s.product ?? ""))) {
      // Stop at the first failure; its row shows what went wrong
      if (!(await run(`sub:${sub.id}`, () => cancelOne(sub)))) break;
    }
    await loadStatus();
    setBusy((b) => ({ ...b, all: false }));
  };

  const requestRefund = (payment: RefundablePayment) =>
    run(`refund:${payment.kind}:${payment.id}`, async () => {
      const res = await fetch("/api/billing/refund-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ payment_kind: payment.kind, payment_id: payment.id, reason: "Requested before deleting the account" }),
      });
      if (!res.ok) throw new Error(await errorOf(res, t("actionFailed")));
      await loadStatus();
    });

  const handleDelete = async () => {
    if (!isReady) return;
    setIsDeleting(true);
    try {
      const res = await fetch("/api/profile", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        // Send password in body — API requires it for credential accounts
        // OAuth accounts send an empty string; API will skip the password check for them
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        await signOut({ callbackUrl: "/" });
        return;
      }
      const message = await errorOf(res, t("errorMessage"));
      if (res.status === 409) {
        // Something changed since the check: show what is still open
        await loadStatus();
        setStep("settle");
      }
      setError(message);
      setIsDeleting(false);
    } catch {
      setError(t("errorMessage"));
      setIsDeleting(false);
    }
  };

  if (!isOpen) return null;

  const anyBusy = Object.values(busy).some(Boolean);
  const selfService = (status?.subscriptions ?? []).filter((s) => SELF_SERVICE_PRODUCTS.includes(s.product ?? ""));

  const rowError = (id: string, subject: string) =>
    rowErrors[id] ? (
      <p className="text-xs text-red-400 mt-2" role="alert">
        {rowErrors[id]}{" "}
        <a href={supportLink(subject)} className="underline">{t("contactSupport")}</a>
      </p>
    ) : null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-lg px-4" role="dialog" aria-modal="true" aria-labelledby="delete-account-title">
        <div className="bg-(--card-bg) border border-red-500/30 rounded-2xl shadow-2xl p-8 max-h-[85vh] overflow-y-auto">
          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-(--danger-bg) border border-(--danger-border) flex items-center justify-center">
              <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div>
              <h2 id="delete-account-title" className="text-lg font-bold text-red-400">{step === "settle" ? t("settleTitle") : t("title")}</h2>
              <p className="text-xs text-(--text-muted)">{t("subtitle")}</p>
            </div>
          </div>

          {step === "settle" ? (
            <>
              {!status && !loadError && (
                <div className="flex items-center gap-3 text-sm text-(--text-muted) py-6" role="status">
                  <Spinner /> {t("checking")}
                </div>
              )}

              {loadError && (
                <div className="p-4 bg-(--danger-bg) border border-(--danger-border) rounded-lg mb-6 text-sm text-red-400" role="alert">
                  <p>{loadError}</p>
                  <div className="flex gap-4 mt-2">
                    <button type="button" onClick={() => { setStatus(null); loadStatus(); }} className="underline">{t("retry")}</button>
                    <a href={supportLink("Delete my DotSuite account")} className="underline">{t("contactSupport")}</a>
                  </div>
                </div>
              )}

              {status && (
                <>
                  <p className="text-sm text-(--text-muted) mb-6">{t("settleIntro")}</p>

                  {status.subscriptions.length > 0 && (
                    <section className="mb-6">
                      <h3 className="text-sm font-semibold mb-1">{t("subscriptionsTitle")}</h3>
                      <p className="text-xs text-(--text-muted) mb-3">{t("subscriptionsHelp")}</p>
                      <ul className="space-y-3">
                        {status.subscriptions.map((sub) => {
                          const key = `sub:${sub.id}`;
                          const canCancel = SELF_SERVICE_PRODUCTS.includes(sub.product ?? "");
                          return (
                            <li key={sub.id} className="p-4 border border-(--card-border) rounded-lg">
                              <div className="flex items-center justify-between gap-3">
                                <div className="text-sm">
                                  <p className="font-medium">{planName(sub)}</p>
                                  {sub.renews_at && <p className="text-xs text-(--text-muted)">{t("renewsOn", { date: date(sub.renews_at) })}</p>}
                                </div>
                                {canCancel ? (
                                  <button
                                    type="button"
                                    onClick={() => cancelSubscription(sub)}
                                    disabled={anyBusy}
                                    className="shrink-0 px-3 py-2 border border-red-500/50 text-red-400 rounded-lg text-xs font-medium hover:bg-(--danger-bg) disabled:opacity-40 flex items-center gap-2"
                                  >
                                    {busy[key] && <Spinner />}
                                    {busy[key] ? t("cancelling") : t("cancelSubscription")}
                                  </button>
                                ) : (
                                  <a href={supportLink(`Cancel subscription ${sub.id}`)} className="shrink-0 px-3 py-2 border border-(--card-border) rounded-lg text-xs">
                                    {t("cancelBySupport")}
                                  </a>
                                )}
                              </div>
                              {rowError(key, `Cancel subscription ${sub.id}`)}
                            </li>
                          );
                        })}
                      </ul>
                      {selfService.length > 1 && (
                        <button
                          type="button"
                          onClick={cancelAll}
                          disabled={anyBusy}
                          className="mt-3 w-full px-4 py-2 border border-red-500/50 text-red-400 rounded-lg text-sm font-medium hover:bg-(--danger-bg) disabled:opacity-40 flex items-center justify-center gap-2"
                        >
                          {busy.all && <Spinner />}
                          {busy.all ? t("cancelling") : t("cancelAll")}
                        </button>
                      )}
                    </section>
                  )}

                  {status.refundable_payments.length > 0 && (
                    <section className="mb-6">
                      <h3 className="text-sm font-semibold mb-1">{t("refundsTitle")}</h3>
                      <p className="text-xs text-(--text-muted) mb-3">{t("refundsHelp")}</p>
                      <ul className="space-y-3">
                        {status.refundable_payments.map((p) => {
                          const key = `refund:${p.kind}:${p.id}`;
                          return (
                            <li key={key} className="p-4 border border-(--card-border) rounded-lg">
                              <div className="flex items-center justify-between gap-3">
                                <div className="text-sm">
                                  <p className="font-medium">{productName(p.product)}</p>
                                  <p className="text-xs text-(--text-muted)">{t("paidOn", { amount: money(p.amount_cents), date: date(p.paid_at) })}</p>
                                  <p className="text-xs text-(--text-muted)">{t("refundableUntil", { date: date(p.refundable_until) })}</p>
                                  {p.deductions.map((d) => (
                                    <p key={d.reason} className="text-xs text-(--text-muted)">{deductionText(d)}</p>
                                  ))}
                                  <p className="text-xs font-medium mt-1">{t("refundAmount", { amount: money(p.refund_cents) })}</p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => requestRefund(p)}
                                  disabled={anyBusy}
                                  className="shrink-0 px-3 py-2 border border-(--card-border) rounded-lg text-xs font-medium hover:border-(--text-muted) disabled:opacity-40 flex items-center gap-2"
                                >
                                  {busy[key] && <Spinner />}
                                  {busy[key] ? t("requesting") : t("requestRefund")}
                                </button>
                              </div>
                              {rowError(key, `Refund for payment ${p.id}`)}
                            </li>
                          );
                        })}
                      </ul>
                    </section>
                  )}

                  {status.refund_requests.length > 0 && (
                    <section className="mb-6">
                      <h3 className="text-sm font-semibold mb-3">{t("requestsTitle")}</h3>
                      <ul className="space-y-3">
                        {status.refund_requests.map((r, i) => (
                          <li key={r.id ?? i} className="p-4 border border-(--card-border) rounded-lg text-sm flex items-center justify-between gap-3">
                            <div>
                              <p className="font-medium">{productName(r.product)} · {money(r.refund_cents ?? r.amount_cents)}</p>
                              <p className="text-xs text-(--text-muted)">{r.waiting_for === "provider" ? t("waitingProvider") : t("waitingReview")}</p>
                            </div>
                            <Spinner />
                          </li>
                        ))}
                      </ul>
                      <button
                        type="button"
                        onClick={() => run("refresh", async () => { await loadStatus(); })}
                        disabled={anyBusy}
                        className="mt-3 text-xs underline disabled:opacity-40"
                      >
                        {t("refresh")}
                      </button>
                    </section>
                  )}

                  <div className={`p-4 rounded-lg mb-6 text-sm ${status.ready ? "border border-green-500/40 text-green-500" : "bg-(--danger-bg) border border-(--danger-border) text-red-400"}`} role="status">
                    {status.ready ? t("settled") : t("blocked")}
                  </div>
                </>
              )}

              {error && <p className="text-sm text-red-400 mb-4" role="alert">{error}</p>}

              <div className="flex gap-3">
                <button
                  onClick={onClose}
                  className="flex-1 px-4 py-3 border border-(--card-border) rounded-lg text-sm text-(--text-muted) hover:border-(--text-muted) transition-colors"
                >
                  {t("cancel")}
                </button>
                <button
                  onClick={() => { setError(""); setStep("confirm"); }}
                  disabled={!status?.ready || anyBusy}
                  className="flex-1 px-4 py-3 bg-red-500 text-white font-semibold rounded-lg text-sm hover:bg-red-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {t("continue")}
                </button>
              </div>
            </>
          ) : (
            <>
              {/* Warning */}
              <div className="p-4 bg-(--danger-bg) border border-(--danger-border) rounded-lg mb-6">
                <p className="text-sm text-red-400 leading-relaxed">
                  {t("warning")}
                </p>
              </div>

              {/* Confirm Email */}
              <div className="mb-4">
                <label className="block text-sm text-(--text-muted) mb-2">
                  {t("confirmLabel")}
                  <span className="ml-1 text-(--foreground) font-medium select-none">
                    {userEmail}
                  </span>
                </label>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => {
                    setInput(e.target.value);
                    setError("");
                  }}
                  onPaste={(e) => e.preventDefault()}
                  onCopy={(e) => e.preventDefault()}
                  onCut={(e) => e.preventDefault()}
                  onContextMenu={(e) => e.preventDefault()}
                  placeholder={t("placeholder")}
                  className={`w-full px-4 py-3 bg-(--background) border rounded-lg text-sm focus:outline-none transition-colors ${
                    input.length > 0
                      ? isMatch
                        ? "border-green-500 focus:border-green-500"
                        : "border-red-500 focus:border-red-500"
                      : "border-(--card-border) focus:border-red-500"
                  }`}
                />
                {input.length > 0 && !isMatch && (
                  <p className="text-xs text-red-400 mt-1">{t("emailDoesNotMatch")}</p>
                )}
                {isMatch && (
                  <p className="text-xs text-green-500 mt-1">{t("emailConfirmed")}</p>
                )}
              </div>

              {/* Confirm Password — only shown for credential accounts */}
              {!isOAuthUser && (
                <div className="mb-6">
                  <label className="block text-sm text-(--text-muted) mb-2">
                    {t("passwordLabel", { defaultValue: "Enter your password to confirm" })}
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError("");
                    }}
                    placeholder="••••••••"
                    autoComplete="current-password"
                    className="w-full px-4 py-3 bg-(--background) border border-(--card-border) rounded-lg text-sm focus:outline-none focus:border-red-500 transition-colors"
                  />
                </div>
              )}

              {error && (
                <p className="text-sm text-red-400 mb-4" role="alert">{error}</p>
              )}

              {/* Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={onClose}
                  className="flex-1 px-4 py-3 border border-(--card-border) rounded-lg text-sm text-(--text-muted) hover:border-(--text-muted) transition-colors"
                >
                  {t("cancel")}
                </button>
                <button
                  onClick={handleDelete}
                  disabled={!isReady || isDeleting}
                  className="flex-1 px-4 py-3 bg-red-500 text-white font-semibold rounded-lg text-sm hover:bg-red-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isDeleting ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  )}
                  {isDeleting ? t("deleting") : t("deleteAccount")}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
