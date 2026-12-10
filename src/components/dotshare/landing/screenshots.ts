// Screenshot slots on the DotShare landing page.
//
// To add a screenshot: save it as public/products/dotshare/<id>.webp, set its real
// width and height here and switch `ready` to true. Until then the slot shows a
// labelled placeholder in development and nothing in production, so the live page
// never shows an empty frame.

export type DotShareShotId =
  | "preview-table"
  | "cli"
  | "vscode-library"
  | "failure-email"
  | "dashboard-connections";

export type DotShareShot = {
  ready: boolean;
  width: number;
  height: number;
  /** What to capture, shown on the development placeholder. */
  brief: string;
};

export const DOTSHARE_SHOTS: Record<DotShareShotId, DotShareShot> = {
  "preview-table": {
    ready: true,
    width: 1029,
    height: 826,
    brief:
      "Claude Code (or another agent) showing a DotShare preview table for 2–3 accounts: text per account, character counts and the X cost line.",
  },
  cli: {
    ready: true,
    width: 889,
    height: 478,
    brief: "Terminal running `dotshare-agent doctor --check-accounts` with a few connected accounts (hide tokens).",
  },
  "vscode-library": {
    ready: true,
    width: 1520,
    height: 885,
    brief: "VS Code with DotShare: Open Publishing Library, a saved draft selected and its preview visible.",
  },
  "failure-email": {
    ready: true,
    width: 1628,
    height: 418,
    brief: "The DotSuite 'scheduled post failed' email (platform, reason, what to do). Blur your address.",
  },
  "dashboard-connections": {
    ready: true,
    width: 1000,
    height: 720,
    brief: "dotsuite.dev dashboard → DotShare → connections card showing account, last check and last result.",
  },
};

export function dotShareShotSrc(id: DotShareShotId) {
  return `/products/dotshare/${id}.webp`;
}
