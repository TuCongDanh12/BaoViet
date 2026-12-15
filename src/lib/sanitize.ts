export interface LeadPayload {
  full_name: string;
  phone: string;
  birth_year: string | null;
  solution_interest: string;
  preferred_advisor: string;
}

export type LeadValidationResult =
  | { valid: true; data: LeadPayload }
  | { valid: false; error: string };

const PLACEHOLDER = "Bổ sung sau";

export function isPlaceholderValue(value: string | null | undefined): boolean {
  const trimmed = (value ?? "").trim();
  return !trimmed || trimmed === PLACEHOLDER;
}

export function normalizePhoneHref(phone: string | null | undefined): string | null {
  if (isPlaceholderValue(phone)) return null;
  const cleaned = (phone ?? "").replace(/[^\d+]/g, "");
  const digitsOnly = cleaned.replace(/\D/g, "");
  if (digitsOnly.length < 8 || digitsOnly.length > 15) return null;
  return `tel:${cleaned}`;
}

export function normalizeExternalHref(url: string | null | undefined): string | null {
  if (isPlaceholderValue(url)) return null;
  const trimmed = (url ?? "").trim();
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function extractGoogleMapsUrl(input: string | null | undefined): string | null {
  if (isPlaceholderValue(input)) return null;
  const raw = (input ?? "").trim();
  const iframeSrcMatch = raw.match(/src\s*=\s*["']([^"']+)["']/i);
  const candidate = iframeSrcMatch ? iframeSrcMatch[1].trim() : raw;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== "https:") return null;
    const host = parsed.hostname.toLowerCase();
    const isGoogleMapsHost =
      host === "maps.google.com" ||
      host.endsWith(".google.com") ||
      host.endsWith(".google.com.vn");
    return isGoogleMapsHost ? parsed.toString() : null;
  } catch {
    return null;
  }
}

export function validateLeadInput(input: {
  full_name?: unknown;
  phone?: unknown;
  birth_year?: unknown;
  solution_interest?: unknown;
  preferred_advisor?: unknown;
}): LeadValidationResult {
  const fullName = typeof input.full_name === "string" ? input.full_name.trim() : "";
  if (fullName.length < 2 || fullName.length > 120) {
    return { valid: false, error: "Vui lòng nhập họ và tên hợp lệ." };
  }

  const rawPhone = typeof input.phone === "string" ? input.phone.trim() : "";
  const cleanedPhone = rawPhone.replace(/[^\d+]/g, "");
  const digits = cleanedPhone.replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15) {
    return {
      valid: false,
      error: "Vui lòng nhập số điện thoại hoặc Zalo hợp lệ (8–15 chữ số).",
    };
  }

  const rawBirthYear =
    typeof input.birth_year === "string" ? input.birth_year.trim() : "";
  let birthYear: string | null = null;
  if (rawBirthYear) {
    const yearNum = Number(rawBirthYear);
    const maxYear = new Date().getFullYear();
    if (!/^\d{4}$/.test(rawBirthYear) || yearNum < 1930 || yearNum > maxYear) {
      return {
        valid: false,
        error: `Năm sinh không hợp lệ (1930–${maxYear}).`,
      };
    }
    birthYear = rawBirthYear;
  }

  const solutionInterest =
    typeof input.solution_interest === "string"
      ? input.solution_interest.trim().slice(0, 160)
      : "";
  const preferredAdvisor =
    typeof input.preferred_advisor === "string" && input.preferred_advisor.trim()
      ? input.preferred_advisor.trim().slice(0, 120)
      : "Bất kỳ";

  return {
    valid: true,
    data: {
      full_name: fullName,
      phone: cleanedPhone,
      birth_year: birthYear,
      solution_interest: solutionInterest,
      preferred_advisor: preferredAdvisor,
    },
  };
}
