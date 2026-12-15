import { BadgeCheck, MessageCircle, Phone } from "lucide-react";
import { normalizeExternalHref, normalizePhoneHref } from "@/lib/sanitize";
import type { Advisor } from "@/types/cms";
import { ImagePlaceholder } from "./ImagePlaceholder";

interface AdvisorsSectionProps {
  advisors: Advisor[];
}

function resolveZaloLink(raw: string): string | null {
  const trimmed = (raw ?? "").trim();
  if (!trimmed || trimmed === "Bổ sung sau") return null;
  const digits = trimmed.replace(/\D/g, "");
  if (/^\d{8,15}$/.test(digits) && !trimmed.includes("http")) {
    return `https://zalo.me/${digits}`;
  }
  return normalizeExternalHref(trimmed);
}

export function AdvisorsSection({ advisors }: AdvisorsSectionProps) {
  return (
    <section id="gioi-thieu" className="bg-[#FFFFFF] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-[#005BAA] sm:text-sm">
            Đội ngũ đồng hành
          </span>
          <h2 className="mt-1 text-2xl font-bold text-[#003366] sm:text-3xl">
            Tư vấn viên Nhóm Thiên Hoàng
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Tư vấn tận tâm, minh bạch quyền lợi và đồng hành dài lâu cùng khách hàng tại Gia Lai.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {advisors.map((advisor, idx) => {
            const phoneHref = normalizePhoneHref(advisor.phone);
            const zaloHref = resolveZaloLink(advisor.zalo_link);
            const hasAvatar = Boolean(advisor.avatar_url?.trim());

            return (
              <article
                key={advisor.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#F4F7FA] shadow-sm transition hover:shadow-md sm:flex-row"
              >
                <div className="w-full shrink-0 sm:w-48">
                  {hasAvatar ? (
                    <img
                      src={advisor.avatar_url}
                      alt={
                        advisor.full_name === "Bổ sung sau"
                          ? `Tư vấn viên ${idx + 1}`
                          : advisor.full_name
                      }
                      className="aspect-[3/4] h-full w-full object-cover"
                    />
                  ) : (
                    <ImagePlaceholder
                      ratioLabel="3:4"
                      sizeHint="600×800px"
                      aspectClass="aspect-[3/4] h-full"
                      className="rounded-none border-0 border-b sm:border-b-0 sm:border-r"
                    />
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div className="space-y-2.5">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-[#005BAA]/10 px-3 py-1 text-xs font-semibold text-[#005BAA]">
                      <BadgeCheck className="h-3.5 w-3.5" />
                      <span>Tư vấn viên {idx + 1}</span>
                    </div>

                    <h3 className="text-xl font-bold text-[#003366]">
                      {advisor.full_name}
                    </h3>

                    <div className="space-y-1 text-sm text-slate-700">
                      <p>
                        <span className="font-semibold text-[#003366]">Chức danh:</span>{" "}
                        {advisor.title}
                      </p>
                      <p>
                        <span className="font-semibold text-[#003366]">Mã số đại lý:</span>{" "}
                        {advisor.agent_code}
                      </p>
                    </div>

                    <p className="pt-1 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {advisor.bio}
                    </p>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-2.5">
                    {phoneHref ? (
                      <a
                        href={phoneHref}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#005BAA] px-3 py-2.5 text-sm font-bold text-white transition hover:bg-[#004488]"
                      >
                        <Phone className="h-4 w-4" />
                        <span>Gọi điện</span>
                      </a>
                    ) : (
                      <span
                        title="Số điện thoại đang cập nhật"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-200 px-3 py-2.5 text-sm font-semibold text-slate-500"
                      >
                        <Phone className="h-4 w-4" />
                        <span>Gọi điện</span>
                      </span>
                    )}

                    {zaloHref ? (
                      <a
                        href={zaloHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FDB913] px-3 py-2.5 text-sm font-bold text-[#003366] transition hover:brightness-95"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Nhắn Zalo</span>
                      </a>
                    ) : (
                      <span
                        title="Liên kết Zalo đang cập nhật"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-200 px-3 py-2.5 text-sm font-semibold text-slate-500"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Nhắn Zalo</span>
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
