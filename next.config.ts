import createNextIntlPlugin from "next-intl/plugin";
import type { NextConfig } from "next";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

// 💡 Smart CSP: Allow WebSockets in Development for HMR
const isDev = process.env.NODE_ENV !== "production";

const nextConfig: NextConfig = {
  reactCompiler: true,
  experimental: {
    agentUpgrade: "security",
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/:locale(en|ar|fr|de|ru)/dotshredzilla",
        destination: "/:locale/product/dotshredzilla",
        permanent: true,
      },
      {
        source: "/:locale(en|ar|fr|de|ru)/dotglide",
        destination: "/:locale/product/dotglide",
        permanent: true,
      },
      {
        source: "/:locale(en|ar|fr|de|ru)/dotreminder",
        destination: "/:locale/product/dotreminder",
        permanent: true,
      },
      {
        source: "/:locale(en|ar|fr|de|ru)/dotghostboard",
        destination: "/:locale/product/dotghostboard-android",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/:key([a-fA-F0-9]{16,128}).txt",
        destination: "/api/indexnow/key/:key",
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/manifest.json",
        headers: [
          {
            key: "Content-Type",
            value: "application/manifest+json",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=86400",
          },
        ],
      },
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "X-DNS-Prefetch-Control",
            value: "on",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' https: data: blob:",
              "font-src 'self'",
              `connect-src 'self' https://vitals.vercel-insights.com${isDev ? " http://127.0.0.1:* http://localhost:* ws: wss:" : ""}`,
              "frame-ancestors 'none'",
              "base-uri 'self'",
              "form-action 'self'",
            ].join("; "),
          },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);