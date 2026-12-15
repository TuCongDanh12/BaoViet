"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ExternalLink,
  FileText,
  Images,
  LogOut,
  Settings,
  Users,
} from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import type {
  Advisor,
  FaqItem,
  LeadItem,
  MediaItem,
  SiteSettings,
  Solution,
} from "@/types/cms";
import { GeneralAdvisorsTab } from "./GeneralAdvisorsTab";
import { LeadsTab } from "./LeadsTab";
import { MediaLibraryTab } from "./MediaLibraryTab";
import { SolutionsFaqTab } from "./SolutionsFaqTab";

interface AdminDashboardProps {
  settings: SiteSettings;
  advisors: Advisor[];
  solutions: Solution[];
  mediaItems: MediaItem[];
  faqs: FaqItem[];
  leads: LeadItem[];
}

type AdminTab = "general" | "solutions" | "media" | "leads";

export function AdminDashboard({
  settings,
  advisors,
  solutions,
  mediaItems,
  faqs,
  leads,
}: AdminDashboardProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>("general");
  const [notice, setNotice] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  function showSaved(text: string) {
    setNotice({ type: "ok", text });
    router.refresh();
  }

  function showError(text: string) {
    setNotice({ type: "err", text });
  }

  async function handleLogout() {
    const supabase = createSupabaseBrowserClient();
    await supabase.auth.signOut();
    router.refresh();
  }

  const tabs: { key: AdminTab; label: string; icon: React.ReactNode }[] = [
    {
      key: "general",
      label: "Thông tin & 2 TVV",
      icon: <Settings className="h-4 w-4" />,
    },
    {
      key: "solutions",
      label: "Giải pháp & FAQ",
      icon: <FileText className="h-4 w-4" />,
    },
    {
      key: "media",
      label: "Ảnh & Video",
      icon: <Images className="h-4 w-4" />,
    },
    {
      key: "leads",
      label: `Khách hàng (${leads.length})`,
      icon: <Users className="h-4 w-4" />,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F4F7FA] pb-12">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-[#003366] text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div>
            <h1 className="text-base font-bold text-[#FDB913] sm:text-lg">
              Quản trị Nhóm Thiên Hoàng
            </h1>
            <p className="text-xs text-blue-200">Bảo Việt Nhân thọ Gia Lai</p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3.5 py-2 text-xs font-bold text-white hover:bg-white/20 sm:text-sm"
            >
              <ExternalLink className="h-4 w-4" />
              <span>Xem trang web</span>
            </a>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#FDB913] px-3.5 py-2 text-xs font-bold text-[#003366] hover:brightness-95 sm:text-sm"
            >
              <LogOut className="h-4 w-4" />
              <span>Đăng xuất</span>
            </button>
          </div>
        </div>

        <div className="border-t border-white/10 bg-[#002850]">
          <div className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 py-2 sm:px-6">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setActiveTab(tab.key);
                  setNotice(null);
                }}
                className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
                  activeTab === tab.key
                    ? "bg-[#FDB913] text-[#003366]"
                    : "text-blue-100 hover:bg-white/10"
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
        {notice && (
          <div
            role={notice.type === "err" ? "alert" : "status"}
            className={`mb-5 rounded-2xl border px-4 py-3 text-sm font-semibold ${
              notice.type === "err"
                ? "border-red-200 bg-red-50 text-red-700"
                : "border-emerald-200 bg-emerald-50 text-emerald-800"
            }`}
          >
            {notice.text}
          </div>
        )}

        {activeTab === "general" && (
          <GeneralAdvisorsTab
            initialSettings={settings}
            initialAdvisors={advisors}
            onSaved={showSaved}
            onError={showError}
          />
        )}

        {activeTab === "solutions" && (
          <SolutionsFaqTab
            initialSolutions={solutions}
            initialFaqs={faqs}
            onSaved={showSaved}
            onError={showError}
          />
        )}

        {activeTab === "media" && (
          <MediaLibraryTab
            initialItems={mediaItems}
            onSaved={showSaved}
            onError={showError}
          />
        )}

        {activeTab === "leads" && (
          <LeadsTab
            initialLeads={leads}
            onSaved={showSaved}
            onError={showError}
          />
        )}
      </main>
    </div>
  );
}
