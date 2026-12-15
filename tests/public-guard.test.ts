import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { trackSecretTap } from "@/lib/secret-tap";

describe("public UI guards and hidden footer shortcut", () => {
  it("triggers hidden route only on 5 taps within 3000ms", () => {
    let taps: number[] = [];
    for (const t of [1000, 1400, 1800, 2200]) {
      const res = trackSecretTap(taps, t);
      expect(res.triggered).toBe(false);
      taps = res.nextTaps;
    }
    const fifth = trackSecretTap(taps, 2900);
    expect(fifth.triggered).toBe(true);

    // Taps spread > 3000ms must not trigger
    let slow: number[] = [];
    for (const t of [1000, 2000, 3000, 4000, 5000]) {
      const res = trackSecretTap(slow, t);
      expect(res.triggered).toBe(false);
      slow = res.nextTaps;
    }
  });

  it("never exposes login or admin wording in public components", () => {
    const publicDir = path.join(process.cwd(), "src/components/public");
    const files = readdirSync(publicDir).filter((f) => f.endsWith(".tsx"));
    expect(files.length).toBeGreaterThan(0);

    for (const file of files) {
      const content = readFileSync(path.join(publicDir, file), "utf8");
      expect(content).not.toMatch(/Đăng nhập|Quản trị/i);
    }
  });
});
