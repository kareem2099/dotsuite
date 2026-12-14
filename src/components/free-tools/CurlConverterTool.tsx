"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";

const SAMPLE_CURL = `curl -X POST 'https://api.dotsuite.dev/v1/posts?draft=true' \\
  -H 'Authorization: Bearer your_api_key_here' \\
  -H 'Content-Type: application/json' \\
  -d '{"title":"DotFetch v2.2","platforms":["x","linkedin","bluesky"]}'`;

interface ParsedCurl {
  method: string;
  url: string;
  headers: Record<string, string>;
  body: string | null;
  error?: string;
}

function tokenizeShell(command: string): string[] {
  const cleaned = command.replace(/\\\r?\n/g, " ").trim();
  const tokens: string[] = [];
  let current = "";
  let quote: "'" | '"' | null = null;
  let escape = false;

  for (let i = 0; i < cleaned.length; i++) {
    const ch = cleaned[i];
    if (escape) {
      current += ch;
      escape = false;
      continue;
    }
    if (ch === "\\" && quote !== "'") {
      escape = true;
      continue;
    }
    if (quote) {
      if (ch === quote) quote = null;
      else current += ch;
      continue;
    }
    if (ch === "'" || ch === '"') {
      quote = ch;
      continue;
    }
    if (/\s/.test(ch)) {
      if (current) {
        tokens.push(current);
        current = "";
      }
      continue;
    }
    current += ch;
  }
  if (current) tokens.push(current);
  return tokens;
}

function parseCurl(raw: string): ParsedCurl {
  const tokens = tokenizeShell(raw);
  if (tokens.length === 0) {
    return { method: "GET", url: "", headers: {}, body: null, error: "Paste a cURL command to convert." };
  }

  let method = "";
  let url = "";
  const headers: Record<string, string> = {};
  const dataParts: string[] = [];

  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (i === 0 && t.toLowerCase() === "curl") continue;

    if ((t === "-X" || t === "--request") && tokens[i + 1]) {
      method = tokens[++i].toUpperCase();
    } else if ((t === "-H" || t === "--header") && tokens[i + 1]) {
      const h = tokens[++i];
      const colon = h.indexOf(":");
      if (colon > 0) {
        headers[h.slice(0, colon).trim()] = h.slice(colon + 1).trim();
      }
    } else if (
      (t === "-d" || t === "--data" || t === "--data-raw" || t === "--data-binary" || t === "--data-urlencode") &&
      tokens[i + 1]
    ) {
      dataParts.push(tokens[++i]);
    } else if ((t === "-u" || t === "--user") && tokens[i + 1]) {
      const creds = tokens[++i];
      headers["Authorization"] = `Basic ${typeof btoa === "function" ? btoa(creds) : creds}`;
    } else if ((t === "-b" || t === "--cookie") && tokens[i + 1]) {
      headers["Cookie"] = tokens[++i];
    } else if ((t === "-A" || t === "--user-agent") && tokens[i + 1]) {
      headers["User-Agent"] = tokens[++i];
    } else if (/^https?:\/\//i.test(t) || (!t.startsWith("-") && !url && t.includes("."))) {
      url = /^https?:\/\//i.test(t) ? t : `https://${t}`;
    }
  }

  const body = dataParts.length > 0 ? dataParts.join("&") : null;
  if (!method) method = body ? "POST" : "GET";
  if (!url) {
    return { method, url: "", headers, body, error: "Could not find a URL in this cURL command." };
  }

  return { method, url, headers, body };
}

function tryJson(str: string | null): unknown | null {
  if (!str) return null;
  try {
    return JSON.parse(str);
  } catch {
    return null;
  }
}

