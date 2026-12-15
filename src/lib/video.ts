export interface VideoSourceResult {
  kind: "direct" | "embed" | "external" | "invalid";
  provider: "mp4" | "youtube" | "tiktok" | "facebook" | "link" | "none";
  embedUrl: string;
}

const DIRECT_VIDEO_EXT_RE = /\.(mp4|webm|mov|m4v)(\?.*)?$/i;

function isSafeHttpUrl(raw: string): URL | null {
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function parseVideoSource(rawUrl: string): VideoSourceResult {
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed === "Bổ sung sau") {
    return { kind: "invalid", provider: "none", embedUrl: "" };
  }

  const parsed = isSafeHttpUrl(trimmed);
  if (!parsed) {
    return { kind: "invalid", provider: "none", embedUrl: "" };
  }

  const host = parsed.hostname.replace(/^www\./, "").toLowerCase();

  if (DIRECT_VIDEO_EXT_RE.test(parsed.pathname)) {
    return { kind: "direct", provider: "mp4", embedUrl: parsed.toString() };
  }

  if (host === "youtu.be") {
    const id = parsed.pathname.split("/").filter(Boolean)[0];
    if (id) {
      return {
        kind: "embed",
        provider: "youtube",
        embedUrl: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}`,
      };
    }
  }

  if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
    const parts = parsed.pathname.split("/").filter(Boolean);
    const id =
      parsed.searchParams.get("v") ||
      (parts[0] === "shorts" || parts[0] === "embed" ? parts[1] : undefined);
    if (id) {
      return {
        kind: "embed",
        provider: "youtube",
        embedUrl: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}`,
      };
    }
  }

  if (host === "tiktok.com" || host === "m.tiktok.com") {
    const match = parsed.pathname.match(/\/video\/(\d+)/);
    if (match?.[1]) {
      return {
        kind: "embed",
        provider: "tiktok",
        embedUrl: `https://www.tiktok.com/embed/v2/${match[1]}`,
      };
    }
  }

  if (host === "facebook.com" || host === "m.facebook.com" || host === "fb.watch") {
    return {
      kind: "embed",
      provider: "facebook",
      embedUrl: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(
        parsed.toString()
      )}&show_text=false`,
    };
  }

  return { kind: "external", provider: "link", embedUrl: parsed.toString() };
}
