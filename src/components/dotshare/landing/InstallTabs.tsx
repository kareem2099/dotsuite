"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import styles from "./dotshare-landing.module.css";

export type InstallTab = {
  id: string;
  label: string;
  commands: string[];
  note: string;
  links: { label: string; href: string }[];
};

export default function InstallTabs({ tabs, copyLabel, copiedLabel }: { tabs: InstallTab[]; copyLabel: string; copiedLabel: string }) {
  const [active, setActive] = useState(tabs[0]?.id);
  const [copied, setCopied] = useState(false);
  const tab = tabs.find((t) => t.id === active) ?? tabs[0];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(tab.commands.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard can be blocked; the commands stay selectable.
    }
  };

  return (
    <div className={styles.install}>
      <div className={styles.installTabs} role="tablist">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`install-tab-${t.id}`}
            aria-selected={t.id === tab.id}
            aria-controls={`install-panel-${t.id}`}
            className={styles.installTab}
            onClick={() => {
              setActive(t.id);
              setCopied(false);
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`install-panel-${tab.id}`} aria-labelledby={`install-tab-${tab.id}`}>
        <div className={styles.terminal} dir="ltr">
          <div className={styles.terminalBar}>
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <button type="button" className={styles.copyBtn} onClick={copy}>
              {copied ? <Check size={14} aria-hidden /> : <Copy size={14} aria-hidden />}
              {copied ? copiedLabel : copyLabel}
            </button>
          </div>
          <pre>
            <code>
              {tab.commands.map((line) => (
                <span key={line} className={styles.cmdLine}>
                  {line}
                </span>
              ))}
            </code>
          </pre>
        </div>
        <p className={styles.installNote}>{tab.note}</p>
        {tab.links.length > 0 && (
          <div className={styles.installLinks}>
            {tab.links.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                {link.label}
                <ArrowUpRight size={15} aria-hidden />
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
