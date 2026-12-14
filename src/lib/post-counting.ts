// Post counting and thread splitting, ported from DotShare (src/agent/preview.ts) so the
// free post checker gives the same numbers DotShare checks before it publishes.
// Keep this file in step with DotShare when its counting changes.

export type PostPlatform = "x" | "bluesky" | "mastodon" | "linkedin" | "discord" | "telegram" | "devto";

const URL_PATTERN = /https?:\/\/[^\s]+/giu;

// Conservative code-point counting for Bluesky; X uses documented weighted ranges.
// Emoji sequences can be over-counted, so a post shown as fitting always fits.
export function characterCount(text: string, platform: PostPlatform): number {
  if (platform === "x" || platform === "mastodon") {
    // Both count every link as 23 characters, whatever its length
    text = text.replace(URL_PATTERN, "x".repeat(23));
  }
  if (platform !== "x") return platform === "bluesky" ? [...text].length : text.length;
  return [...text].reduce((count, char) => {
    const point = char.codePointAt(0)!;
    const light =
      point <= 0x10ff ||
      (point >= 0x2000 && point <= 0x200d) ||
      (point >= 0x2010 && point <= 0x201f) ||
      (point >= 0x2032 && point <= 0x2037);
    return count + (light ? 1 : 2);
  }, 0);
}

// Splits a post into numbered parts that each fit `limit`, as DotShare's automatic threads do.
// Throws when a single link is longer than a whole post.
export function splitThread(text: string, platform: PostPlatform, limit: number): string[] {
  text = text.trim();
  if (characterCount(text, platform) <= limit) return [text];
  const budget = limit - 12; // room for the " (12/34)" suffix
  if (budget < 24) throw new Error("Platform character limit is too small for automatic threads.");
  // Links stay whole; other text splits on spaces, keeping line breaks
  const tokens = (text.match(/https?:\/\/[^\s]+|[^\s]+|\s+/gu) || []).flatMap((token) => {
    if (characterCount(token, platform) <= budget || /^https?:\/\//i.test(token)) return [token];
    return [...token]; // only words longer than a whole post are cut
  });
  const parts: string[] = [];
  let current = "";
  for (const token of tokens) {
    if (characterCount(token, platform) > budget) throw new Error("A link is too long for this platform.");
    if (characterCount(current + token, platform) > budget) {
      if (current.trim()) parts.push(current.trim());
      current = "";
    }
    if (!current && !token.trim()) continue;
    current += token;
  }
  if (current.trim()) parts.push(current.trim());
  if (parts.length > 100) throw new Error("Automatic threads are limited to 100 posts.");
  return parts.map((part, i) => `${part} (${i + 1}/${parts.length})`);
}
