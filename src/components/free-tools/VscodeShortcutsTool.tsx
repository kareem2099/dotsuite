"use client";

import { useState } from "react";
import { Check, Copy, Keyboard, Plus, Trash2 } from "lucide-react";

interface KeybindingEntry {
  key: string;
  command: string;
  when?: string;
}

const POPULAR_COMMANDS = [
  { id: "workbench.action.terminal.toggleTerminal", label: "Toggle Integrated Terminal", defaultWhen: "" },
  { id: "editor.action.formatDocument", label: "Format Document", defaultWhen: "editorTextFocus && !editorReadonly" },
  { id: "editor.action.copyLinesDownAction", label: "Duplicate Line Down", defaultWhen: "editorTextFocus" },
  { id: "editor.action.deleteLines", label: "Delete Line", defaultWhen: "editorTextFocus" },
  { id: "workbench.action.quickOpen", label: "Quick Open File", defaultWhen: "" },
  { id: "workbench.action.tasks.runTask", label: "Run VS Code Task", defaultWhen: "" },
  { id: "workbench.action.closeOtherEditors", label: "Close Other Editors", defaultWhen: "editorFocus" },
  { id: "git.commit", label: "Git Commit", defaultWhen: "" },
];

const WHEN_PRESETS = [
  { value: "", label: "Always (Global)" },
  { value: "editorTextFocus", label: "editorTextFocus (Inside text editor)" },
  { value: "editorTextFocus && !editorReadonly", label: "Editable file only" },
  { value: "terminalFocus", label: "terminalFocus (Inside terminal)" },
  { value: "sideBarFocus", label: "sideBarFocus (Inside sidebar)" },
  { value: "explorerViewletFocus", label: "explorerViewletFocus (File Explorer)" },
];

function formatKeyEvent(e: React.KeyboardEvent): string | null {
  const ignored = ["Control", "Shift", "Alt", "Meta"];
  if (ignored.includes(e.key)) return null;
  const parts: string[] = [];
  if (e.ctrlKey) parts.push("ctrl");
  if (e.altKey) parts.push("alt");
  if (e.shiftKey) parts.push("shift");
  if (e.metaKey) parts.push("cmd");
  const keyMap: Record<string, string> = {
    " ": "space",
    ArrowUp: "up",
    ArrowDown: "down",
    ArrowLeft: "left",
    ArrowRight: "right",
    Escape: "escape",
    Enter: "enter",
    Backspace: "backspace",
    Tab: "tab",
  };
  const keyName = keyMap[e.key] ?? e.key.toLowerCase();
  parts.push(keyName);
  return parts.join("+");
}

