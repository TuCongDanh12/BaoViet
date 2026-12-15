"use client";

import { useState } from "react";
import { CheckCircle2, Clock, Phone, Trash2 } from "lucide-react";
import { normalizePhoneHref } from "@/lib/sanitize";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import type { LeadItem } from "@/types/cms";

interface LeadsTabProps {
  initialLeads: LeadItem[];
  onSaved: (message: string) => void;
  onError: (message: string) => void;
}

export function LeadsTab({ initialLeads, onSaved, onError }: LeadsTabProps) {
  const [leads, setLeads] = useState<LeadItem[]>(initialLeads);
  const [filter, setFilter] = useState<"all" | "new" | "contacted">("all");

  const filtered = leads.filter((lead) =>
    filter === "all" ? true : lead.status === filter
  );

  async function toggleStatus(lead: LeadItem) {
    const nextStatus = lead.status === "new" ? "contacted" : "new";
    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase
      .from("leads")
      .update({ status: nextStatus })
      .eq("id", lead.id);

    if (error) {
      onError(`Không thể cập nhật trạng thái: ${error.message}`);
      return;
    }
    setLeads((prev) =>
      prev.map((item) =>
        item.id === lead.id ? { ...item, status: nextStatus } : item
      )
    );
    onSaved("Đã cập nhật trạng thái khách hàng.");
  }

  async function deleteLead(id: string) {
    if (!window.confirm("Bạn chắc chắn muốn xóa khách hàng này?")) return;
    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.from("leads").delete().eq("id", id);
    if (error) {
      onError(`Không thể xóa: ${error.message}`);
      return;
    }
    setLeads((prev) => prev.filter((item) => item.id !== id));
    onSaved("Đã xóa khách hàng.");
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-bold text-[#003366]">
          Danh sách khách hàng đăng ký ({leads.length})
        </h2>

        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
          {[
            { key: "all" as const, label: "Tất cả" },
            { key: "new" as const, label: "Mới" },
            { key: "contacted" as const, label: "Đã liên hệ" },
          ].map((btn) => (
            <button
              key={btn.key}
              type="button"
              onClick={() => setFilter(btn.key)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                filter === btn.key
                  ? "bg-[#005BAA] text-white"
                  : "text-[#003366]"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
          Chưa có khách hàng nào trong mục này.
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((lead) => {
            const phoneHref = normalizePhoneHref(lead.phone);
            const isNew = lead.status === "new";
            return (
              <div
                key={lead.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-base font-bold text-[#003366]">
                      {lead.full_name}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        isNew
                          ? "bg-[#FDB913]/25 text-[#8a5d00]"
                          : "bg-emerald-100 text-emerald-700"
                      }`}
                    >
                      {isNew ? (
                        <Clock className="h-3 w-3" />
                      ) : (
                        <CheckCircle2 className="h-3 w-3" />
                      )}
                      {isNew ? "Mới" : "Đã liên hệ"}
                    </span>
                  </div>

                  <p className="text-sm font-semibold text-[#005BAA]">
                    SĐT/Zalo: {lead.phone}
                    {lead.birth_year ? ` · Năm sinh: ${lead.birth_year}` : ""}
                  </p>
                  <p className="text-sm text-slate-600">
                    Nhu cầu: <strong>{lead.solution_interest || "Chưa chọn"}</strong> ·
                    TVV: <strong>{lead.preferred_advisor}</strong>
                  </p>
                  <p className="text-xs text-slate-400">
                    Gửi lúc: {new Date(lead.created_at).toLocaleString("vi-VN")}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {phoneHref && (
                    <a
                      href={phoneHref}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#005BAA] px-3 py-2 text-xs font-bold text-white"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      <span>Gọi ngay</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => toggleStatus(lead)}
                    className="rounded-xl border border-slate-300 bg-[#F4F7FA] px-3 py-2 text-xs font-bold text-[#003366] hover:bg-slate-200"
                  >
                    {isNew ? "Đánh dấu Đã liên hệ" : "Chuyển về Mới"}
                  </button>
                  <button
                    type="button"
                    aria-label="Xóa khách hàng"
                    onClick={() => deleteLead(lead.id)}
                    className="rounded-xl p-2 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
