import { withAuth, NextRequestWithAuth } from "next-auth/middleware";
import createIntlMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { routing } from "./i18n/routing";
import { appDocuments, mobileAppIds } from "./config/mobile-apps";

// 1. Public pages that don't require login (exact match only — no wildcards)
const publicPages = [
  "/",
  "/search",
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
  "/verify-email",
  "/resend-verification",
  "/about",
  "/contact",
  "/pricing",
  "/terms",
  "/refund-policy",
  ...mobileAppIds.flatMap(app => appDocuments.map(document => `/${app}/${document}`)),
  "/privacy",
  "/dotshare/privacy",
  "/banned",
];

// Public page prefixes (allow sub-routes, e.g. /product/slug, /tools/vscode-extensions, /free-tools/env-validator)
const publicPrefixes = [
  "/product",
  "/tools",
  "/free-tools",
  "/compare",
  "/blog",
];

// 2. Protected pages that require authentication
const protectedPages = [
  "/dashboard",
  "/oauth",
  "/admin",
];

// 3. Internationalization proxy (formerly middleware)
const intlMiddleware = createIntlMiddleware(routing);

// 4. Auth proxy with NextAuth
const authMiddleware = withAuth(
  function onSuccess(req: NextRequestWithAuth) {
    const res = intlMiddleware(req);
    
    // ── Ban check ─────────────────────────────────────────────────────────────
    // We don't hit the DB here (Edge runtime) — instead we set a custom header
    // and let the dashboard Server Layout do the actual ban check.
    // The ban state is validated per-page-load in the layout server component.
    const token = req.nextauth?.token;
    
    // Forward the user's MongoDB ID to the layout for efficient server-side check
    if (token?.sub) {
      res.headers.set("x-user-id", token.sub);
    }
    
    return res;
  },
  {
    callbacks: {
      authorized: ({ token }) => token != null,
    },
    pages: {
      signIn: "/login",
    },
  }
);

const handleAuth = authMiddleware as unknown as (req: NextRequest) => ReturnType<typeof intlMiddleware>;

// ─── Pre-compiled Regex Patterns (performance: compile once, match many) ───

const localeSegment = `(${routing.locales.join("|")})`;

const publicPagesPattern = publicPages
  .map((p) => {
    if (p === "/") {
      return "(/|)"; // home page only
    }
    // escape special regex chars
    return p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  })
  .join("|");

const protectedPagesPattern = protectedPages
  .map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
  .join("|");

const publicPrefixesPattern = publicPrefixes
  .map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
  .join("|");

// Check protected pages first (includes sub-routes like /dashboard/profile)
const protectedPathnameRegex = RegExp(
  `^(/${localeSegment})?(${protectedPagesPattern})(/.*)?$`,
  "i"
);

// Exact match for public pages only (no sub-routes)
const publicPathnameRegex = RegExp(
  `^(/${localeSegment})?(${publicPagesPattern})$`,
  "i"
);

// Prefix match for public pages that allow sub-routes (e.g. /product/slug)
const publicPrefixRegex = RegExp(
  `^(/${localeSegment})?(${publicPrefixesPattern})(/.*)?$`,
  "i"
);

// Articles written only in English (blog posts, comparisons, Linux conversion guides):
// another locale's URL would serve English text under that locale's lang/dir, so it
// redirects to the /en page, which is also the canonical.
const englishOnlyRegex = RegExp(
  `^/(${routing.locales.filter((l) => l !== "en").join("|")})/((?:blog|compare)/[^/]+|free-tools/linux-converter/[^/]+)/?$`,
  "i"
);

// 5. Main proxy function to route requests
export default function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (process.env.MAINTENANCE_MODE === "true") {
    return new NextResponse("DotSuite is being upgraded. Please try again shortly.", {
      status: 503, headers: { "Retry-After": "60", "Cache-Control": "no-store" },
    });
  }
  if (pathname === "/api" || pathname.startsWith("/api/")) return NextResponse.next();

  const englishOnly = englishOnlyRegex.exec(pathname);
  if (englishOnly) {
    const url = req.nextUrl.clone();
    url.pathname = `/en/${englishOnly[2]}`;
    return NextResponse.redirect(url, 308);
  }

  // 1. Check protected pages first (auth required)
  if (protectedPathnameRegex.test(pathname)) {
    return handleAuth(req);
  }

  // 2. Check exact public pages
  if (publicPathnameRegex.test(pathname)) {
    return intlMiddleware(req);
  }

  // 3. Check public prefixes (allow sub-routes)
  if (publicPrefixRegex.test(pathname)) {
    return intlMiddleware(req);
  }

  // 4. Default: let Next.js serve the localized 404 page instead of redirecting unknown URLs to /login (prevents SEO soft-404s)
  return intlMiddleware(req);
}

export const config = {
  // Match all routes except API and static files
  matcher: ["/api/:path*", "/((?!api|_next|.*\\..*).*)"],
};