export default function VscodeShortcutsTool({ locale }: { locale: string }) {
  const isAr = locale === "ar";
  const [keyCombo, setKeyCombo] = useState("ctrl+alt+f");
  const [recording, setRecording] = useState(false);
  const [command, setCommand] = useState("editor.action.formatDocument");
  const [when, setWhen] = useState("editorTextFocus && !editorReadonly");
  const [entries, setEntries] = useState<KeybindingEntry[]>([
    {
      key: "ctrl+shift+d",
      command: "editor.action.copyLinesDownAction",
      when: "editorTextFocus",
    },
    {
      key: "ctrl+`",
      command: "workbench.action.terminal.toggleTerminal",
    },
  ]);
  const [copied, setCopied] = useState(false);

  const addEntry = () => {
    if (!keyCombo.trim() || !command.trim()) return;
    const item: KeybindingEntry = {
      key: keyCombo.trim(),
      command: command.trim(),
      ...(when.trim() ? { when: when.trim() } : {}),
    };
    setEntries((prev) => [...prev, item]);
  };

  const removeEntry = (idx: number) => {
    setEntries((prev) => prev.filter((_, i) => i !== idx));
  };

  const jsonOutput = JSON.stringify(entries, null, 2);

  const copyJson = async () => {
    await navigator.clipboard.writeText(jsonOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      {/* Builder Form */}
      <div className="p-5 sm:p-6 rounded-2xl border border-(--card-border) bg-(--card-bg) space-y-5">
        <div>
          <label className="block text-sm font-semibold mb-2">
            {isAr ? "1. اضغط الاختصار على الكيبورد" : "1. Record or Type Shortcut Key"}
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              dir="ltr"
              value={keyCombo}
              onFocus={() => setRecording(true)}
              onBlur={() => setRecording(false)}
              onChange={(e) => setKeyCombo(e.target.value)}
              onKeyDown={(e) => {
                const combo = formatKeyEvent(e);
                if (combo) {
                  e.preventDefault();
                  setKeyCombo(combo);
                }
              }}
              placeholder="Press keys e.g. ctrl+alt+r"
              className={`flex-1 px-4 py-3 rounded-xl bg-(--background) border font-mono text-sm focus:outline-none transition-colors ${
                recording ? "border-(--primary) ring-2 ring-(--primary)/25" : "border-(--card-border)"
              }`}
            />
            <span className="px-3 py-3 rounded-xl border border-(--card-border) bg-(--background) text-(--primary) flex items-center">
              <Keyboard className="w-4 h-4" />
            </span>
          </div>
          <p className="text-xs text-(--text-muted) mt-1.5">
            {recording
              ? isAr ? "اضغط أي تركيبة مفاتيح دلوقتي (مثل Ctrl+Shift+K)..." : "Listening — press any key combo now (e.g. Ctrl+Shift+K)..."
              : isAr ? "اضغط داخل الخانة وسجّل الاختصار مباشرةً بالكيبورد." : "Click inside the box and press your key combination."}
          </p>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">
            {isAr ? "2. أمر VS Code (Command ID)" : "2. VS Code Command ID"}
          </label>
          <input
            type="text"
            dir="ltr"
            value={command}
            onChange={(e) => setCommand(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-(--background) border border-(--card-border) font-mono text-sm focus:border-(--primary) focus:outline-none mb-2"
          />
          <div className="flex flex-wrap gap-1.5">
            {POPULAR_COMMANDS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setCommand(c.id);
                  setWhen(c.defaultWhen);
                }}
                className="text-[11px] px-2.5 py-1 rounded-full border border-(--card-border) bg-(--background) hover:border-(--primary) hover:text-(--primary) transition-colors"
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">
            {isAr ? "3. شرط التفعيل (when clause)" : "3. Context (`when` clause)"}
          </label>
          <select
            value={WHEN_PRESETS.some((p) => p.value === when) ? when : "__custom"}
            onChange={(e) => {
              if (e.target.value !== "__custom") setWhen(e.target.value);
            }}
            className="w-full px-3 py-2.5 rounded-xl bg-(--background) border border-(--card-border) text-sm mb-2"
          >
            {WHEN_PRESETS.map((p) => (
              <option key={p.label} value={p.value}>
                {p.label}
              </option>
            ))}
            <option value="__custom">Custom expression</option>
          </select>
          <input
            type="text"
            dir="ltr"
            value={when}
            onChange={(e) => setWhen(e.target.value)}
            placeholder="Optional: editorTextFocus && !editorReadonly"
            className="w-full px-4 py-2 rounded-xl bg-(--background) border border-(--card-border) font-mono text-xs focus:border-(--primary) focus:outline-none"
          />
        </div>

        <button
          type="button"
          onClick={addEntry}
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-(--primary) text-(--background) font-semibold hover:bg-(--primary-hover) transition-colors"
        >
          <Plus className="w-4 h-4" />
          {isAr ? "إضافة إلى keybindings.json" : "Add to keybindings.json"}
        </button>
      </div>

      {/* Live JSON Output + List */}
      <div className="space-y-4">
        <div className="rounded-2xl border border-(--card-border) bg-(--card-bg) overflow-hidden">
          <div className="px-4 py-3 border-b border-(--card-border) flex items-center justify-between text-xs font-semibold">
            <span className="font-mono text-(--text-muted)">keybindings.json ({entries.length})</span>
            <button
              type="button"
              onClick={copyJson}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-(--primary) text-(--background) font-semibold"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? (isAr ? "تم النسخ" : "Copied") : (isAr ? "نسخ JSON" : "Copy JSON")}
            </button>
          </div>
          <pre dir="ltr" className="p-4 max-h-72 overflow-auto font-mono text-xs sm:text-sm leading-6">
            <code>{jsonOutput}</code>
          </pre>
        </div>

        <div className="p-4 rounded-xl border border-(--card-border) bg-(--card-bg) space-y-2">
          <h2 className="text-xs font-bold uppercase tracking-wider text-(--text-muted)">
            {isAr ? "الاختصارات المضافة" : "Configured Shortcuts"}
          </h2>
          {entries.length === 0 ? (
            <p className="text-xs text-(--text-muted)">No shortcuts yet.</p>
          ) : (
            entries.map((entry, idx) => (
              <div
                key={`${entry.key}-${entry.command}-${idx}`}
                dir="ltr"
                className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-(--background) border border-(--card-border) text-xs"
              >
                <div className="min-w-0">
                  <kbd className="px-2 py-0.5 rounded bg-(--primary)/15 text-(--primary) font-mono font-bold me-2">
                    {entry.key}
                  </kbd>
                  <span className="font-mono text-(--foreground) break-all">{entry.command}</span>
                </div>
                <button
                  type="button"
                  onClick={() => removeEntry(idx)}
                  aria-label="Remove shortcut"
                  className="text-(--text-muted) hover:text-red-500 p-1 shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
