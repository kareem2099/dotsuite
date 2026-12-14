"use client";

import { useCallback, useEffect, useState } from "react";
import { Check, Copy, RefreshCw, Shield } from "lucide-react";

const WORDS = [
  "anchor", "atlas", "aurora", "beacon", "breeze", "canyon", "carbon", "cedar", "cipher", "cloud",
  "cobalt", "comet", "copper", "coral", "cosmos", "crystal", "cyber", "delta", "ember", "falcon",
  "fjord", "forest", "forge", "galaxy", "glacier", "granite", "harbor", "horizon", "indigo", "island",
  "jasper", "kernel", "lantern", "lattice", "lunar", "magnet", "marble", "matrix", "meadow", "meteor",
  "nebula", "nectar", "nexus", "nordic", "obsidian", "ocean", "onyx", "orbit", "osprey", "oxide",
  "panther", "pebble", "phoenix", "pixel", "planet", "plasma", "prism", "pulsar", "quartz", "quasar",
  "radar", "ravine", "redwood", "river", "rocket", "saffron", "saturn", "sequoia", "shadow", "shield",
  "sierra", "signal", "silver", "solar", "spark", "spectra", "spruce", "stellar", "summit", "tensor",
  "timber", "titan", "topaz", "tundra", "umbra", "valkyrie", "vector", "velvet", "vertex", "vortex",
  "voyager", "walnut", "whisper", "willow", "winter", "xenon", "zephyr", "zenith",
];

function secureRandomInt(max: number): number {
  if (typeof window === "undefined" || !window.crypto) {
    return Math.floor(Math.random() * max);
  }
  const limit = Math.floor(0xffffffff / max) * max;
  const buf = new Uint32Array(1);
  let val = 0;
  do {
    window.crypto.getRandomValues(buf);
    val = buf[0];
  } while (val >= limit);
  return val % max;
}

type GenMode = "password" | "passphrase" | "recovery" | "hex";

