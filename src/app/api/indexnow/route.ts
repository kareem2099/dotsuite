import { NextResponse } from "next/server";
import crypto from "crypto";
import { submitToIndexNow } from "@/lib/indexnow";

export async function POST(req: Request) {
  const secret = process.env.INTERNAL_API_SECRET;
  const provided = req.headers.get("x-internal-secret") ?? "";

  if (
    !secret ||
    provided.length !== secret.length ||
    !crypto.timingSafeEqual(Buffer.from(provided), Buffer.from(secret))
  ) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { urls?: unknown };
  try {
    body = (await req.json()) as { urls?: unknown };
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (!Array.isArray(body.urls) || body.urls.some((u) => typeof u !== "string")) {
    return NextResponse.json({ error: "urls must be an array of strings" }, { status: 400 });
  }

  const result = await submitToIndexNow(body.urls as string[]);
  return NextResponse.json(result, { status: result.submitted ? 200 : 502 });
}
