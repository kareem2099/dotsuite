import { NextResponse } from "next/server";

/**
 * Serves the IndexNow verification key at /api/indexnow/key.
 * Set INDEXNOW_KEY in your environment (32+ hex/alphanumeric characters).
 */
export async function GET() {
  const key = process.env.INDEXNOW_KEY?.trim();
  if (!key) {
    return new NextResponse("IndexNow key not configured", { status: 404 });
  }
  return new NextResponse(key, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
