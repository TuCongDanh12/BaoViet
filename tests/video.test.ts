import { describe, expect, it } from "vitest";
import { parseVideoSource } from "@/lib/video";

describe("parseVideoSource", () => {
  it("parses YouTube watch, short, and shorts URLs into nocookie embed", () => {
    expect(parseVideoSource("https://www.youtube.com/watch?v=dQw4w9WgXcQ")).toEqual({
      kind: "embed",
      provider: "youtube",
      embedUrl: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ",
    });
    expect(parseVideoSource("https://youtu.be/dQw4w9WgXcQ")).toEqual({
      kind: "embed",
      provider: "youtube",
      embedUrl: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ",
    });
    expect(parseVideoSource("https://www.youtube.com/shorts/abcDEF12345")).toEqual({
      kind: "embed",
      provider: "youtube",
      embedUrl: "https://www.youtube-nocookie.com/embed/abcDEF12345",
    });
  });

  it("parses TikTok video URLs into TikTok embed v2", () => {
    expect(
      parseVideoSource("https://www.tiktok.com/@baovietgialai/video/7345678901234567890")
    ).toEqual({
      kind: "embed",
      provider: "tiktok",
      embedUrl: "https://www.tiktok.com/embed/v2/7345678901234567890",
    });
  });

  it("parses Facebook video and fb.watch URLs into Facebook video plugin", () => {
    const res = parseVideoSource("https://www.facebook.com/baoviet/videos/123456789/");
    expect(res.kind).toBe("embed");
    expect(res.provider).toBe("facebook");
    expect(res.embedUrl).toContain("https://www.facebook.com/plugins/video.php?href=");

    const shortRes = parseVideoSource("https://fb.watch/xyz123/");
    expect(shortRes.kind).toBe("embed");
    expect(shortRes.provider).toBe("facebook");
  });

  it("detects direct uploaded video files and rejects unsafe or placeholder strings", () => {
    expect(
      parseVideoSource("https://demo.supabase.co/storage/v1/object/public/media/clip.mp4")
    ).toEqual({
      kind: "direct",
      provider: "mp4",
      embedUrl: "https://demo.supabase.co/storage/v1/object/public/media/clip.mp4",
    });
    expect(parseVideoSource("javascript:alert(1)").kind).toBe("invalid");
    expect(parseVideoSource("Bổ sung sau").kind).toBe("invalid");
  });
});
