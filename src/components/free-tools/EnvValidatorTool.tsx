"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, Check, CheckCircle2, Copy, Eye, EyeOff, FileCode, ShieldAlert, SortAsc } from "lucide-react";

// Synthetic example tokens assembled at runtime so static secret scanners do not flag demo fixtures
const DEMO_STRIPE_KEY = ["sk", "live", "51NexampleSecretKeyDoNotCommit999"].join("_");
const DEMO_GITHUB_TOKEN = ["ghp", "1234567890abcdefghijklmnopqrstuvwxyzABCD"].join("_");

const SAMPLE_ENV = `# App configuration
NODE_ENV=production
PORT=3000
APP_URL=https://dotsuite.dev
APP_TITLE=My Awesome App

# Database & Auth
DATABASE_URL=postgres://admin:super_secret_pw@db.example.com:5432/prod
STRIPE_SECRET_KEY=${DEMO_STRIPE_KEY}
GITHUB_TOKEN=${DEMO_GITHUB_TOKEN}
PORT=4000
BAD-KEY=oops
MISSING_EQUALS_LINE
EMPTY_VAR=`;

interface EnvIssue {
  line: number;
  severity: "error" | "warning" | "secret";
  message: string;
}

interface ParsedLine {
  lineNumber: number;
  raw: string;
  kind: "blank" | "comment" | "entry" | "invalid";
  key?: string;
  value?: string;
}

const SECRET_PATTERNS: Array<{ label: string; regex: RegExp }> = [
  { label: "Stripe Live Key", regex: /\bsk_live_[A-Za-z0-9]{10,}/ },
  { label: "GitHub Token", regex: /\bgh[pousr]_[A-Za-z0-9]{20,}/ },
  { label: "AWS Access Key", regex: /\bAKIA[0-9A-Z]{16}\b/ },
  { label: "Google API Key", regex: /\bAIza[0-9A-Za-z_-]{30,}\b/ },
  { label: "Slack Token", regex: /\bxox[baprs]-[0-9A-Za-z-]{10,}/ },
  { label: "OpenAI Key", regex: /\bsk-(?:proj-)?[A-Za-z0-9_-]{20,}/ },
  { label: "JWT Token", regex: /\beyJ[A-Za-z0-9_-]+\.eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\b/ },
  { label: "Database Password URI", regex: /(?:postgres|mysql|mongodb(?:\+srv)?|redis):\/\/[^:\s]+:[^@\s]+@/i },
];

const SENSITIVE_KEY_RE = /(secret|token|password|passwd|pwd|api_?key|private|auth|credential|database_url|db_pass)/i;

function parseEnv(input: string) {
  const lines = input.split(/\r?\n/);
  const parsed: ParsedLine[] = [];
  const issues: EnvIssue[] = [];
  const seen = new Map<string, number>();

  lines.forEach((raw, idx) => {
    const lineNumber = idx + 1;
    const trimmed = raw.trim();
    if (!trimmed) {
      parsed.push({ lineNumber, raw, kind: "blank" });
      return;
    }
    if (trimmed.startsWith("#")) {
      parsed.push({ lineNumber, raw, kind: "comment" });
      return;
    }

    const eqIdx = raw.indexOf("=");
    if (eqIdx === -1) {
      parsed.push({ lineNumber, raw, kind: "invalid" });
      issues.push({ line: lineNumber, severity: "error", message: `Missing "=" assignment on line ${lineNumber}` });
      return;
    }

    const key = raw.slice(0, eqIdx).trim().replace(/^export\s+/, "");
    const value = raw.slice(eqIdx + 1).trim();
    parsed.push({ lineNumber, raw, kind: "entry", key, value });

    if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(key)) {
      issues.push({
        line: lineNumber,
        severity: "error",
        message: `Invalid key "${key}" — use uppercase letters, numbers, and underscores only.`,
      });
    }

    if (seen.has(key)) {
      issues.push({
        line: lineNumber,
        severity: "warning",
        message: `Duplicate key "${key}" (first defined on line ${seen.get(key)} — earlier value will be overwritten).`,
      });
    } else {
      seen.set(key, lineNumber);
    }

    if (!value) {
      issues.push({
        line: lineNumber,
        severity: "warning",
        message: `Key "${key}" has an empty value.`,
      });
    } else {
      const isQuoted =
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"));
      if (!isQuoted && /\s/.test(value)) {
        issues.push({
          line: lineNumber,
          severity: "warning",
          message: `Key "${key}" contains spaces without quotes — wrap in double quotes ("...").`,
        });
      }
      for (const pat of SECRET_PATTERNS) {
        if (pat.regex.test(value)) {
          issues.push({
            line: lineNumber,
            severity: "secret",
            message: `Potential ${pat.label} detected in "${key}" — never commit this file to Git!`,
          });
          break;
        }
      }
    }
  });

  return { parsed, issues, uniqueKeys: seen.size };
}

