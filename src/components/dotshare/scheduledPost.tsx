// A scheduled post as Core's `GET /v1/posts` returns it, and how a failure is shown.

export type PostStatus = "pending" | "dispatched" | "published" | "failed";

export interface ScheduledPost {
  id: string;
  text: string;
  platforms: string[];
  status: PostStatus;
  scheduled_at: string;
  has_media: boolean;
  last_error?: string;
  advice?: string;
}

const str = (value: unknown): string | undefined =>
  typeof value === "string" && value ? value : undefined;

/** Core sends `id` and `text_preview`; older answers used `_id` and `text`. */
export function toScheduledPost(raw: Record<string, unknown>): ScheduledPost {
  return {
    id: str(raw.id) ?? str(raw._id) ?? "",
    text: str(raw.text_preview) ?? str(raw.text) ?? "",
    platforms: Array.isArray(raw.platforms) ? raw.platforms.map(String) : [],
    status: (str(raw.status) ?? "pending") as PostStatus,
    scheduled_at: str(raw.scheduled_at) ?? "",
    has_media: raw.has_media === true,
    last_error: str(raw.last_error),
    advice: str(raw.advice),
  };
}

/** The posts in an answer from `/api/posts`. */
export function postsFrom(data: unknown): ScheduledPost[] {
  const list = Array.isArray(data)
    ? data
    : Array.isArray((data as { posts?: unknown })?.posts)
      ? (data as { posts: unknown[] }).posts
      : [];
  return list
    .filter((p): p is Record<string, unknown> => typeof p === "object" && p !== null)
    .map(toScheduledPost);
}

/** Why a post failed and what to do about it. */
export function PostFailure({ post, compact = false }: { post: ScheduledPost; compact?: boolean }) {
  if (!post.last_error) return null;
  return (
    <div className={compact ? "mt-1.5 text-xs" : "mt-2 text-xs"}>
      <p className={compact ? "text-red-400 line-clamp-2" : "text-red-400"}>{post.last_error}</p>
      {post.advice && (
        <p className="mt-1 text-(--text-muted)">
          <span className="font-medium">What to do:</span> {post.advice}
        </p>
      )}
    </div>
  );
}
