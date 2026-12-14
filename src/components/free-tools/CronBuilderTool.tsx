"use client";

import { useMemo, useState } from "react";
import { CalendarClock, Check, Copy } from "lucide-react";

const PRESETS = [
  { label: "Every 15 minutes", ar: "كل 15 دقيقة", expr: "*/15 * * * *" },
  { label: "Every hour", ar: "كل ساعة", expr: "0 * * * *" },
  { label: "Every day at 9:00 AM", ar: "يومياً الساعة 9 صباحاً", expr: "0 9 * * *" },
  { label: "Weekdays at 8:30 AM", ar: "أيام العمل 8:30 صباحاً", expr: "30 8 * * 1-5" },
  { label: "Every Sunday at 6:00 PM", ar: "كل أحد 6 مساءً", expr: "0 18 * * 0" },
  { label: "1st of every month at 9 AM", ar: "أول كل شهر 9 صباحاً", expr: "0 9 1 * *" },
];

function parseField(field: string, min: number, max: number): Set<number> | null {
  const out = new Set<number>();
  for (const part of field.split(",")) {
    const trimmed = part.trim();
    if (!trimmed) return null;
    const [rangePart, stepStr] = trimmed.split("/");
    const step = stepStr ? Number(stepStr) : 1;
    if (!Number.isInteger(step) || step < 1) return null;

    if (rangePart === "*") {
      for (let v = min; v <= max; v += step) out.add(v);
    } else if (rangePart.includes("-")) {
      const [sStr, eStr] = rangePart.split("-");
      const s = Number(sStr);
      const e = Number(eStr);
      if (!Number.isInteger(s) || !Number.isInteger(e) || s < min || e > max || s > e) return null;
      for (let v = s; v <= e; v += step) out.add(v);
    } else {
      const v = Number(rangePart);
      if (!Number.isInteger(v) || v < min || v > max) return null;
      if (stepStr) {
        for (let cur = v; cur <= max; cur += step) out.add(cur);
      } else {
        out.add(v);
      }
    }
  }
  return out.size > 0 ? out : null;
}

function computeNextRuns(expr: string, count = 5): { runs: Date[]; error?: string } {
  const parts = expr.trim().split(/\s+/);
  if (parts.length !== 5) {
    return { runs: [], error: "Cron expression must have exactly 5 space-separated fields." };
  }
  const mins = parseField(parts[0], 0, 59);
  const hours = parseField(parts[1], 0, 23);
  const doms = parseField(parts[2], 1, 31);
  const months = parseField(parts[3], 1, 12);
  const dows = parseField(parts[4].replace(/\b7\b/g, "0"), 0, 6);

  if (!mins || !hours || !doms || !months || !dows) {
    return { runs: [], error: "One or more fields contain an invalid number or range." };
  }

  const runs: Date[] = [];
  const cursor = new Date();
  cursor.setSeconds(0, 0);
  cursor.setMinutes(cursor.getMinutes() + 1);

  const maxIterations = 60 * 24 * 366; // up to 1 year lookahead
  for (let i = 0; i < maxIterations && runs.length < count; i++) {
    if (
      months.has(cursor.getMonth() + 1) &&
      doms.has(cursor.getDate()) &&
      dows.has(cursor.getDay()) &&
      hours.has(cursor.getHours()) &&
      mins.has(cursor.getMinutes())
    ) {
      runs.push(new Date(cursor.getTime()));
    }
    cursor.setMinutes(cursor.getMinutes() + 1);
  }

  return { runs };
}

function describeCron(expr: string, isAr: boolean): string {
  const parts = expr.trim().split(/\s+/);
  if (parts.length !== 5) return isAr ? "تعبير غير مكتمل (لازم 5 خانات)" : "Incomplete cron expression (5 fields required)";
  const [m, h, dom, mon, dow] = parts;
  if (m === "*" && h === "*" && dom === "*" && mon === "*" && dow === "*") {
    return isAr ? "يعمل كل دقيقة" : "Runs every minute";
  }
  if (m.startsWith("*/") && h === "*" && dom === "*" && mon === "*" && dow === "*") {
    const n = m.slice(2);
    return isAr ? `يعمل كل ${n} دقيقة` : `Runs every ${n} minutes`;
  }
  if (/^\d+$/.test(m) && h === "*" && dom === "*" && mon === "*" && dow === "*") {
    return isAr ? `يعمل كل ساعة عند الدقيقة ${m.padStart(2, "0")}` : `Runs every hour at minute :${m.padStart(2, "0")}`;
  }
  if (/^\d+$/.test(m) && /^\d+$/.test(h)) {
    const time = `${h.padStart(2, "0")}:${m.padStart(2, "0")}`;
    if (dom === "*" && mon === "*" && dow === "*") {
      return isAr ? `يعمل يومياً الساعة ${time}` : `Runs every day at ${time}`;
    }
    if (dom === "*" && mon === "*" && dow === "1-5") {
      return isAr ? `يعمل من الإثنين للجمعة الساعة ${time}` : `Runs weekdays (Mon–Fri) at ${time}`;
    }
    if (dom !== "*" && mon === "*" && dow === "*") {
      return isAr ? `يعمل يوم ${dom} من كل شهر الساعة ${time}` : `Runs on day ${dom} of every month at ${time}`;
    }
  }
  return isAr
    ? `دقيقة (${m}) · ساعة (${h}) · يوم بالشهر (${dom}) · شهر (${mon}) · يوم بالأسبوع (${dow})`
    : `At minute ${m}, hour ${h}, day-of-month ${dom}, month ${mon}, day-of-week ${dow}`;
}

