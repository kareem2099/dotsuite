"use client";

import { useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";
import { characterCount, splitThread, type PostPlatform } from "@/lib/post-counting";

const SAMPLE_POST = `Just shipped dotsuite's new Free Developer Tools Hub! 🚀

7 privacy-first browser utilities + 24 Linux conversion guides — 100% client-side, zero uploads, zero ads.

Check it out: https://dotsuite.dev/en/free-tools

#opensource #devtools #vscode #linux`;

type Lang = "en" | "ar" | "fr" | "de" | "ru";

interface PlatformRule {
  id: PostPlatform;
  name: string;
  limit: number;
  /** Limit when the post carries an image (Telegram captions) */
  mediaLimit?: number;
  threads?: boolean;
  foldAt?: number;
}

// Limits match DotShare's platform settings (src/platforms/platform-config.ts)
const PLATFORMS: PlatformRule[] = [
  { id: "x", name: "X (Twitter)", limit: 280, threads: true },
  { id: "bluesky", name: "Bluesky", limit: 300, threads: true },
  { id: "mastodon", name: "Mastodon", limit: 500, threads: true },
  { id: "linkedin", name: "LinkedIn", limit: 3000, foldAt: 210 },
  { id: "discord", name: "Discord", limit: 2000 },
  { id: "telegram", name: "Telegram", limit: 4096, mediaLimit: 1024 },
  { id: "devto", name: "Dev.to", limit: 100000 },
];

const COPY: Record<Lang, {
  compose: string; clear: string; copy: string; copied: string; copyFailed: string; placeholder: string;
  chars: string; words: string; lines: string; links: string; hashtags: string;
  withImage: string; sameCounter: string;
  notes: Record<PostPlatform, string>;
  threadInto: (n: number) => string; showThread: string; tooLong: string;
  fold: (n: number) => string;
}> = {
  en: {
    compose: "Compose once for all 7 platforms", clear: "Clear", copy: "Copy", copied: "Copied", copyFailed: "Copy blocked",
    placeholder: "Write your developer update or announcement here...",
    chars: "chars", words: "words", lines: "lines", links: "links", hashtags: "hashtags",
    withImage: "The post has an image", sameCounter: "Counted the same way DotShare checks a post before it publishes.",
    notes: {
      x: "Links count as 23; emoji and CJK count as 2", bluesky: "300 characters; emoji may count extra",
      mastodon: "Default 500; links count as 23", linkedin: "'See more' fold around 210",
      discord: "2,000 per message", telegram: "4,096, or 1,024 as an image caption", devto: "Article body; needs a title too",
    },
    threadInto: (n) => `DotShare would post this as a thread of ${n}.`, showThread: "Show the thread",
    tooLong: "A link is longer than a whole post here.",
    fold: (n) => `LinkedIn folds feed text after ~${n} characters behind "See more".`,
  },
  ar: {
    compose: "اكتب البوست مرة واحدة لـ 7 منصات", clear: "مسح", copy: "نسخ", copied: "تم النسخ", copyFailed: "المتصفح منع النسخ",
    placeholder: "اكتب مسودة البوست هنا...",
    chars: "حرف", words: "كلمة", lines: "سطر", links: "رابط", hashtags: "هاشتاج",
    withImage: "البوست فيه صورة", sameCounter: "العدّ هنا بنفس الطريقة اللي DotShare بيراجع بيها البوست قبل ما ينشره.",
    notes: {
      x: "الرابط بـ 23 حرف، والإيموجي والصيني/الياباني بحرفين", bluesky: "300 حرف، والإيموجي ممكن يتحسب أكتر",
      mastodon: "500 افتراضياً، والرابط بـ 23 حرف", linkedin: "زرار \"عرض المزيد\" بعد ~210 حرف",
      discord: "2,000 حرف للرسالة", telegram: "4,096، أو 1,024 لو تعليق على صورة", devto: "نص المقالة، ومحتاجة عنوان كمان",
    },
    threadInto: (n) => `DotShare هينشره thread من ${n} بوستات.`, showThread: "اعرض الـ thread",
    tooLong: "فيه رابط أطول من بوست كامل على المنصة دي.",
    fold: (n) => `LinkedIn هيخفي النص بعد أول ~${n} حرف خلف زرار "عرض المزيد".`,
  },
  fr: {
    compose: "Rédigez une fois pour les 7 plateformes", clear: "Effacer", copy: "Copier", copied: "Copié", copyFailed: "Copie bloquée",
    placeholder: "Rédigez votre annonce ici...",
    chars: "caractères", words: "mots", lines: "lignes", links: "liens", hashtags: "hashtags",
    withImage: "Le post contient une image", sameCounter: "Compté comme DotShare vérifie un post avant de le publier.",
    notes: {
      x: "Liens = 23 ; emoji et CJK = 2", bluesky: "300 caractères ; les emoji peuvent compter plus",
      mastodon: "500 par défaut ; liens = 23", linkedin: "« Voir plus » vers 210",
      discord: "2 000 par message", telegram: "4 096, ou 1 024 en légende d'image", devto: "Corps d'article ; titre requis",
    },
    threadInto: (n) => `DotShare le publierait en fil de ${n} posts.`, showThread: "Voir le fil",
    tooLong: "Un lien dépasse la longueur d'un post ici.",
    fold: (n) => `LinkedIn masque le texte après ~${n} caractères derrière « Voir plus ».`,
  },
  de: {
    compose: "Einmal schreiben für alle 7 Plattformen", clear: "Leeren", copy: "Kopieren", copied: "Kopiert", copyFailed: "Kopieren blockiert",
    placeholder: "Schreibe hier dein Update oder deine Ankündigung...",
    chars: "Zeichen", words: "Wörter", lines: "Zeilen", links: "Links", hashtags: "Hashtags",
    withImage: "Der Post hat ein Bild", sameCounter: "Gezählt wie DotShare einen Post vor dem Veröffentlichen prüft.",
    notes: {
      x: "Links zählen 23; Emoji und CJK zählen 2", bluesky: "300 Zeichen; Emoji können mehr zählen",
      mastodon: "Standard 500; Links zählen 23", linkedin: "„Mehr anzeigen“ nach etwa 210",
      discord: "2.000 pro Nachricht", telegram: "4.096, oder 1.024 als Bildunterschrift", devto: "Artikeltext; braucht auch einen Titel",
    },
    threadInto: (n) => `DotShare würde das als Thread mit ${n} Posts senden.`, showThread: "Thread anzeigen",
    tooLong: "Ein Link ist hier länger als ein ganzer Post.",
    fold: (n) => `LinkedIn blendet Text nach ~${n} Zeichen hinter „Mehr anzeigen“ aus.`,
  },
  ru: {
    compose: "Напишите один раз для 7 платформ", clear: "Очистить", copy: "Копировать", copied: "Скопировано", copyFailed: "Копирование запрещено",
    placeholder: "Напишите здесь анонс или обновление...",
    chars: "символов", words: "слов", lines: "строк", links: "ссылок", hashtags: "хэштегов",
    withImage: "В посте есть изображение", sameCounter: "Подсчёт тот же, что DotShare делает перед публикацией.",
    notes: {
      x: "Ссылка = 23; эмодзи и CJK = 2", bluesky: "300 символов; эмодзи могут считаться больше",
      mastodon: "По умолчанию 500; ссылка = 23", linkedin: "«Ещё» примерно после 210",
      discord: "2 000 на сообщение", telegram: "4 096, или 1 024 в подписи к фото", devto: "Текст статьи; нужен и заголовок",
    },
    threadInto: (n) => `DotShare опубликует это тредом из ${n} постов.`, showThread: "Показать тред",
    tooLong: "Здесь ссылка длиннее целого поста.",
    fold: (n) => `LinkedIn скрывает текст после ~${n} символов за кнопкой «Ещё».`,
  },
};

const URL_RE = /https?:\/\/[^\s]+/gi;
const HASHTAG_RE = /#[\p{L}\p{N}_]+/gu;

function languageOf(locale: string): Lang {
  return (["ar", "fr", "de", "ru"] as const).find((l) => l === locale) ?? "en";
}

export default function SocialPostCheckerTool({ locale }: { locale: string }) {
  const t = COPY[languageOf(locale)];
  const [text, setText] = useState(SAMPLE_POST);
  const [withImage, setWithImage] = useState(false);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");

  const stats = useMemo(() => {
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const lines = text ? text.split(/\r?\n/).length : 0;
    const urls = text.match(URL_RE)?.length ?? 0;
    const hashtags = text.match(HASHTAG_RE)?.length ?? 0;
    const platforms = PLATFORMS.map((rule) => {
      const limit = withImage && rule.mediaLimit ? rule.mediaLimit : rule.limit;
      const count = characterCount(text, rule.id);
      const remaining = limit - count;
      const pct = Math.min(100, Math.round((count / limit) * 100));
      const over = remaining < 0;
      let thread: string[] | null = null;
      let threadError = false;
      if (over && rule.threads) {
        try {
          thread = splitThread(text, rule.id, limit);
        } catch {
          threadError = true;
        }
      }
      return { ...rule, limit, count, remaining, pct, over, thread, threadError };
    });
    return { words, lines, urls, hashtags, platforms };
  }, [text, withImage]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
    setTimeout(() => setCopyState("idle"), 1800);
  };

  return (
    <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-6">
      {/* Composer */}
      <div className="rounded-xl border border-(--card-border) bg-(--card-bg) flex flex-col overflow-hidden">
        <div className="px-4 py-3 border-b border-(--card-border) flex items-center justify-between text-xs font-semibold text-(--text-muted)">
          <span>{t.compose}</span>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setText("")} className="hover:text-(--primary)">
              {t.clear}
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-(--primary) text-(--background) font-semibold"
            >
              {copyState === "copied" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copyState === "copied" ? t.copied : copyState === "failed" ? t.copyFailed : t.copy}
            </button>
          </div>
        </div>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={t.placeholder}
          aria-label={t.compose}
          dir="auto"
          className="w-full min-h-72 flex-1 p-4 bg-transparent text-sm sm:text-base leading-relaxed focus:outline-none resize-y"
        />
        <div className="px-4 py-3 border-t border-(--card-border) flex flex-wrap items-center gap-4 text-xs text-(--text-muted)">
          <span><strong>{Array.from(text).length}</strong> {t.chars}</span>
          <span><strong>{stats.words}</strong> {t.words}</span>
          <span><strong>{stats.lines}</strong> {t.lines}</span>
          <span><strong>{stats.urls}</strong> {t.links}</span>
          <span><strong>{stats.hashtags}</strong> {t.hashtags}</span>
          <label className="inline-flex items-center gap-1.5 ms-auto cursor-pointer">
            <input type="checkbox" checked={withImage} onChange={(e) => setWithImage(e.target.checked)} />
            {t.withImage}
          </label>
        </div>
        <p className="px-4 pb-3 text-[11px] text-(--text-muted)">{t.sameCounter}</p>
      </div>

      {/* Live meters, one per platform */}
      <div className="space-y-3">
        {stats.platforms.map((p) => (
          <div
            key={p.id}
            className={`p-4 rounded-xl border bg-(--card-bg) transition-colors ${
              p.over && !p.thread ? "border-red-500/50" : "border-(--card-border)"
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <div>
                <span className="font-bold text-sm">{p.name}</span>
                <span className="text-[11px] text-(--text-muted) ms-2">{t.notes[p.id]}</span>
              </div>
              <span
                dir="ltr"
                className={`text-xs font-mono font-bold px-2 py-0.5 rounded-full whitespace-nowrap ${
                  p.over
                    ? p.thread ? "bg-amber-500/15 text-amber-500" : "bg-red-500/15 text-red-500"
                    : p.pct > 85
                      ? "bg-amber-500/15 text-amber-500"
                      : "bg-emerald-500/15 text-emerald-500"
                }`}
              >
                {p.count.toLocaleString()} / {p.limit.toLocaleString()} ({p.over ? p.remaining.toLocaleString() : `+${p.remaining.toLocaleString()}`})
              </span>
            </div>
            <div
              role="progressbar"
              aria-label={p.name}
              aria-valuemin={0}
              aria-valuemax={p.limit}
              aria-valuenow={Math.min(p.count, p.limit)}
              className="h-1.5 rounded-full bg-(--card-border) overflow-hidden"
            >
              <div
                className={`h-full rounded-full transition-all ${
                  p.over ? (p.thread ? "bg-amber-500" : "bg-red-500") : p.pct > 85 ? "bg-amber-500" : "bg-(--primary)"
                }`}
                style={{ width: `${p.pct}%` }}
              />
            </div>
            {p.thread && (
              <details className="mt-2 text-[11px]">
                <summary className="cursor-pointer text-amber-500">
                  {t.threadInto(p.thread.length)} {t.showThread}
                </summary>
                <ol className="mt-2 space-y-2">
                  {p.thread.map((part, i) => (
                    <li key={i} className="rounded-lg border border-(--card-border) p-2">
                      <p dir="auto" className="whitespace-pre-wrap text-xs">{part}</p>
                      <p dir="ltr" className="mt-1 text-end font-mono text-(--text-muted)">
                        {characterCount(part, p.id)} / {p.limit}
                      </p>
                    </li>
                  ))}
                </ol>
              </details>
            )}
            {p.threadError && <p className="mt-2 text-[11px] text-red-500">{t.tooLong}</p>}
            {p.foldAt && p.count > p.foldAt && (
              <p className="mt-2 text-[11px] text-amber-500">{t.fold(p.foldAt)}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
