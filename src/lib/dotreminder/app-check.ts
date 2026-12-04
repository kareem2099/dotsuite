import { getApps, initializeApp } from "firebase-admin/app";
import { getAppCheck } from "firebase-admin/app-check";

const PROJECT_NUMBER = "12141681876";
const ANDROID_APP_ID = "1:12141681876:android:daa2dfadf650b7f8cc6f41";
const APP_NAME = "dotreminder-app-check-verifier";

export async function verifyDotReminderApp(
  token: string | null,
): Promise<"verified" | "missing" | "invalid"> {
  if (token === null) return "missing";
  if (token.length > 8192 || !/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(token)) {
    return "invalid";
  }

  try {
    // App Check audiences use the Firebase project number.
    const app = getApps().find(candidate => candidate.name === APP_NAME)
      ?? initializeApp({ projectId: PROJECT_NUMBER }, APP_NAME);
    const claims = await getAppCheck(app).verifyToken(token);
    return claims.appId === ANDROID_APP_ID ? "verified" : "invalid";
  } catch {
    return "invalid";
  }
}
