import { afterEach, describe, expect, it } from "vitest";
import { DEFAULT_LANDING_DATA } from "@/lib/defaults";
import { getLandingPageData, resolveRowsOrFallback, sortMediaItemsForDisplay } from "@/lib/data";
import { validateMediaUploadFile } from "@/lib/supabase/storage";
import { POST } from "@/app/api/leads/route";

describe("data loader, upload validator, and leads API", () => {
  const originalUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const originalKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  afterEach(() => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = originalUrl;
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = originalKey;
  });

  it("falls back to DEFAULT_LANDING_DATA when Supabase env vars are missing", async () => {
    delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    delete process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    const data = await getLandingPageData();
    expect(data).toEqual(DEFAULT_LANDING_DATA);
  });

  it("validates upload MIME types and file size limits", () => {
    expect(
      validateMediaUploadFile({ type: "application/pdf", size: 1024 }, "image")
    ).toContain("định dạng");
    expect(
      validateMediaUploadFile({ type: "image/jpeg", size: 6 * 1024 * 1024 }, "image")
    ).toContain("5MB");
    expect(
      validateMediaUploadFile({ type: "video/mp4", size: 26 * 1024 * 1024 }, "video")
    ).toContain("25MB");
    expect(
      validateMediaUploadFile({ type: "image/jpeg", size: 1024 * 1024 }, "image")
    ).toBeNull();
  });

  it("returns 400 on invalid lead payload and 503 when Supabase is not configured", async () => {
    delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    delete process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    const badReq = new Request("http://localhost/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ full_name: "", phone: "123" }),
    });
    const badRes = await POST(badReq);
    expect(badRes.status).toBe(400);

    const goodReq = new Request("http://localhost/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        full_name: "Trần Thị B",
        phone: "0987654321",
        birth_year: "1988",
        solution_interest: "Hưu trí an nhàn",
        preferred_advisor: "Bất kỳ",
      }),
    });
    const goodRes = await POST(goodReq);
    expect(goodRes.status).toBe(503);
    const json = (await goodRes.json()) as { ok: boolean; error: string };
    expect(json.ok).toBe(false);
    expect(json.error).toContain("Supabase");
  });

  it("preserves intentionally empty tables instead of resurrecting defaults", () => {
    const emptyOk = resolveRowsOrFallback(
      { data: [], error: null },
      DEFAULT_LANDING_DATA.mediaItems
    );
    expect(emptyOk).toEqual([]);

    const errored = resolveRowsOrFallback(
      { data: null, error: new Error("db error") },
      DEFAULT_LANDING_DATA.mediaItems
    );
    expect(errored).toEqual(DEFAULT_LANDING_DATA.mediaItems);
  });

  it("orders newer media items ahead of older seeded items", () => {
    const older = {
      ...DEFAULT_LANDING_DATA.mediaItems[3],
      id: "old",
      published_date: "2021-07-01",
      sort_order: 4,
    };
    const newer = {
      ...DEFAULT_LANDING_DATA.mediaItems[0],
      id: "new",
      published_date: "2026-12-15",
      sort_order: 7,
    };
    expect(sortMediaItemsForDisplay([older, newer]).map((m) => m.id)).toEqual([
      "new",
      "old",
    ]);
  });
});
