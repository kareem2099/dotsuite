import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { parseRustError, rustInternal } from "@/lib/rust-api";
import { connectDB } from "@/lib/postgres";
import User from "@/models/User";

// What must be settled before the account can be deleted: live subscriptions and refund
// requests, plus payments the user can still ask to refund; and whether deleting asks for
// the account's password (accounts made with Google or GitHub may have none).
export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const response = await rustInternal("/internal/account/deletion-status", { method: "GET" }, session.user.id);
    if (!response.ok) {
      return NextResponse.json({ error: parseRustError(await response.text(), "Unable to check your account") }, { status: response.status });
    }
    await connectDB();
    const user = await User.findOne({ email: session.user.email }).select("+password");
    const has_password = Boolean(user?.password);
    return NextResponse.json({ ...(await response.json()), has_password }, { headers: { "Cache-Control": "private, no-store" } });
  } catch {
    return NextResponse.json({ error: "Billing service is unavailable. Try again in a few minutes." }, { status: 502 });
  }
}
