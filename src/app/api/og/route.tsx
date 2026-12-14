import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

// ─── Brand palette ────────────────────────────────────────────────────────────
const COLORS = {
  bg: "#0a0a0a",
  card: "#111111",
  border: "rgba(255,255,255,0.08)",
  primary: "#10b981",
  primaryGlow: "rgba(16,185,129,0.15)",
  white: "#ffffff",
  muted: "#a1a1aa",
  mutedDark: "#71717a",
};

// ─── Category badge config ────────────────────────────────────────────────────
const CATEGORY_CONFIG: Record<
  string,
  { label: string; color: string; bg: string; icon: string }
> = {
  vscode: {
    label: "VS Code Extension",
    color: "#60a5fa",
    bg: "rgba(96,165,250,0.14)",
    icon: "⚡",
  },
  python: {
    label: "Python & Linux Tool",
    color: "#fbbf24",
    bg: "rgba(251,191,36,0.14)",
    icon: "🐍",
  },
  nextjs: {
    label: "Next.js Solution",
    color: "#e2e8f0",
    bg: "rgba(226,232,240,0.12)",
    icon: "▲",
  },
  android: {
    label: "Android App",
    color: "#34d399",
    bg: "rgba(52,211,153,0.14)",
    icon: "📱",
  },
  docs: {
    label: "Documentation",
    color: "#a78bfa",
    bg: "rgba(167,139,250,0.14)",
    icon: "📚",
  },
  blog: {
    label: "Engineering Guide",
    color: "#38bdf8",
    bg: "rgba(56,189,248,0.14)",
    icon: "✍️",
  },
  compare: {
    label: "Tool Comparison",
    color: "#fb923c",
    bg: "rgba(251,146,60,0.14)",
    icon: "⚖️",
  },
  default: {
    label: "Developer Tool",
    color: COLORS.primary,
    bg: COLORS.primaryGlow,
    icon: "🛠",
  },
};

// ─── Dynamic font loader (Arabic / Cyrillic / Latin) with module cache ───────
const fontCache = new Map<string, ArrayBuffer>();

