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
} as const;

export type MobileAppId = keyof typeof mobileApps;
export const appDocuments = ["terms", "privacy", "delete-account"] as const;
export type AppDocument = (typeof appDocuments)[number];
export const mobileAppIds = ["dotreminder", "dotshredzilla", "dotglide", "dotghostboard"] as const;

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
