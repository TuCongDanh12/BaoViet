import { describe, expect, it } from "vitest";
import {
  extractGoogleMapsUrl,
  normalizeExternalHref,
  normalizePhoneHref,
  validateLeadInput,
} from "@/lib/sanitize";

describe("sanitize helpers", () => {
  it("extracts valid https Google Maps src from iframe HTML or direct URL", () => {
    expect(
      extractGoogleMapsUrl(
        '<iframe src="https://www.google.com/maps/embed?pb=!1m18" width="600"></iframe>'
      )
    ).toBe("https://www.google.com/maps/embed?pb=!1m18");
    expect(extractGoogleMapsUrl("https://maps.google.com/maps?q=Gia+Lai&output=embed")).toBe(
      "https://maps.google.com/maps?q=Gia+Lai&output=embed"
    );
    expect(extractGoogleMapsUrl('<iframe src="javascript:alert(1)"></iframe>')).toBeNull();
    expect(extractGoogleMapsUrl("Bổ sung sau")).toBeNull();
  });

  it("normalizes phone and external links while ignoring placeholders", () => {
    expect(normalizePhoneHref("Bổ sung sau")).toBeNull();
    expect(normalizePhoneHref("0912 345 678")).toBe("tel:0912345678");
    expect(normalizePhoneHref("+84 912-345-678")).toBe("tel:+84912345678");
    expect(normalizeExternalHref("Bổ sung sau")).toBeNull();
    expect(normalizeExternalHref("javascript:alert(1)")).toBeNull();
    expect(normalizeExternalHref("http://zalo.me/0912345678")).toBeNull();
    expect(extractGoogleMapsUrl("http://maps.google.com/maps?q=Gia+Lai")).toBeNull();
    expect(normalizeExternalHref("https://zalo.me/0912345678")).toBe("https://zalo.me/0912345678");
  });

  it("validates lead submission input", () => {
    expect(validateLeadInput({ full_name: "", phone: "0912345678" }).valid).toBe(false);
    expect(validateLeadInput({ full_name: "Nguyễn Văn A", phone: "abc" }).valid).toBe(false);
    expect(
      validateLeadInput({
        full_name: "Nguyễn Văn A",
        phone: "0912345678",
        birth_year: "1800",
      }).valid
    ).toBe(false);

    const ok = validateLeadInput({
      full_name: "  Nguyễn Văn A ",
      phone: "0912 345 678",
      birth_year: "1990",
      solution_interest: "Quỹ học vấn cho con",
      preferred_advisor: "Tư vấn viên 1",
    });
    expect(ok).toEqual({
      valid: true,
      data: {
        full_name: "Nguyễn Văn A",
        phone: "0912345678",
        birth_year: "1990",
        solution_interest: "Quỹ học vấn cho con",
        preferred_advisor: "Tư vấn viên 1",
      },
    });
  });
});
