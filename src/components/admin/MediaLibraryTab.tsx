"use client";

import { useState } from "react";
import { Film, Image as ImageIcon, Loader2, Plus, Trash2, Upload } from "lucide-react";
import { sortMediaItemsForDisplay } from "@/lib/cms-utils";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { uploadMediaFile } from "@/lib/supabase/storage";
import type { MediaItem } from "@/types/cms";

interface MediaLibraryTabProps {
  initialItems: MediaItem[];
  onSaved: (message: string) => void;
  onError: (message: string) => void;
}

export function MediaLibraryTab({
  initialItems,
  onSaved,
  onError,
}: MediaLibraryTabProps) {
  const [items, setItems] = useState<MediaItem[]>(initialItems);
  const [mediaType, setMediaType] = useState<"image" | "video">("image");
  const [title, setTitle] = useState("");
  const [publishedDate, setPublishedDate] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [description, setDescription] = useState("");
  const [mediaUrl, setMediaUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleFileUpload(file?: File) {
    if (!file) return;
    setUploading(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const res = await uploadMediaFile(
        supabase,
        file,
        mediaType === "image" ? "gallery-images" : "gallery-videos",
        mediaType
      );
      if (res.error || !res.url) {
        onError(res.error || "Không thể tải tệp lên.");
        return;
      }
      setMediaUrl(res.url);
      onSaved("Đã tải tệp lên Supabase Storage! Bấm Đăng bài để lưu vào thư viện.");
    } finally {
      setUploading(false);
    }
  }

  async function handleCreateItem(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !mediaUrl.trim()) {
      onError("Vui lòng nhập tiêu đề và tải tệp hoặc dán đường dẫn Ảnh/Video.");
      return;
    }

    setSubmitting(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const { data, error } = await supabase
        .from("media_items")
        .insert({
          media_type: mediaType,
          title: title.trim(),
          published_date: publishedDate || new Date().toISOString().slice(0, 10),
          description: description.trim(),
          media_url: mediaUrl.trim(),
          thumbnail_url: "",
          sort_order: 0,
        })
        .select("*")
        .single();

      if (error || !data) {
        onError(`Không thể lưu mục mới: ${error?.message ?? ""}`);
        return;
      }
      setItems((prev) => sortMediaItemsForDisplay([data as MediaItem, ...prev]));
      setTitle("");
      setDescription("");
      setMediaUrl("");
      onSaved("Đã thêm bài mới vào Thư viện Hoạt động.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id: string) {
    if (!window.confirm("Bạn chắc chắn muốn xóa mục này?")) return;
    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.from("media_items").delete().eq("id", id);
    if (error) {
      onError(`Không thể xóa: ${error.message}`);
      return;
    }
    setItems((prev) => prev.filter((item) => item.id !== id));
    onSaved("Đã xóa mục khỏi thư viện.");
  }

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleCreateItem}
        className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
      >
        <h2 className="text-lg font-bold text-[#003366]">
          Đăng Ảnh hoặc Video mới
        </h2>

        <div className="inline-flex rounded-xl border border-slate-200 bg-[#F4F7FA] p-1">
          <button
            type="button"
            onClick={() => {
              setMediaType("image");
              setMediaUrl("");
            }}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold ${
              mediaType === "image" ? "bg-[#005BAA] text-white" : "text-[#003366]"
            }`}
          >
            <ImageIcon className="h-4 w-4" />
            <span>Hình ảnh</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setMediaType("video");
              setMediaUrl("");
            }}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold ${
              mediaType === "video" ? "bg-[#005BAA] text-white" : "text-[#003366]"
            }`}
          >
            <Film className="h-4 w-4" />
            <span>Video</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-semibold text-[#003366]">
              Tiêu đề bài đăng <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ví dụ: Chi trả quyền lợi cho khách hàng tại Pleiku"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-[#003366]">
              Ngày đăng
            </label>
            <input
              type="date"
              value={publishedDate}
              onChange={(e) => setPublishedDate(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold text-[#003366]">
            {mediaType === "image"
              ? "Tải ảnh từ máy (tối đa 5MB) hoặc dán link ảnh"
              : "Tải video nhẹ (<= 25MB) HOẶC dán link YouTube, TikTok, Facebook"}
          </label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              required
              value={mediaUrl}
              onChange={(e) => setMediaUrl(e.target.value)}
              placeholder={
                mediaType === "image"
                  ? "https://... hoặc bấm Tải tệp lên"
                  : "https://youtube.com/... hoặc https://tiktok.com/... hoặc tải file MP4"
              }
              className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2.5 text-base"
            />
            <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#F4F7FA] px-4 py-2.5 text-sm font-bold text-[#005BAA] ring-1 ring-[#005BAA]/25">
              {uploading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Upload className="h-4 w-4" />
              )}
              <span>{mediaType === "image" ? "Tải ảnh lên" : "Tải video lên"}</span>
              <input
                type="file"
                accept={mediaType === "image" ? "image/*" : "video/mp4,video/webm,video/quicktime"}
                className="hidden"
                onChange={(e) => handleFileUpload(e.target.files?.[0])}
              />
            </label>
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold text-[#003366]">
            Mô tả ngắn
          </label>
          <textarea
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base"
          />
        </div>

        <button
          type="submit"
          disabled={submitting || uploading}
          className="inline-flex items-center gap-2 rounded-xl bg-[#FDB913] px-5 py-3 text-sm font-bold text-[#003366] hover:brightness-95 disabled:opacity-60"
        >
          {submitting ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Plus className="h-4 w-4" />
          )}
          <span>Đăng bài vào thư viện</span>
        </button>
      </form>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
          >
            <div>
              {item.media_type === "image" ? (
                <img
                  src={item.media_url}
                  alt={item.title}
                  className="aspect-[4/3] w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[4/3] flex-col items-center justify-center bg-slate-900 p-4 text-center text-white">
                  <Film className="h-8 w-8 text-[#FDB913]" />
                  <p className="mt-2 line-clamp-2 text-xs text-slate-300">
                    {item.media_url}
                  </p>
                </div>
              )}
              <div className="p-4">
                <p className="text-xs font-semibold text-[#005BAA]">
                  {item.media_type === "image" ? "Hình ảnh" : "Video"} ·{" "}
                  {item.published_date}
                </p>
                <h3 className="mt-1 font-bold text-[#003366]">{item.title}</h3>
                {item.description && (
                  <p className="mt-1 text-xs text-slate-600">{item.description}</p>
                )}
              </div>
            </div>

            <div className="border-t border-slate-100 p-3 text-right">
              <button
                type="button"
                onClick={() => handleDelete(item.id)}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Xóa bài</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
