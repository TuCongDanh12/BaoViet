import type { Metadata } from "next";
import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { resolveRowsOrFallback, sortMediaItemsForDisplay } from "@/lib/data";
import { DEFAULT_LANDING_DATA } from "@/lib/defaults";
import { hasSupabaseEnv } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type {
  Advisor,
  FaqItem,
  LeadItem,
  MediaItem,
  SiteSettings,
  Solution,
} from "@/types/cms";

export const metadata: Metadata = {
  title: "Quản trị Nhóm Thiên Hoàng",
  robots: {
    index: false,
    follow: false,
  },
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!hasSupabaseEnv()) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F4F7FA] px-4">
        <div className="max-w-lg space-y-3 rounded-3xl border border-slate-200 bg-white p-6 shadow-md sm:p-8">
          <h1 className="text-xl font-bold text-[#003366]">
            Chưa cấu hình kết nối Supabase
          </h1>
          <p className="text-sm leading-relaxed text-slate-600">
            Vui lòng sao chép tệp <code>.env.example</code> thành <code>.env.local</code>, điền{" "}
            <code>NEXT_PUBLIC_SUPABASE_URL</code> và <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code>,
            chạy tệp <code>supabase_schema.sql</code> trong Supabase SQL Editor và tạo 1 tài khoản Admin duy nhất.
          </p>
          <a
            href="/"
            className="inline-block rounded-xl bg-[#005BAA] px-4 py-2.5 text-sm font-bold text-white"
          >
            Quay về trang chủ
          </a>
        </div>
      </div>
    );
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return <AdminLoginForm />;
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return <AdminLoginForm />;
  }

  const [settingsRes, advisorsRes, solutionsRes, mediaRes, faqsRes, leadsRes] =
    await Promise.all([
      supabase.from("site_settings").select("*").eq("id", 1).maybeSingle(),
      supabase.from("advisors").select("*").order("sort_order", { ascending: true }),
      supabase.from("solutions").select("*").order("sort_order", { ascending: true }),
      supabase
        .from("media_items")
        .select("*")
        .order("published_date", { ascending: false })
        .order("created_at", { ascending: false })
        .order("sort_order", { ascending: true }),
      supabase.from("faqs").select("*").order("sort_order", { ascending: true }),
      supabase.from("leads").select("*").order("created_at", { ascending: false }),
    ]);

  const settings =
    !settingsRes.error && settingsRes.data
      ? (settingsRes.data as SiteSettings)
      : DEFAULT_LANDING_DATA.settings;
  const advisors = resolveRowsOrFallback(
    advisorsRes as { data: Advisor[] | null; error: unknown },
    DEFAULT_LANDING_DATA.advisors
  );
  const solutions = resolveRowsOrFallback(
    solutionsRes as { data: Solution[] | null; error: unknown },
    DEFAULT_LANDING_DATA.solutions
  );
  const mediaItems = sortMediaItemsForDisplay(
    resolveRowsOrFallback(mediaRes as { data: MediaItem[] | null; error: unknown }, [])
  );
  const faqs = resolveRowsOrFallback(
    faqsRes as { data: FaqItem[] | null; error: unknown },
    []
  );
  const leads = resolveRowsOrFallback(
    leadsRes as { data: LeadItem[] | null; error: unknown },
    []
  );

  return (
    <AdminDashboard
      settings={settings}
      advisors={advisors}
      solutions={solutions}
      mediaItems={mediaItems}
      faqs={faqs}
      leads={leads}
    />
  );
}
