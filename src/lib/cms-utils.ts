import type { MediaItem } from "@/types/cms";

export function resolveRowsOrFallback<T>(
  res: { data: T[] | null; error: unknown },
  fallback: T[]
): T[] {
  if (!res.error && Array.isArray(res.data)) {
    return res.data;
  }
  return fallback;
}

export function sortMediaItemsForDisplay(items: MediaItem[]): MediaItem[] {
  return [...items].sort((a, b) => {
    const dateCmp = (b.published_date ?? "").localeCompare(a.published_date ?? "");
    if (dateCmp !== 0) return dateCmp;
    const createdCmp = (b.created_at ?? "").localeCompare(a.created_at ?? "");
    if (createdCmp !== 0) return createdCmp;
    return (a.sort_order ?? 0) - (b.sort_order ?? 0);
  });
}
