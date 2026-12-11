import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { parseRustError, rustInternal } from "@/lib/rust-api";

// The signed-in user asks for a refund of one of their payments. Core checks that the
// payment is theirs, paid, not refunded and within the refund window; staff decide.
export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (request.headers.get("origin") !== new URL(request.url).origin) {
    return NextResponse.json({ error: "Invalid request origin" }, { status: 403 });
  }
  let body: Record<string, unknown>;
  try { body = await request.json(); } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
  const { payment_kind, payment_id, reason } = body ?? {};
  if (!body || typeof body !== "object" || Object.keys(body).some(key => !["payment_kind", "payment_id", "reason"].includes(key))
    || !["order", "invoice"].includes(String(payment_kind)) || typeof payment_id !== "string" || !/^[A-Za-z0-9_-]{1,64}$/.test(payment_id)
    || (reason !== undefined && (typeof reason !== "string" || reason.length > 2000))) {
    return NextResponse.json({ error: "Invalid refund request" }, { status: 400 });
  }
  try {
    const response = await rustInternal("/internal/billing/refund-requests", {
      method: "POST", body: JSON.stringify({ payment_kind, payment_id, reason }),
    }, session.user.id);
    if (!response.ok) {
      return NextResponse.json({ error: parseRustError(await response.text(), "Unable to request a refund") }, { status: response.status });
    }
    return NextResponse.json(await response.json(), { status: 201 });
  } catch {
    return NextResponse.json({ error: "Billing service is unavailable. Try again in a few minutes." }, { status: 502 });
  }
}