function generateCode(parsed: ParsedCurl, lang: "fetch" | "axios" | "python" | "go"): string {
  if (parsed.error) return `// ${parsed.error}`;
  const jsonBody = tryJson(parsed.body);
  const hasHeaders = Object.keys(parsed.headers).length > 0;

  if (lang === "fetch") {
    const lines = [`const response = await fetch(${JSON.stringify(parsed.url)}, {`];
    lines.push(`  method: ${JSON.stringify(parsed.method)},`);
    if (hasHeaders) {
      lines.push(`  headers: ${JSON.stringify(parsed.headers, null, 2).replace(/\n/g, "\n  ")},`);
    }
    if (parsed.body !== null) {
      lines.push(
        jsonBody !== null
          ? `  body: JSON.stringify(${JSON.stringify(jsonBody, null, 2).replace(/\n/g, "\n  ")}),`
          : `  body: ${JSON.stringify(parsed.body)},`
      );
    }
    lines.push("});", "", "const data = await response.json();", "console.log(data);");
    return lines.join("\n");
  }

  if (lang === "axios") {
    const lines = ['import axios from "axios";', "", "const { data } = await axios({"];
    lines.push(`  method: ${JSON.stringify(parsed.method.toLowerCase())},`);
    lines.push(`  url: ${JSON.stringify(parsed.url)},`);
    if (hasHeaders) {
      lines.push(`  headers: ${JSON.stringify(parsed.headers, null, 2).replace(/\n/g, "\n  ")},`);
    }
    if (parsed.body !== null) {
      lines.push(
        jsonBody !== null
          ? `  data: ${JSON.stringify(jsonBody, null, 2).replace(/\n/g, "\n  ")},`
          : `  data: ${JSON.stringify(parsed.body)},`
      );
    }
    lines.push("});", "console.log(data);");
    return lines.join("\n");
  }

  if (lang === "python") {
    const lines = ["import requests", ""];
    if (hasHeaders) {
      lines.push(`headers = ${JSON.stringify(parsed.headers, null, 2)}`, "");
    }
    if (jsonBody !== null) {
      lines.push(`payload = ${JSON.stringify(jsonBody, null, 2)}`, "");
    } else if (parsed.body !== null) {
      lines.push(`payload = ${JSON.stringify(parsed.body)}`, "");
    }
    const args = [JSON.stringify(parsed.url)];
    if (hasHeaders) args.push("headers=headers");
    if (jsonBody !== null) args.push("json=payload");
    else if (parsed.body !== null) args.push("data=payload");
    lines.push(
      `response = requests.${parsed.method.toLowerCase()}(${args.join(", ")})`,
      "print(response.status_code, response.json())"
    );
    return lines.join("\n");
  }

  // Go net/http
  const lines = [
    "package main",
    "",
    'import (',
    '  "fmt"',
    '  "io"',
    '  "net/http"',
    ...(parsed.body ? ['  "strings"'] : []),
    ")",
    "",
    "func main() {",
  ];
  if (parsed.body) {
    lines.push(`  body := strings.NewReader(${JSON.stringify(parsed.body)})`);
    lines.push(`  req, _ := http.NewRequest(${JSON.stringify(parsed.method)}, ${JSON.stringify(parsed.url)}, body)`);
  } else {
    lines.push(`  req, _ := http.NewRequest(${JSON.stringify(parsed.method)}, ${JSON.stringify(parsed.url)}, nil)`);
  }
  for (const [k, v] of Object.entries(parsed.headers)) {
    lines.push(`  req.Header.Set(${JSON.stringify(k)}, ${JSON.stringify(v)})`);
  }
  lines.push(
    "  resp, err := http.DefaultClient.Do(req)",
    "  if err != nil { panic(err) }",
    "  defer resp.Body.Close()",
    "  resBody, _ := io.ReadAll(resp.Body)",
    "  fmt.Println(string(resBody))",
    "}"
  );
  return lines.join("\n");
}

export default function CurlConverterTool({ locale }: { locale: string }) {
  const isAr = locale === "ar";
  const [curlInput, setCurlInput] = useState(SAMPLE_CURL);
  const [target, setTarget] = useState<"fetch" | "axios" | "python" | "go">("fetch");
  const [copied, setCopied] = useState(false);

  const parsed = useMemo(() => parseCurl(curlInput), [curlInput]);
  const code = useMemo(() => generateCode(parsed, target), [parsed, target]);

  const copyCode = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-6">
      {/* Parsed Inspector Bar */}
      {!parsed.error && (
        <div className="p-4 rounded-xl border border-(--card-border) bg-(--card-bg) flex flex-wrap items-center gap-3 text-sm" dir="ltr">
          <span className="px-2.5 py-1 rounded-md font-mono font-bold text-xs bg-(--primary)/15 text-(--primary) border border-(--primary)/30">
            {parsed.method}
          </span>
          <code className="text-xs sm:text-sm break-all text-(--foreground) flex-1">{parsed.url}</code>
          <span className="text-xs text-(--text-muted)">
            {Object.keys(parsed.headers).length} headers · {parsed.body ? `${parsed.body.length}B body` : "no body"}
          </span>
        </div>
      )}

      {/* Dual Pane */}
      <div className="grid lg:grid-cols-2 gap-4">
        <div className="flex flex-col rounded-xl border border-(--card-border) bg-(--card-bg) overflow-hidden">
          <div className="px-4 py-2.5 border-b border-(--card-border) flex items-center justify-between text-xs font-semibold text-(--text-muted)">
            <span className="flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5" />
              {isAr ? "أمر cURL" : "cURL Command"}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setCurlInput(SAMPLE_CURL)}
                className="hover:text-(--primary)"
              >
                {isAr ? "مثال" : "Sample"}
              </button>
              <button
                type="button"
                onClick={() => setCurlInput("")}
                className="hover:text-(--primary)"
              >
                {isAr ? "مسح" : "Clear"}
              </button>
            </div>
          </div>
          <textarea
            value={curlInput}
            onChange={(e) => setCurlInput(e.target.value)}
            dir="ltr"
            spellCheck={false}
            placeholder="curl -X GET https://api.example.com/users"
            aria-label="cURL command input"
            className="w-full h-80 p-4 bg-transparent font-mono text-xs sm:text-sm leading-6 focus:outline-none resize-y"
          />
        </div>

        <div className="flex flex-col rounded-xl border border-(--card-border) bg-(--card-bg) overflow-hidden">
          <div className="px-3 py-2 border-b border-(--card-border) flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-1">
              {(
                [
                  ["fetch", "JS fetch"],
                  ["axios", "Axios"],
                  ["python", "Python"],
                  ["go", "Go"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTarget(id)}
                  className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                    target === id
                      ? "bg-(--primary) text-(--background)"
                      : "text-(--text-muted) hover:text-(--foreground)"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={copyCode}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-(--card-border) hover:border-(--primary) hover:text-(--primary) font-semibold transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? (isAr ? "تم النسخ" : "Copied") : (isAr ? "نسخ الكود" : "Copy")}
            </button>
          </div>
          <pre
            dir="ltr"
            className="w-full h-80 p-4 overflow-auto font-mono text-xs sm:text-sm leading-6 text-(--foreground)"
          >
            <code>{code}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
