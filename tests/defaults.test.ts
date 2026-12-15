import { describe, expect, it } from "vitest";
import { DEFAULT_LANDING_DATA } from "@/lib/defaults";

describe("DEFAULT_LANDING_DATA", () => {
  it("matches spec placeholders and seed requirements", () => {
    expect(DEFAULT_LANDING_DATA.settings.hero_title).toBe(
      "Bảo vệ tài chính vững chắc – Đồng hành trọn đời cùng gia đình Gia Lai"
    );
    expect(DEFAULT_LANDING_DATA.settings.hero_subtitle).toBe("Bổ sung sau");
    expect(DEFAULT_LANDING_DATA.advisors).toHaveLength(2);
    expect(DEFAULT_LANDING_DATA.advisors[0].full_name).toBe("Bổ sung sau");
    expect(DEFAULT_LANDING_DATA.solutions.map((s) => s.title)).toEqual([
      "Bảo vệ thu nhập người trụ cột",
      "Quỹ học vấn cho con",
      "Chăm sóc sức khỏe & Bệnh hiểm nghèo",
      "Hưu trí an nhàn",
    ]);
    expect(DEFAULT_LANDING_DATA.mediaItems).toHaveLength(6);
    expect(DEFAULT_LANDING_DATA.faqs.length).toBeGreaterThanOrEqual(4);
  });
});
