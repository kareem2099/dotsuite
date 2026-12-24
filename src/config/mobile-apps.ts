export const mobileApps = {
  dotreminder: {
    name: "DotReminder",
    packageId: "com.FreeRave.remindme",
    repository: "kareem2099/DotReminder",
    screens: ["home", "add", "calendar"],
  },
  dotshredzilla: {
    name: "DotShredzilla",
    packageId: "com.FreeRave.shredzilla",
    repository: "kareem2099/Shredzilla",
    screens: ["home", "workout", "records"],
  },
  dotghostboard: {
    name: "DotGhostBoard",
    packageId: null,
    repository: "kareem2099/DotGhostBoard-Android",
    screens: ["android-history", "android-vault-detail", "android-vault-editor", "android-setup", "android-settings", "android-history-arabic"],
  },
  dotglide: {
    name: "dotglide",
    packageId: "com.dotglide.app",
    repository: "kareem2099/Glide",
    screens: ["home", "touchpad", "files"],
  },
  dotzizo: {
    name: "DotZizo",
    // Set to "dev.dotsuite.zizo" once the Google Play page is public; until then the page says "coming soon".
    packageId: null,
    repository: null,
    screens: ["home", "nitro", "garage"],
  },
} as const;

export type MobileAppId = keyof typeof mobileApps;
export const appDocuments = ["terms", "privacy", "delete-account"] as const;
export type AppDocument = (typeof appDocuments)[number];
export const mobileAppIds = ["dotreminder", "dotshredzilla", "dotglide", "dotghostboard", "dotzizo"] as const;

export function mobileProductPath(locale: string, app: MobileAppId) {
  const prefix = locale ? `/${locale}` : "";
  return `${prefix}/product/${app === "dotghostboard" ? "dotghostboard-android" : app}`;
}

export function mobileDocumentPath(locale: string, app: string, document: AppDocument) {
  return `/${locale}/${app}/${document}`;
}

export function mobileAsset(app: MobileAppId, image: string) {
  return `/products/${app}/${image}.webp`;
}
