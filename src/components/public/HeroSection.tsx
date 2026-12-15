import { ArrowDownRight, Shield } from "lucide-react";
import { ImagePlaceholder } from "./ImagePlaceholder";

interface HeroSectionProps {
  title: string;
  subtitle: string;
  imageUrl: string;
}

export function HeroSection({ title, subtitle, imageUrl }: HeroSectionProps) {
  const hasImage = Boolean(imageUrl && imageUrl.trim() && imageUrl.trim() !== "Bổ sung sau");

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#003366] via-[#005BAA] to-[#004488] text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:py-16">
        <div className="space-y-5 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#FDB913] sm:text-sm">
            <Shield className="h-4 w-4" />
            <span>Nhóm Thiên Hoàng · Bảo Việt Nhân thọ Gia Lai</span>
          </div>

          <h1 className="text-2xl font-bold leading-snug tracking-tight sm:text-4xl lg:leading-tight">
            {title}
          </h1>

          <p className="text-base leading-relaxed text-blue-100 sm:text-lg">
            {subtitle === "Bổ sung sau"
              ? "Bổ sung sau — Đồng hành tư vấn giải pháp bảo vệ tài chính, sức khỏe và tương lai hưu trí cho gia đình tại Gia Lai."
              : subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#dang-ky"
              className="inline-flex items-center gap-2 rounded-xl bg-[#FDB913] px-6 py-3.5 text-base font-bold text-[#003366] shadow-lg shadow-black/15 transition hover:brightness-95"
            >
              <span>Nhận bảng minh họa miễn phí</span>
              <ArrowDownRight className="h-5 w-5" />
            </a>
            <a
              href="#giai-phap"
              className="inline-flex items-center rounded-xl border border-white/30 bg-white/10 px-5 py-3.5 text-base font-semibold text-white transition hover:bg-white/20"
            >
              Xem giải pháp
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border-2 border-[#FDB913]/60 bg-white/10 shadow-2xl">
            {hasImage ? (
              <img
                src={imageUrl}
                alt="Nhóm Thiên Hoàng – Bảo Việt Nhân thọ Gia Lai"
                className="aspect-[4/3] w-full object-cover"
              />
            ) : (
              <ImagePlaceholder
                ratioLabel="16:9 hoặc 4:3"
                sizeHint="1200×900px"
                aspectClass="aspect-[4/3]"
                className="border-white/30 bg-white/10 text-white"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
