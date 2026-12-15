import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

describe("project setup", () => {
  it("contains all 6 prepared public images and .env.example keys", () => {
    const expectedImages = [
      "hero-thien-hoang-q1.jpg",
      "activity-q3.jpg",
      "activity-sao-viet.jpg",
      "activity-award-2021.jpg",
      "activity-top10-2026.jpg",
      "activity-30-years.jpg",
    ];
    for (const img of expectedImages) {
      expect(existsSync(path.join(process.cwd(), "public/images", img))).toBe(true);
    }
    const envExample = readFileSync(path.join(process.cwd(), ".env.example"), "utf8");
    expect(envExample).toContain("NEXT_PUBLIC_SUPABASE_URL=");
    expect(envExample).toContain("NEXT_PUBLIC_SUPABASE_ANON_KEY=");
  });
});
