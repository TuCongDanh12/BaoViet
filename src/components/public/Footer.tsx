"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Phone } from "lucide-react";
import { extractGoogleMapsUrl, normalizePhoneHref } from "@/lib/sanitize";
import { trackSecretTap } from "@/lib/secret-tap";
import type { SiteSettings } from "@/types/cms";

interface FooterProps {
  settings: SiteSettings;
}

export function Footer({ settings }: FooterProps) {
  const router = useRouter();
  const tapHistoryRef = useRef<number[]>([]);

  const mapsUrl = extractGoogleMapsUrl(settings.maps_embed_url);
  const phoneHref = normalizePhoneHref(settings.phone_number);

  function handleCopyrightTap() {
    const result = trackSecretTap(tapHistoryRef.current, Date.now());
    tapHistoryRef.current = result.nextTaps;
    if (result.triggered) {
      router.push("/quan-tri-thien-hoang");
    }
  }

  return (
    <footer id="lien-he" className="bg-[#003366] text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div>
              <h2 className="text-xl font-bold text-[#FDB913]">Nhóm Thiên Hoàng</h2>
              <p className="text-sm text-blue-100">Bảo Việt Nhân thọ Gia Lai</p>
            </div>

            <div className="space-y-2.5 text-sm text-blue-100 sm:text-base">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#FDB913]" />
                <span>
                  <strong className="text-white">Văn phòng Gia Lai:</strong>{" "}
                  {settings.office_address}
                </span>
              </p>

              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#FDB913]" />
                <span>
                  <strong className="text-white">Hotline:</strong>{" "}
                  {phoneHref ? (
                    <a href={phoneHref} className="underline decoration-[#FDB913]">
                      {settings.phone_number}
                    </a>
                  ) : (
                    settings.phone_number
                  )}
                </span>
              </p>
            </div>

            <p className="rounded-xl border border-white/15 bg-white/5 p-3.5 text-xs leading-relaxed text-blue-100 sm:text-sm">
              Đây là website giới thiệu cá nhân của Tư vấn viên thuộc Nhóm Thiên Hoàng – Bảo Việt Nhân thọ Gia Lai, không phải trang thông tin điện tử chính thức của Tổng Công ty Bảo Việt Nhân thọ.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/5">
              {mapsUrl ? (
                <iframe
                  src={mapsUrl}
                  title="Bản đồ văn phòng Nhóm Thiên Hoàng – Bảo Việt Nhân thọ Gia Lai"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-64 w-full border-0 sm:h-72"
                />
              ) : (
                <div className="flex h-64 flex-col items-center justify-center gap-2 p-6 text-center text-blue-100 sm:h-72">
                  <MapPin className="h-8 w-8 text-[#FDB913]" />
                  <p className="text-sm font-semibold text-white">
                    Bản đồ văn phòng Bảo Việt Nhân thọ Gia Lai
                  </p>
                  <p className="text-xs text-blue-200">Bổ sung sau</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-white/15 pt-5 text-center text-xs text-blue-200 select-none">
          <p onClick={handleCopyrightTap}>
            © {new Date().getFullYear()} Nhóm Thiên Hoàng – Bảo Việt Nhân thọ Gia Lai.
          </p>
        </div>
      </div>
    </footer>
  );
}
