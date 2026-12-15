"use client";

import { useState } from "react";
import { Loader2, Save, Upload } from "lucide-react";
import { extractGoogleMapsUrl } from "@/lib/sanitize";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { uploadMediaFile } from "@/lib/supabase/storage";
import type { Advisor, SiteSettings } from "@/types/cms";

interface GeneralAdvisorsTabProps {
  initialSettings: SiteSettings;
  initialAdvisors: Advisor[];
  onSaved: (message: string) => void;
  onError: (message: string) => void;
}

export function GeneralAdvisorsTab({
  initialSettings,
  initialAdvisors,
  onSaved,
  onError,
}: GeneralAdvisorsTabProps) {
  const [settings, setSettings] = useState<SiteSettings>(initialSettings);
  const [advisors, setAdvisors] = useState<Advisor[]>(initialAdvisors);
  const [savingSettings, setSavingSettings] = useState(false);
  const [savingAdvisorId, setSavingAdvisorId] = useState<string | null>(null);
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);

  async function handleUpload(
    file: File | undefined,
    folder: string,
    key: string,
    onSuccess: (url: string) => void
  ) {
    if (!file) return;
    setUploadingKey(key);
    try {
      const supabase = createSupabaseBrowserClient();
      const res = await uploadMediaFile(supabase, file, folder, "image");
      if (res.error || !res.url) {
        onError(res.error || "Không thể tải ảnh lên.");
        return;
      }
      onSuccess(res.url);
      onSaved("Đã tải ảnh lên! Nhớ bấm Lưu để áp dụng thay đổi.");
    } catch {
      onError("Lỗi khi tải ảnh lên Supabase Storage.");
    } finally {
      setUploadingKey(null);
    }
  }

  async function handleSaveSettings(e: React.FormEvent) {
    e.preventDefault();
    setSavingSettings(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const rawMaps = settings.maps_embed_url.trim();
      const extractedMaps = rawMaps ? extractGoogleMapsUrl(rawMaps) : "";
      if (rawMaps && !extractedMaps) {
        onError(
          "Mã nhúng hoặc liên kết Google Maps không hợp lệ. Vui lòng dán URL https:// hoặc thẻ <iframe> từ Google Maps."
        );
        return;
      }

      const payload = {
        id: 1,
        hero_title: settings.hero_title.trim() || "Bổ sung sau",
        hero_subtitle: settings.hero_subtitle.trim() || "Bổ sung sau",
        hero_image_url: settings.hero_image_url.trim(),
        zalo_link: settings.zalo_link.trim() || "Bổ sung sau",
        phone_number: settings.phone_number.trim() || "Bổ sung sau",
        messenger_link: settings.messenger_link.trim() || "Bổ sung sau",
        office_address: settings.office_address.trim() || "Bổ sung sau",
        maps_embed_url: extractedMaps ?? "",
        updated_at: new Date().toISOString(),
      };

      const { error } = await supabase.from("site_settings").upsert(payload);
      if (error) {
        onError(`Lỗi lưu thông tin chung: ${error.message}`);
        return;
      }
      setSettings((prev) => ({ ...prev, ...payload }));
      onSaved("Đã lưu thông tin chung & liên hệ.");
    } finally {
      setSavingSettings(false);
    }
  }

  async function handleSaveAdvisor(advisor: Advisor) {
    setSavingAdvisorId(advisor.id);
    try {
      const supabase = createSupabaseBrowserClient();
      const { error } = await supabase
        .from("advisors")
        .update({
          full_name: advisor.full_name.trim() || "Bổ sung sau",
          title: advisor.title.trim() || "Bổ sung sau",
          agent_code: advisor.agent_code.trim() || "Bổ sung sau",
          bio: advisor.bio.trim() || "Bổ sung sau",
          avatar_url: advisor.avatar_url.trim(),
          phone: advisor.phone.trim() || "Bổ sung sau",
          zalo_link: advisor.zalo_link.trim() || "Bổ sung sau",
          updated_at: new Date().toISOString(),
        })
        .eq("id", advisor.id);

      if (error) {
        onError(`Lỗi lưu tư vấn viên: ${error.message}`);
        return;
      }
      onSaved(`Đã cập nhật thông tin Tư vấn viên ${advisor.sort_order}.`);
    } finally {
      setSavingAdvisorId(null);
    }
  }

  function updateAdvisorField(id: string, field: keyof Advisor, value: string) {
    setAdvisors((prev) =>
      prev.map((adv) => (adv.id === id ? { ...adv, [field]: value } : adv))
    );
  }

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleSaveSettings}
        className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
      >
        <h2 className="text-lg font-bold text-[#003366]">
          1. Thông tin chung, Hero & Liên hệ nổi
        </h2>

        <div>
          <label className="mb-1 block text-sm font-semibold text-[#003366]">
            Tiêu đề lớn Hero Banner
          </label>
          <input
            type="text"
            value={settings.hero_title}
            onChange={(e) => setSettings({ ...settings, hero_title: e.target.value })}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold text-[#003366]">
            Mô tả ngắn Hero Banner
          </label>
          <textarea
            rows={2}
            value={settings.hero_subtitle}
            onChange={(e) => setSettings({ ...settings, hero_subtitle: e.target.value })}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-semibold text-[#003366]">
            Ảnh Hero Banner (Gợi ý tỷ lệ 4:3 hoặc 16:9)
          </label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              value={settings.hero_image_url}
              onChange={(e) =>
                setSettings({ ...settings, hero_image_url: e.target.value })
              }
              placeholder="URL ảnh hoặc tải ảnh mới lên"
              className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2.5 text-base"
            />
            <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#F4F7FA] px-4 py-2.5 text-sm font-bold text-[#005BAA] ring-1 ring-[#005BAA]/25 hover:bg-blue-50">
              {uploadingKey === "hero" ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Upload className="h-4 w-4" />
              )}
              <span>Tải ảnh lên</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) =>
                  handleUpload(e.target.files?.[0], "hero", "hero", (url) =>
                    setSettings((prev) => ({ ...prev, hero_image_url: url }))
                  )
                }
              />
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-sm font-semibold text-[#003366]">
              SĐT Hotline (nút nổi & Footer)
            </label>
            <input
              type="text"
              value={settings.phone_number}
              onChange={(e) =>
                setSettings({ ...settings, phone_number: e.target.value })
              }
              placeholder="09xx xxx xxx"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-[#003366]">
              Link Zalo nổi (https://zalo.me/...)
            </label>
            <input
              type="text"
              value={settings.zalo_link}
              onChange={(e) => setSettings({ ...settings, zalo_link: e.target.value })}
              placeholder="https://zalo.me/09..."
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-[#003366]">
              Link Messenger nổi
            </label>
            <input
              type="text"
              value={settings.messenger_link}
              onChange={(e) =>
                setSettings({ ...settings, messenger_link: e.target.value })
              }
              placeholder="https://m.me/..."
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold text-[#003366]">
            Địa chỉ văn phòng tại Gia Lai
          </label>
          <input
            type="text"
            value={settings.office_address}
            onChange={(e) =>
              setSettings({ ...settings, office_address: e.target.value })
            }
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold text-[#003366]">
            Mã nhúng Google Maps (dán thẻ &lt;iframe&gt; hoặc URL https://)
          </label>
          <textarea
            rows={2}
            value={settings.maps_embed_url}
            onChange={(e) =>
              setSettings({ ...settings, maps_embed_url: e.target.value })
            }
            placeholder='<iframe src="https://www.google.com/maps/embed?pb=..."></iframe>'
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base"
          />
        </div>

        <button
          type="submit"
          disabled={savingSettings}
          className="inline-flex items-center gap-2 rounded-xl bg-[#005BAA] px-5 py-3 text-sm font-bold text-white hover:bg-[#004488] disabled:opacity-60"
        >
          {savingSettings ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          <span>Lưu thông tin chung</span>
        </button>
      </form>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {advisors.map((advisor, idx) => (
          <div
            key={advisor.id}
            className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <h3 className="text-lg font-bold text-[#003366]">
              Tư vấn viên {idx + 1}
            </h3>

            <div className="flex items-center gap-4">
              {advisor.avatar_url ? (
                <img
                  src={advisor.avatar_url}
                  alt={advisor.full_name}
                  className="h-20 w-16 rounded-xl object-cover ring-1 ring-slate-200"
                />
              ) : (
                <div className="flex h-20 w-16 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 text-xs text-slate-400">
                  3:4
                </div>
              )}

              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#F4F7FA] px-4 py-2.5 text-sm font-bold text-[#005BAA] ring-1 ring-[#005BAA]/25 hover:bg-blue-50">
                {uploadingKey === advisor.id ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Upload className="h-4 w-4" />
                )}
                <span>Đổi ảnh chân dung</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) =>
                    handleUpload(
                      e.target.files?.[0],
                      "advisors",
                      advisor.id,
                      (url) => updateAdvisorField(advisor.id, "avatar_url", url)
                    )
                  }
                />
              </label>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold text-[#003366]">
                  Họ tên
                </label>
                <input
                  type="text"
                  value={advisor.full_name}
                  onChange={(e) =>
                    updateAdvisorField(advisor.id, "full_name", e.target.value)
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-base"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#003366]">
                  Chức danh
                </label>
                <input
                  type="text"
                  value={advisor.title}
                  onChange={(e) =>
                    updateAdvisorField(advisor.id, "title", e.target.value)
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-base"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#003366]">
                  Mã số đại lý
                </label>
                <input
                  type="text"
                  value={advisor.agent_code}
                  onChange={(e) =>
                    updateAdvisorField(advisor.id, "agent_code", e.target.value)
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-base"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#003366]">
                  Số điện thoại riêng
                </label>
                <input
                  type="text"
                  value={advisor.phone}
                  onChange={(e) =>
                    updateAdvisorField(advisor.id, "phone", e.target.value)
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-base"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#003366]">
                Zalo (SĐT hoặc link https://zalo.me/...)
              </label>
              <input
                type="text"
                value={advisor.zalo_link}
                onChange={(e) =>
                  updateAdvisorField(advisor.id, "zalo_link", e.target.value)
                }
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-base"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#003366]">
                Giới thiệu ngắn & Cam kết đồng hành
              </label>
              <textarea
                rows={3}
                value={advisor.bio}
                onChange={(e) =>
                  updateAdvisorField(advisor.id, "bio", e.target.value)
                }
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-base"
              />
            </div>

            <button
              type="button"
              disabled={savingAdvisorId === advisor.id}
              onClick={() => handleSaveAdvisor(advisor)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#005BAA] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#004488] disabled:opacity-60"
            >
              {savingAdvisorId === advisor.id ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              <span>Lưu Tư vấn viên {idx + 1}</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
