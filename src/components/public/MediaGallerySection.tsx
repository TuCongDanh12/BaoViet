"use client";

import { useEffect, useState } from "react";
import { Calendar, ExternalLink, Film, Images, PlayCircle, X } from "lucide-react";
import { parseVideoSource } from "@/lib/video";
import type { MediaItem } from "@/types/cms";

interface MediaGallerySectionProps {
  mediaItems: MediaItem[];
}

function formatDateVi(dateStr: string): string {
  if (!dateStr) return "";
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString("vi-VN");
}

export function MediaGallerySection({ mediaItems }: MediaGallerySectionProps) {
  const [activeTab, setActiveTab] = useState<"image" | "video">("image");
  const [lightboxItem, setLightboxItem] = useState<MediaItem | null>(null);

  const images = mediaItems.filter((m) => m.media_type === "image");
  const videos = mediaItems.filter((m) => m.media_type === "video");

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxItem(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxItem]);

  return (
    <section id="hoat-dong" className="bg-[#FFFFFF] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#005BAA] sm:text-sm">
              Hoạt động thực tế
            </span>
            <h2 className="mt-1 text-2xl font-bold text-[#003366] sm:text-3xl">
              Thư viện Hoạt động & Chi trả quyền lợi
            </h2>
          </div>

          <div className="inline-flex rounded-xl border border-slate-200 bg-[#F4F7FA] p-1">
            <button
              type="button"
              onClick={() => setActiveTab("image")}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition ${
                activeTab === "image"
                  ? "bg-[#005BAA] text-white shadow-sm"
                  : "text-[#003366] hover:bg-white/70"
              }`}
            >
              <Images className="h-4 w-4" />
              <span>Hình ảnh ({images.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("video")}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition ${
                activeTab === "video"
                  ? "bg-[#005BAA] text-white shadow-sm"
                  : "text-[#003366] hover:bg-white/70"
              }`}
            >
              <Film className="h-4 w-4" />
              <span>Video ({videos.length})</span>
            </button>
          </div>
        </div>

        {activeTab === "image" ? (
          images.length === 0 ? (
            <p className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-[#F4F7FA] p-8 text-center text-base text-slate-600">
              Chưa có hình ảnh hoạt động nào được đăng tải.
            </p>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {images.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#F4F7FA] shadow-sm transition hover:shadow-md"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    className="group relative block overflow-hidden bg-slate-100 text-left"
                  >
                    <img
                      src={item.media_url}
                      alt={item.title}
                      className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-2.5 right-2.5 rounded-lg bg-black/60 px-2.5 py-1 text-xs font-medium text-white">
                      Bấm để phóng to
                    </span>
                  </button>
                  <div className="flex-1 space-y-2 p-4">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-[#005BAA]">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{formatDateVi(item.published_date)}</span>
                    </div>
                    <h3 className="text-base font-bold leading-snug text-[#003366]">
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className="text-sm leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )
        ) : videos.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-[#F4F7FA] p-8 text-center">
            <PlayCircle className="mx-auto h-10 w-10 text-[#005BAA]/60" />
            <p className="mt-2 text-base font-medium text-[#003366]">
              Chưa có video hoạt động nào được thêm.
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Hỗ trợ phát trực tiếp video tải lên hoặc nhúng từ YouTube, TikTok, Facebook.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {videos.map((item) => {
              const parsed = parseVideoSource(item.media_url);
              return (
                <article
                  key={item.id}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-[#F4F7FA] shadow-sm"
                >
                  <div className="aspect-video w-full bg-black">
                    {parsed.kind === "direct" ? (
                      <video
                        controls
                        playsInline
                        preload="metadata"
                        poster={item.thumbnail_url || undefined}
                        className="h-full w-full"
                      >
                        <source src={parsed.embedUrl} />
                      </video>
                    ) : parsed.kind === "embed" ? (
                      <iframe
                        src={parsed.embedUrl}
                        title={item.title}
                        className="h-full w-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : parsed.kind === "external" ? (
                      <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-white">
                        <PlayCircle className="h-10 w-10 text-[#FDB913]" />
                        <a
                          href={parsed.embedUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl bg-[#FDB913] px-4 py-2 text-sm font-bold text-[#003366]"
                        >
                          <span>Mở xem video</span>
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </div>
                    ) : (
                      <div className="flex h-full items-center justify-center p-6 text-sm text-slate-300">
                        Liên kết video không hợp lệ.
                      </div>
                    )}
                  </div>
                  <div className="space-y-2 p-4">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-[#005BAA]">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{formatDateVi(item.published_date)}</span>
                    </div>
                    <h3 className="text-base font-bold text-[#003366]">{item.title}</h3>
                    {item.description && (
                      <p className="text-sm text-slate-600">{item.description}</p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            <button
              type="button"
              aria-label="Đóng ảnh"
              onClick={() => setLightboxItem(null)}
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white transition hover:bg-black"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={lightboxItem.media_url}
              alt={lightboxItem.title}
              className="max-h-[70vh] w-full bg-slate-900 object-contain"
            />
            <div className="p-4 sm:p-5">
              <p className="text-xs font-semibold text-[#005BAA]">
                {formatDateVi(lightboxItem.published_date)}
              </p>
              <h3 className="mt-1 text-lg font-bold text-[#003366]">
                {lightboxItem.title}
              </h3>
              {lightboxItem.description && (
                <p className="mt-1 text-sm text-slate-600">{lightboxItem.description}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