export default function CronBuilderTool({ locale }: { locale: string }) {
  const isAr = locale === "ar";
  const [expr, setExpr] = useState("0 9 * * 1-5");
  const [copied, setCopied] = useState(false);

  const fields = useMemo(() => {
    const parts = expr.trim().split(/\s+/);
    return [parts[0] ?? "*", parts[1] ?? "*", parts[2] ?? "*", parts[3] ?? "*", parts[4] ?? "*"];
  }, [expr]);

  const updateField = (idx: number, val: string) => {
    const next = [...fields];
    next[idx] = val || "*";
    setExpr(next.join(" "));
  };

  const { runs, error } = useMemo(() => computeNextRuns(expr, 5), [expr]);
  const summary = useMemo(() => describeCron(expr, isAr), [expr, isAr]);
  const tz = typeof Intl !== "undefined" ? Intl.DateTimeFormat().resolvedOptions().timeZone : "UTC";

  const copyExpr = async () => {
    await navigator.clipboard.writeText(expr.trim());
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-6">
      {/* Presets */}
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.expr}
            type="button"
            onClick={() => setExpr(p.expr)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
              expr.trim() === p.expr
                ? "bg-(--primary)/15 border-(--primary) text-(--primary)"
                : "bg-(--card-bg) border-(--card-border) text-(--text-muted) hover:text-(--foreground)"
            }`}
          >
            {isAr ? p.ar : p.label}
          </button>
        ))}
      </div>

      {/* Main Cron Box */}
      <div className="p-6 rounded-2xl border border-(--primary)/40 bg-(--card-bg) space-y-5">
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
          <input
            type="text"
            dir="ltr"
            value={expr}
            onChange={(e) => setExpr(e.target.value)}
            aria-label="Cron expression"
            className="flex-1 px-5 py-4 rounded-xl bg-(--background) border border-(--card-border) font-mono text-2xl sm:text-3xl font-bold text-center tracking-widest focus:border-(--primary) focus:outline-none"
          />
          <button
            type="button"
            onClick={copyExpr}
            className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-xl bg-(--primary) text-(--background) font-semibold hover:bg-(--primary-hover) transition-colors"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? (isAr ? "تم النسخ" : "Copied") : (isAr ? "نسخ" : "Copy")}
          </button>
        </div>

        <p className={`text-center text-base sm:text-lg font-semibold ${error ? "text-red-500" : "text-(--primary)"}`}>
          {error ?? summary}
        </p>

        {/* 5 Individual Field Inputs */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3" dir="ltr">
          {[
            { label: "Minute", hint: "0–59" },
            { label: "Hour", hint: "0–23" },
            { label: "Day (Month)", hint: "1–31" },
            { label: "Month", hint: "1–12" },
            { label: "Day (Week)", hint: "0–6 (Sun=0)" },
          ].map((meta, idx) => (
            <label
              key={meta.label}
              className="p-3 rounded-xl bg-(--background) border border-(--card-border) text-center"
            >
              <span className="block text-[11px] font-bold uppercase text-(--text-muted) mb-1">
                {meta.label}
              </span>
              <input
                type="text"
                value={fields[idx]}
                onChange={(e) => updateField(idx, e.target.value)}
                className="w-full text-center font-mono font-bold text-base bg-transparent border-b border-(--card-border) focus:border-(--primary) focus:outline-none py-1"
              />
              <span className="block text-[10px] text-(--text-muted) mt-1">{meta.hint}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Next 5 Run Times */}
      <div className="p-5 rounded-xl border border-(--card-border) bg-(--card-bg)">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold flex items-center gap-2">
            <CalendarClock className="w-4 h-4 text-(--primary)" />
            <span>{isAr ? "أقرب 5 مواعيد تشغيل" : "Next 5 Scheduled Runs"}</span>
          </h2>
          <span className="text-xs font-mono text-(--text-muted)">{tz}</span>
        </div>
        {runs.length === 0 ? (
          <p className="text-xs text-(--text-muted)">
            {error ?? (isAr ? "لا توجد مواعيد مطابقة خلال العام القادم." : "No matching runs within the next year.")}
          </p>
        ) : (
          <ol className="space-y-2 text-sm">
            {runs.map((dt, idx) => (
              <li
                key={dt.toISOString()}
                dir="ltr"
                className="flex items-center justify-between p-2.5 rounded-lg bg-(--background) border border-(--card-border) font-mono text-xs sm:text-sm"
              >
                <span className="text-(--primary) font-bold">#{idx + 1}</span>
                <span>
                  {dt.toLocaleString(locale === "ar" ? "en-US" : locale, {
                    weekday: "short",
                    year: "numeric",
                    month: "short",
                    day: "2-digit",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}
