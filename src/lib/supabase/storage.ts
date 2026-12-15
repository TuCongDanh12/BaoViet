import type { SupabaseClient } from "@supabase/supabase-js";

const IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);
const VIDEO_TYPES = new Set(["video/mp4", "video/webm", "video/quicktime"]);

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const MAX_VIDEO_BYTES = 25 * 1024 * 1024;

export function validateMediaUploadFile(
  file: { type: string; size: number },
  kind: "image" | "video"
): string | null {
  if (kind === "image") {
    if (!IMAGE_TYPES.has(file.type)) {
      return "Chỉ hỗ trợ định dạng ảnh JPG, PNG, WebP hoặc GIF.";
    }
    if (file.size > MAX_IMAGE_BYTES) {
      return "Dung lượng ảnh tối đa 5MB. Vui lòng nén nhỏ ảnh trước khi tải lên.";
    }
    return null;
  }

  if (!VIDEO_TYPES.has(file.type)) {
    return "Chỉ hỗ trợ định dạng video MP4, WebM hoặc MOV.";
  }
  if (file.size > MAX_VIDEO_BYTES) {
    return "Dung lượng video tải trực tiếp tối đa 25MB. Với video dài hơn, vui lòng dán link YouTube, TikTok hoặc Facebook.";
  }
  return null;
}

export async function uploadMediaFile(
  supabase: SupabaseClient,
  file: File,
  folder: string,
  kind: "image" | "video"
): Promise<{ url?: string; error?: string }> {
  const validationError = validateMediaUploadFile(file, kind);
  if (validationError) {
    return { error: validationError };
  }

  const ext = file.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "bin";
  const filePath = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from("media")
    .upload(filePath, file, { cacheControl: "3600", upsert: false });

  if (uploadError) {
    return { error: `Tải tệp thất bại: ${uploadError.message}` };
  }

  const { data } = supabase.storage.from("media").getPublicUrl(filePath);
  return { url: data.publicUrl };
}
