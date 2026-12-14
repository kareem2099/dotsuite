"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CopyCommandButton({ command, label = "Copy" }: { command: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-(--primary) text-(--background) text-xs font-semibold hover:bg-(--primary-hover) transition-colors shrink-0"
    >
      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
      <span>{copied ? "Copied!" : label}</span>
    </button>
  );
}
