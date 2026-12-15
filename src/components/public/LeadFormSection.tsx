"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import type { Advisor, Solution } from "@/types/cms";

interface LeadFormSectionProps {
  solutions: Solution[];
  advisors: Advisor[];
  selectedSolution: string;
  onChangeSelectedSolution: (value: string) => void;
}

export function LeadFormSection({
  solutions,
  advisors,
  selectedSolution,
  onChangeSelectedSolution,
}: LeadFormSectionProps) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [birthYear, setBirthYear] = useState("");
  const [preferredAdvisor, setPreferredAdvisor] = useState("Bất kỳ");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    if (!selectedSolution && solutions[0]) {
      onChangeSelectedSolution(solutions[0].title);
    }
  }, [selectedSolution, solutions, onChangeSelectedSolution]);

  const advisorOptions = [
    {
      value: "Tư vấn viên 1",
      label:
        advisors[0] && advisors[0].full_name !== "Bổ sung sau"
          ? `Tư vấn viên 1 – ${advisors[0].full_name}`
          : "Tư vấn viên 1",
    },
    {
      value: "Tư vấn viên 2",
      label:
        advisors[1] && advisors[1].full_name !== "Bổ sung sau"
          ? `Tư vấn viên 2 – ${advisors[1].full_name}`
          : "Tư vấn viên 2",
    },
    { value: "Bất kỳ", label: "Bất kỳ (Nhóm Thiên Hoàng sắp xếp)" },
  ];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: fullName,
          phone,
          birth_year: birthYear,
          solution_interest: selectedSolution || solutions[0]?.title || "",
          preferred_advisor: preferredAdvisor,
        }),
      });
      const json = (await res.json()) as { ok?: boolean; message?: string; error?: string };
      if (!res.ok || !json.ok) {
        setErrorMsg(json.error || "Không thể gửi đăng ký. Vui lòng thử lại.");
      } else {
        setSuccessMsg(
          json.message ||
            "Đăng ký thành công! Tư vấn viên Nhóm Thiên Hoàng sẽ liên hệ sớm nhất."
        );
        setFullName("");
        setPhone("");
        setBirthYear("");
      }
    } catch {
      setErrorMsg("Lỗi kết nối mạng. Vui lòng kiểm tra lại và thử lại.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="dang-ky" className="bg-[#FFFFFF] py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-3xl border border-[#005BAA]/15 bg-[#F4F7FA] p-6 shadow-md sm:p-10">
          <div className="text-center">
            <span className="inline-block rounded-full bg-[#FDB913] px-3.5 py-1 text-xs font-bold uppercase tracking-wide text-[#003366]">
              Miễn phí 100%
            </span>
            <h2 className="mt-3 text-2xl font-bold text-[#003366] sm:text-3xl">
              Đăng ký nhận bảng minh họa miễn phí
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Để lại thông tin để Nhóm Thiên Hoàng thiết kế bảng minh họa quyền lợi chi tiết theo đúng độ tuổi và nhu cầu của bạn.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="lead-full-name"
                  className="mb-1.5 block text-sm font-bold text-[#003366]"
                >
                  Họ và tên <span className="text-red-600">*</span>
                </label>
                <input
                  id="lead-full-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Ví dụ: Nguyễn Văn An"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 outline-none focus:border-[#005BAA] focus:ring-2 focus:ring-[#005BAA]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="lead-phone"
                  className="mb-1.5 block text-sm font-bold text-[#003366]"
                >
                  Số điện thoại / Zalo <span className="text-red-600">*</span>
                </label>
                <input
                  id="lead-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Ví dụ: 0912 345 678"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 outline-none focus:border-[#005BAA] focus:ring-2 focus:ring-[#005BAA]/20"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="lead-birth-year"
                  className="mb-1.5 block text-sm font-bold text-[#003366]"
                >
                  Năm sinh
                </label>
                <input
                  id="lead-birth-year"
                  type="text"
                  inputMode="numeric"
                  maxLength={4}
                  value={birthYear}
                  onChange={(e) => setBirthYear(e.target.value)}
                  placeholder="Ví dụ: 1988"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 outline-none focus:border-[#005BAA] focus:ring-2 focus:ring-[#005BAA]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="lead-advisor"
                  className="mb-1.5 block text-sm font-bold text-[#003366]"
                >
                  Chọn tư vấn viên hỗ trợ
                </label>
                <select
                  id="lead-advisor"
                  value={preferredAdvisor}
                  onChange={(e) => setPreferredAdvisor(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 outline-none focus:border-[#005BAA] focus:ring-2 focus:ring-[#005BAA]/20"
                >
                  {advisorOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="lead-solution"
                className="mb-1.5 block text-sm font-bold text-[#003366]"
              >
                Nhu cầu quan tâm
              </label>
              <select
                id="lead-solution"
                value={selectedSolution}
                onChange={(e) => onChangeSelectedSolution(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 outline-none focus:border-[#005BAA] focus:ring-2 focus:ring-[#005BAA]/20"
              >
                {solutions.map((sol) => (
                  <option key={sol.id} value={sol.title}>
                    {sol.title}
                  </option>
                ))}
              </select>
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
              >
                {errorMsg}
              </div>
            )}

            {successMsg && (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3.5 text-sm font-semibold text-emerald-800"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                <span>{successMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FDB913] px-6 py-4 text-base font-bold text-[#003366] shadow-md transition hover:brightness-95 disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span>Đang gửi thông tin...</span>
                </>
              ) : (
                <>
                  <Send className="h-5 w-5" />
                  <span>Gửi yêu cầu nhận bảng minh họa</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
