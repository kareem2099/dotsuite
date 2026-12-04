import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

/**
 * Serves the IndexNow verification key at /<INDEXNOW_KEY>.txt (via next.config.ts rewrite)
 * and at /api/indexnow/key. Root placement is required by IndexNow to authorize all site URLs.
 */
export async function GET(req: NextRequest) {
  const key = process.env.INDEXNOW_KEY?.trim();
  if (!key) {
    return new NextResponse("IndexNow key not configured", { status: 404 });
  }

  const requested = req.nextUrl.searchParams.get("k");
  if (requested !== null && requested !== key) {
    return new NextResponse("Not found", { status: 404 });
  }

  return new NextResponse(key, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