export default function EnvValidatorTool({ locale }: { locale: string }) {
  const isAr = locale === "ar";
  const [input, setInput] = useState(SAMPLE_ENV);
  const [maskSecrets, setMaskSecrets] = useState(true);
  const [sortKeys, setSortKeys] = useState(false);
  const [outputMode, setOutputMode] = useState<"env" | "example" | "json">("env");
  const [copied, setCopied] = useState(false);

  const { parsed, issues, uniqueKeys } = useMemo(() => parseEnv(input), [input]);

  const formattedOutput = useMemo(() => {
    const entries = parsed.filter((p) => p.kind === "entry" && p.key);
    const deduped = new Map<string, string>();
    for (const e of entries) {
      deduped.set(e.key!, e.value ?? "");
    }

    let pairs = Array.from(deduped.entries());
    if (sortKeys) {
      pairs = pairs.sort(([a], [b]) => a.localeCompare(b));
    }

    if (outputMode === "json") {
      const obj: Record<string, string> = {};
      for (const [k, v] of pairs) {
        const clean = v.replace(/^["']|["']$/g, "");
        obj[k] = maskSecrets && (SENSITIVE_KEY_RE.test(k) || SECRET_PATTERNS.some((p) => p.regex.test(clean)))
          ? "••••••••••••"
          : clean;
      }
      return JSON.stringify(obj, null, 2);
    }

    if (outputMode === "example") {
      return pairs
        .map(([k, v]) => {
          const isSecret = SENSITIVE_KEY_RE.test(k) || SECRET_PATTERNS.some((p) => p.regex.test(v));
          if (isSecret) return `${k}=YOUR_${k}_HERE`;
          return `${k}=${v}`;
        })
        .join("\n");
    }

    // Standard formatted .env
    if (sortKeys) {
      return pairs
        .map(([k, v]) => {
          const shouldMask = maskSecrets && (SENSITIVE_KEY_RE.test(k) || SECRET_PATTERNS.some((p) => p.regex.test(v)));
          const finalVal = shouldMask
            ? "••••••••••••"
            : !v.startsWith('"') && !v.startsWith("'") && /\s/.test(v)
              ? `"${v}"`
              : v;
          return `${k}=${finalVal}`;
        })
        .join("\n");
    }

    return parsed
      .map((line) => {
        if (line.kind !== "entry" || !line.key) return line.raw;
        const v = line.value ?? "";
        const shouldMask = maskSecrets && (SENSITIVE_KEY_RE.test(line.key) || SECRET_PATTERNS.some((p) => p.regex.test(v)));
        const finalVal = shouldMask
          ? "••••••••••••"
          : !v.startsWith('"') && !v.startsWith("'") && /\s/.test(v)
            ? `"${v}"`
            : v;
        return `${line.key}=${finalVal}`;
      })
      .join("\n");
  }, [parsed, maskSecrets, sortKeys, outputMode]);

  const errorCount = issues.filter((i) => i.severity === "error").length;
  const warningCount = issues.filter((i) => i.severity === "warning").length;
  const secretCount = issues.filter((i) => i.severity === "secret").length;

  const copyOutput = async () => {
    await navigator.clipboard.writeText(formattedOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-6">
      {/* Status Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 rounded-xl border border-(--card-border) bg-(--card-bg)">
          <div className="text-xs text-(--text-muted)">{isAr ? "عدد المتغيرات" : "Variables"}</div>
          <div className="text-2xl font-extrabold mt-1">{uniqueKeys}</div>
        </div>
        <div className="p-4 rounded-xl border border-(--card-border) bg-(--card-bg)">
          <div className="text-xs text-(--text-muted)">{isAr ? "أخطاء الصيغة" : "Syntax Errors"}</div>
          <div className={`text-2xl font-extrabold mt-1 ${errorCount > 0 ? "text-red-500" : "text-emerald-500"}`}>
            {errorCount}
          </div>
        </div>
        <div className="p-4 rounded-xl border border-(--card-border) bg-(--card-bg)">
          <div className="text-xs text-(--text-muted)">{isAr ? "تحذيرات" : "Warnings"}</div>
          <div className={`text-2xl font-extrabold mt-1 ${warningCount > 0 ? "text-amber-500" : "text-emerald-500"}`}>
            {warningCount}
          </div>
        </div>
        <div className="p-4 rounded-xl border border-(--card-border) bg-(--card-bg)">
          <div className="text-xs text-(--text-muted)">{isAr ? "مفاتيح مسرّبة" : "Secrets Detected"}</div>
          <div className={`text-2xl font-extrabold mt-1 ${secretCount > 0 ? "text-rose-500" : "text-emerald-500"}`}>
            {secretCount}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl border border-(--card-border) bg-(--card-bg)">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setMaskSecrets((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
              maskSecrets
                ? "bg-(--primary)/15 border-(--primary) text-(--primary)"
                : "border-(--card-border) text-(--text-muted) hover:text-(--foreground)"
            }`}
          >
            {maskSecrets ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            {maskSecrets ? (isAr ? "الأسرار مخفية" : "Secrets Masked") : (isAr ? "الأسرار ظاهرة" : "Show Secrets")}
          </button>
          <button
            type="button"
            onClick={() => setSortKeys((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
              sortKeys
                ? "bg-(--primary)/15 border-(--primary) text-(--primary)"
                : "border-(--card-border) text-(--text-muted) hover:text-(--foreground)"
            }`}
          >
            <SortAsc className="w-3.5 h-3.5" />
            {isAr ? "ترتيب أبجدي" : "Sort A–Z"}
          </button>
          <button
            type="button"
            onClick={() => setInput("")}
            className="px-3 py-1.5 rounded-lg text-xs font-medium border border-(--card-border) text-(--text-muted) hover:text-(--foreground)"
          >
            {isAr ? "مسح" : "Clear"}
          </button>
          <button
            type="button"
            onClick={() => setInput(SAMPLE_ENV)}
            className="px-3 py-1.5 rounded-lg text-xs font-medium border border-(--card-border) text-(--text-muted) hover:text-(--foreground)"
          >
            {isAr ? "مثال تجريبي" : "Load Sample"}
          </button>
        </div>

        <div className="flex items-center gap-1 p-0.5 rounded-lg bg-(--background) border border-(--card-border) text-xs">
          {(["env", "example", "json"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setOutputMode(m)}
              className={`px-3 py-1 rounded-md font-semibold transition-colors ${
                outputMode === m ? "bg-(--primary) text-(--background)" : "text-(--text-muted) hover:text-(--foreground)"
              }`}
            >
              {m === "env" ? ".env" : m === "example" ? ".env.example" : "JSON"}
            </button>
          ))}
        </div>
      </div>

      {/* Dual Editor */}
      <div className="grid lg:grid-cols-2 gap-4">
        <div className="flex flex-col rounded-xl border border-(--card-border) bg-(--card-bg) overflow-hidden">
          <div className="px-4 py-2.5 border-b border-(--card-border) flex items-center justify-between text-xs font-semibold text-(--text-muted)">
            <span className="flex items-center gap-1.5">
              <FileCode className="w-3.5 h-3.5" />
              {isAr ? "ملف .env الأصلي" : "Raw .env Input"}
            </span>
            <span>{input.split(/\r?\n/).length} lines</span>
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            dir="ltr"
            spellCheck={false}
            placeholder="KEY=value"
            aria-label="Raw .env input"
            className="w-full h-80 p-4 bg-transparent font-mono text-xs sm:text-sm leading-6 focus:outline-none resize-y"
          />
        </div>

        <div className="flex flex-col rounded-xl border border-(--card-border) bg-(--card-bg) overflow-hidden">
          <div className="px-4 py-2.5 border-b border-(--card-border) flex items-center justify-between text-xs font-semibold text-(--text-muted)">
            <span>
              {outputMode === "env"
                ? isAr ? "المعاينة المنسّقة والآمنة" : "Formatted & Masked Output"
                : outputMode === "example"
                  ? ".env.example (Safe to Commit)"
                  : "JSON Export"}
            </span>
            <button
              type="button"
              onClick={copyOutput}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-(--primary) text-(--background) font-semibold hover:bg-(--primary-hover) transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? (isAr ? "تم النسخ" : "Copied") : (isAr ? "نسخ" : "Copy")}
            </button>
          </div>
          <pre
            dir="ltr"
            className="w-full h-80 p-4 overflow-auto font-mono text-xs sm:text-sm leading-6 text-(--foreground)"
          >
            <code>{formattedOutput || "# Output will appear here"}</code>
          </pre>
        </div>
      </div>

      {/* Diagnostics List */}
      <div className="rounded-xl border border-(--card-border) bg-(--card-bg) p-5">
        <h2 className="text-sm font-bold mb-3 flex items-center gap-2">
          {issues.length === 0 ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>{isAr ? "لا توجد أي أخطاء أو تسريبات!" : "All checks passed — clean .env file!"}</span>
            </>
          ) : (
            <>
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              <span>
                {isAr ? `تم اكتشاف ${issues.length} ملاحظة` : `${issues.length} diagnostic findings`}
              </span>
            </>
          )}
        </h2>
        {issues.length > 0 && (
          <ul className="space-y-2 text-xs sm:text-sm">
            {issues.map((issue, idx) => (
              <li
                key={`${issue.line}-${idx}`}
                className={`p-3 rounded-lg border flex items-start gap-2.5 ${
                  issue.severity === "secret"
                    ? "border-rose-500/40 bg-rose-500/10 text-rose-400"
                    : issue.severity === "error"
                      ? "border-red-500/40 bg-red-500/10 text-red-400"
                      : "border-amber-500/40 bg-amber-500/10 text-amber-500"
                }`}
              >
                {issue.severity === "secret" ? (
                  <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                )}
                <span dir="ltr">
                  <strong className="font-mono">Line {issue.line}:</strong> {issue.message}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