export default function PasswordGeneratorTool({ locale }: { locale: string }) {
  const isAr = locale === "ar";
  const [mode, setMode] = useState<GenMode>("password");
  const [length, setLength] = useState(20);
  const [wordCount, setWordCount] = useState(5);
  const [useUpper, setUseUpper] = useState(true);
  const [useLower, setUseLower] = useState(true);
  const [useDigits, setUseDigits] = useState(true);
  const [useSymbols, setUseSymbols] = useState(true);
  const [avoidAmbiguous, setAvoidAmbiguous] = useState(true);
  const [separator, setSeparator] = useState("-");

  const [results, setResults] = useState<string[]>([]);
  const [entropyBits, setEntropyBits] = useState(0);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const generateOne = useCallback((): { value: string; bits: number } => {
    if (mode === "passphrase") {
      const picked = Array.from({ length: wordCount }, () => WORDS[secureRandomInt(WORDS.length)]);
      const bits = Math.round(wordCount * Math.log2(WORDS.length));
      return { value: picked.join(separator), bits };
    }
    if (mode === "recovery") {
      const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // Crockford-safe (no 0/O/1/I)
      const groups = 6;
      const groupLen = 4;
      const parts = Array.from({ length: groups }, () =>
        Array.from({ length: groupLen }, () => alphabet[secureRandomInt(alphabet.length)]).join("")
      );
      return { value: parts.join("-"), bits: Math.round(groups * groupLen * Math.log2(alphabet.length)) };
    }
    if (mode === "hex") {
      const bytes = new Uint8Array(32);
      if (typeof window !== "undefined" && window.crypto) {
        window.crypto.getRandomValues(bytes);
      }
      const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
      return { value: hex, bits: 256 };
    }

    let charset = "";
    if (useLower) charset += avoidAmbiguous ? "abcdefghjkmnpqrstuvwxyz" : "abcdefghijklmnopqrstuvwxyz";
    if (useUpper) charset += avoidAmbiguous ? "ABCDEFGHJKLMNPQRSTUVWXYZ" : "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (useDigits) charset += avoidAmbiguous ? "23456789" : "0123456789";
    if (useSymbols) charset += "!@#$%^&*()-_=+[]{}~";
    if (!charset) charset = "abcdefghjkmnpqrstuvwxyz23456789";

    const value = Array.from({ length }, () => charset[secureRandomInt(charset.length)]).join("");
    const bits = Math.round(length * Math.log2(charset.length));
    return { value, bits };
  }, [mode, length, wordCount, useUpper, useLower, useDigits, useSymbols, avoidAmbiguous, separator]);

  const regenerate = useCallback(() => {
    const batch = Array.from({ length: 5 }, () => generateOne());
    setResults(batch.map((b) => b.value));
    setEntropyBits(batch[0]?.bits ?? 0);
  }, [generateOne]);

  useEffect(() => {
    regenerate();
  }, [regenerate]);

  const copyValue = async (val: string, idx: number) => {
    await navigator.clipboard.writeText(val);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1600);
  };

  const strengthLabel =
    entropyBits >= 120
      ? { text: isAr ? "تشفير فائق (Quantum-Resistant Class)" : "Cryptographic Grade", color: "text-emerald-500", bar: "bg-emerald-500", pct: 100 }
      : entropyBits >= 80
        ? { text: isAr ? "قوية جداً" : "Very Strong", color: "text-emerald-400", bar: "bg-emerald-400", pct: 82 }
        : entropyBits >= 55
          ? { text: isAr ? "جيدة" : "Moderate", color: "text-amber-500", bar: "bg-amber-500", pct: 58 }
          : { text: isAr ? "ضعيفة — زوّد الطول" : "Weak — increase length", color: "text-red-500", bar: "bg-red-500", pct: 30 };

  return (
    <div className="space-y-6">
      {/* Mode Selector */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            ["password", isAr ? "كلمة مرور قوية" : "Strong Password"],
            ["passphrase", isAr ? "عبارة سرية (Passphrase)" : "Passphrase"],
            ["recovery", isAr ? "مفتاح استرداد (Recovery Key)" : "Recovery Key"],
            ["hex", isAr ? "مفتاح API / 256-bit Hex" : "256-bit Hex Secret"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setMode(id)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors ${
              mode === id
                ? "bg-(--primary) text-(--background) border-(--primary)"
                : "bg-(--card-bg) border-(--card-border) text-(--text-muted) hover:text-(--foreground)"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Primary Generated Result */}
      <div className="p-5 sm:p-6 rounded-2xl border border-(--primary)/40 bg-(--card-bg) space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <code
            dir="ltr"
            className="flex-1 p-4 rounded-xl bg-(--background) border border-(--card-border) font-mono text-base sm:text-lg break-all select-all"
          >
            {results[0] ?? "..."}
          </code>
          <div className="flex gap-2 shrink-0">
            <button
              type="button"
              onClick={() => results[0] && copyValue(results[0], 0)}
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-(--primary) text-(--background) font-semibold hover:bg-(--primary-hover) transition-colors text-sm"
            >
              {copiedIdx === 0 ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copiedIdx === 0 ? (isAr ? "تم النسخ" : "Copied") : (isAr ? "نسخ" : "Copy")}
            </button>
            <button
              type="button"
              onClick={regenerate}
              aria-label="Regenerate"
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl border border-(--card-border) hover:border-(--primary) hover:text-(--primary) transition-colors text-sm font-semibold"
            >
              <RefreshCw className="w-4 h-4" />
              {isAr ? "توليد جديد" : "New"}
            </button>
          </div>
        </div>

        {/* Entropy Meter */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className={`font-bold flex items-center gap-1.5 ${strengthLabel.color}`}>
              <Shield className="w-3.5 h-3.5" />
              {strengthLabel.text}
            </span>
            <span className="font-mono text-(--text-muted)">~{entropyBits} bits of entropy (Web Crypto CSPRNG)</span>
          </div>
          <div className="h-1.5 rounded-full bg-(--card-border) overflow-hidden">
            <div className={`h-full rounded-full transition-all ${strengthLabel.bar}`} style={{ width: `${strengthLabel.pct}%` }} />
          </div>
        </div>
      </div>

      {/* Options */}
      {mode === "password" && (
        <div className="p-5 rounded-xl border border-(--card-border) bg-(--card-bg) space-y-4">
          <label className="block">
            <div className="flex justify-between text-sm font-semibold mb-2">
              <span>{isAr ? "الطول" : "Length"}</span>
              <span className="font-mono text-(--primary)">{length}</span>
            </div>
            <input
              type="range"
              min={10}
              max={64}
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
              className="w-full accent-(--primary)"
            />
          </label>
          <div className="flex flex-wrap gap-4 text-sm">
            {[
              ["Uppercase (A-Z)", useUpper, setUseUpper],
              ["Lowercase (a-z)", useLower, setUseLower],
              ["Digits (0-9)", useDigits, setUseDigits],
              ["Symbols (!@#)", useSymbols, setUseSymbols],
              ["Exclude ambiguous (0/O/1/l)", avoidAmbiguous, setAvoidAmbiguous],
            ].map(([label, checked, setter]) => (
              <label key={label as string} className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={checked as boolean}
                  onChange={(e) => (setter as (v: boolean) => void)(e.target.checked)}
                  className="accent-(--primary) w-4 h-4"
                />
                <span className="text-(--text-muted)">{label as string}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {mode === "passphrase" && (
        <div className="p-5 rounded-xl border border-(--card-border) bg-(--card-bg) flex flex-wrap items-center gap-6">
          <label className="flex-1 min-w-48">
            <div className="flex justify-between text-sm font-semibold mb-2">
              <span>{isAr ? "عدد الكلمات" : "Word Count"}</span>
              <span className="font-mono text-(--primary)">{wordCount}</span>
            </div>
            <input
              type="range"
              min={4}
              max={10}
              value={wordCount}
              onChange={(e) => setWordCount(Number(e.target.value))}
              className="w-full accent-(--primary)"
            />
          </label>
          <label className="text-sm">
            <span className="block font-semibold mb-1.5">{isAr ? "الفاصل" : "Separator"}</span>
            <select
              value={separator}
              onChange={(e) => setSeparator(e.target.value)}
              className="px-3 py-2 rounded-lg bg-(--background) border border-(--card-border)"
            >
              <option value="-">Hyphen (-)</option>
              <option value="_">Underscore (_)</option>
              <option value=".">Dot (.)</option>
              <option value=" ">Space ( )</option>
            </select>
          </label>
        </div>
      )}

      {/* Batch List */}
      <div className="p-5 rounded-xl border border-(--card-border) bg-(--card-bg)">
        <h2 className="text-sm font-bold mb-3">{isAr ? "بدائل إضافية جاهزة للنسخ" : "More Generated Alternatives"}</h2>
        <div className="space-y-2">
          {results.slice(1).map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className="flex items-center justify-between gap-3 p-2.5 rounded-lg bg-(--background) border border-(--card-border)"
            >
              <code dir="ltr" className="font-mono text-xs sm:text-sm truncate flex-1">
                {item}
              </code>
              <button
                type="button"
                onClick={() => copyValue(item, idx + 1)}
                className="px-2.5 py-1 rounded-md border border-(--card-border) hover:border-(--primary) hover:text-(--primary) text-xs font-semibold shrink-0"
              >
                {copiedIdx === idx + 1 ? (isAr ? "نُسخ" : "Copied") : (isAr ? "نسخ" : "Copy")}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