async function loadGoogleFont(family: string, weight: number, text: string): Promise<ArrayBuffer | null> {
  const cacheKey = `${family}:${weight}:${text.slice(0, 64)}`;
  const cached = fontCache.get(cacheKey);
  if (cached) return cached;

  try {
    const cssUrl = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:wght@${weight}&text=${encodeURIComponent(text)}`;
    const cssRes = await fetch(cssUrl, {
      headers: {
        // Older UA returns TTF/WOFF compatible with Satori instead of WOFF2
        "User-Agent": "Mozilla/5.0 (Macintosh; U; Intel Mac OS X 10_6_8; de-at) AppleWebKit/533.21.1 (KHTML, like Gecko) Version/5.0.5 Safari/533.21.1",
      },
      signal: AbortSignal.timeout(2500),
    });
    if (!cssRes.ok) return null;
    const css = await cssRes.text();
    const match = css.match(/src:\s*url\(([^)]+)\)\s*format\(['"](truetype|opentype|woff)['"]\)/);
    if (!match?.[1]) return null;

    const fontRes = await fetch(match[1], { signal: AbortSignal.timeout(2500) });
    if (!fontRes.ok) return null;
    const buf = await fontRes.arrayBuffer();
    if (fontCache.size > 40) fontCache.clear();
    fontCache.set(cacheKey, buf);
    return buf;
  } catch {
    return null;
  }
}

const ARABIC_RE = /[\u0600-\u06FF\u0750-\u077F]/;
const CYRILLIC_RE = /[\u0400-\u04FF]/;

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);

    const title = (searchParams.get("title") || "dotsuite").slice(0, 110);
    const subtitle = (searchParams.get("subtitle") || "Developer Productivity Tools").slice(0, 170);
    const category = searchParams.get("category") || "default";
    const brand = (searchParams.get("brand") || "dotsuite.dev").slice(0, 40);

    const cat = CATEGORY_CONFIG[category] ?? CATEGORY_CONFIG.default;
    const fullText = `${title} ${subtitle} ${brand} ${cat.label}`;
    const hasArabic = ARABIC_RE.test(fullText);
    const hasCyrillic = CYRILLIC_RE.test(fullText);

    const fonts: Array<{ name: string; data: ArrayBuffer; weight: 400 | 700; style: "normal" }> = [];
    let fontFamily = "sans-serif";

    if (hasArabic) {
      // Cairo avoids OpenType GSUB lookupType 5 substFormat 3, which Satori cannot parse in Noto Sans Arabic
      const [arReg, arBold] = await Promise.all([
        loadGoogleFont("Cairo", 400, fullText),
        loadGoogleFont("Cairo", 700, fullText),
      ]);
      if (arReg) fonts.push({ name: "Cairo", data: arReg, weight: 400, style: "normal" });
      if (arBold) fonts.push({ name: "Cairo", data: arBold, weight: 700, style: "normal" });
      if (fonts.length > 0) fontFamily = "Cairo, sans-serif";
    } else if (hasCyrillic) {
      const [ruReg, ruBold] = await Promise.all([
        loadGoogleFont("Noto Sans", 400, fullText),
        loadGoogleFont("Noto Sans", 700, fullText),
      ]);
      if (ruReg) fonts.push({ name: "NotoSans", data: ruReg, weight: 400, style: "normal" });
      if (ruBold) fonts.push({ name: "NotoSans", data: ruBold, weight: 700, style: "normal" });
      if (fonts.length > 0) fontFamily = "NotoSans, sans-serif";
    }

    return new ImageResponse(
      (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            backgroundColor: COLORS.bg,
            position: "relative",
            overflow: "hidden",
            fontFamily,
          }}
        >
          {/* Background grid pattern */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: `
                linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
              `,
              backgroundSize: "60px 60px",
              display: "flex",
            }}
          />

          {/* Primary glow top-left */}
          <div
            style={{
              position: "absolute",
              top: "-120px",
              left: "-80px",
              width: "520px",
              height: "520px",
              borderRadius: "50%",
              background: `radial-gradient(circle, ${COLORS.primaryGlow} 0%, transparent 70%)`,
              display: "flex",
            }}
          />

          {/* Secondary glow bottom-right */}
          <div
            style={{
              position: "absolute",
              bottom: "-100px",
              right: "-60px",
              width: "420px",
              height: "420px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)",
              display: "flex",
            }}
          />

          {/* Main card */}
          <div
            style={{
              position: "relative",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              width: "100%",
              height: "100%",
              padding: "56px 72px",
            }}
          >
            {/* Top row */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "10px",
                    background: COLORS.primary,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "22px",
                    fontWeight: 700,
                    color: "#000",
                  }}
                >
                  d
                </div>
                <span
                  style={{
                    fontSize: "26px",
                    fontWeight: 700,
                    color: COLORS.white,
                    letterSpacing: "-0.5px",
                  }}
                >
                  {brand}
                </span>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "8px 18px",
                  borderRadius: "999px",
                  background: cat.bg,
                  border: `1px solid ${cat.color}40`,
                  fontSize: "18px",
                  color: cat.color,
                  fontWeight: 700,
                }}
              >
                <span style={{ fontSize: "16px" }}>{cat.icon}</span>
                {cat.label}
              </div>
            </div>

            {/* Center: Main title + subtitle */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: hasArabic ? "flex-end" : "flex-start",
                textAlign: hasArabic ? "right" : "left",
                gap: "20px",
                flex: 1,
                justifyContent: "center",
                paddingTop: "16px",
              }}
            >
              <div
                style={{
                  fontSize: title.length > 42 ? "48px" : title.length > 22 ? "60px" : "74px",
                  fontWeight: 700,
                  color: COLORS.white,
                  lineHeight: 1.12,
                  letterSpacing: hasArabic ? "0" : "-1.5px",
                  maxWidth: "980px",
                }}
              >
                {title}
              </div>

              <div
                style={{
                  fontSize: "26px",
                  color: COLORS.muted,
                  fontWeight: 400,
                  lineHeight: 1.4,
                  maxWidth: "860px",
                }}
              >
                {subtitle}
              </div>
            </div>

            {/* Bottom row: Stats pills */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", gap: "12px" }}>
                {[
                  { label: "15 Tools & Apps", color: COLORS.primary },
                  { label: "13,000+ Downloads", color: "#818cf8" },
                  { label: "Open Source", color: COLORS.muted },
                ].map((pill) => (
                  <div
                    key={pill.label}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      padding: "6px 16px",
                      borderRadius: "999px",
                      border: `1px solid ${COLORS.border}`,
                      background: "rgba(255,255,255,0.04)",
                      fontSize: "16px",
                      color: pill.color,
                      fontWeight: 700,
                    }}
                  >
                    {pill.label}
                  </div>
                ))}
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  fontSize: "18px",
                  color: COLORS.mutedDark,
                  fontWeight: 400,
                }}
              >
                <div
                  style={{
                    width: "32px",
                    height: "2px",
                    background: COLORS.primary,
                    display: "flex",
                  }}
                />
                dotsuite.dev
              </div>
            </div>
          </div>
        </div>
      ),
      {
        width: 1200,
        height: 630,
        ...(fonts.length > 0 ? { fonts } : {}),
        headers: {
          "Cache-Control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400",
        },
      }
    );
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : "Unknown error";
    console.error("OG image generation failed:", message);
    return new Response(`Failed to generate OG image: ${message}`, {
      status: 500,
    });
  }
}
