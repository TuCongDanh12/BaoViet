"use client";

import { useState } from "react";
import { Loader2, Plus, Save, Trash2, Upload } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { uploadMediaFile } from "@/lib/supabase/storage";
import type { FaqItem, Solution } from "@/types/cms";

interface SolutionsFaqTabProps {
  initialSolutions: Solution[];
  initialFaqs: FaqItem[];
  onSaved: (message: string) => void;
  onError: (message: string) => void;
}

export function SolutionsFaqTab({
  initialSolutions,
  initialFaqs,
  onSaved,
  onError,
}: SolutionsFaqTabProps) {
  const [solutions, setSolutions] = useState<Solution[]>(initialSolutions);
  const [faqs, setFaqs] = useState<FaqItem[]>(initialFaqs);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [newSolutionTitle, setNewSolutionTitle] = useState("");
  const [newQuestion, setNewQuestion] = useState("");
  const [newAnswer, setNewAnswer] = useState("");

  async function handleSolutionImageUpload(solutionId: string, file?: File) {
    if (!file) return;
    setBusyId(`upload-${solutionId}`);
    try {
      const supabase = createSupabaseBrowserClient();
      const res = await uploadMediaFile(supabase, file, "solutions", "image");
      if (res.error || !res.url) {
        onError(res.error || "Không thể tải ảnh gói giải pháp.");
        return;
      }
      setSolutions((prev) =>
        prev.map((s) => (s.id === solutionId ? { ...s, image_url: res.url! } : s))
      );
      onSaved("Đã tải ảnh lên! Bấm Lưu gói này để hoàn tất.");
    } finally {
      setBusyId(null);
    }
  }

  async function handleSaveSolution(sol: Solution) {
    setBusyId(`save-${sol.id}`);
    try {
      const supabase = createSupabaseBrowserClient();
      const { error } = await supabase
        .from("solutions")
        .update({
          title: sol.title.trim() || "Bổ sung sau",
          image_url: sol.image_url.trim(),
          highlights: sol.highlights.filter((h) => h.trim().length > 0),
          sort_order: sol.sort_order,
          is_active: sol.is_active,
          updated_at: new Date().toISOString(),
        })
        .eq("id", sol.id);

      if (error) {
        onError(`Lỗi lưu giải pháp: ${error.message}`);
        return;
      }
      onSaved(`Đã lưu giải pháp "${sol.title}".`);
    } finally {
      setBusyId(null);
    }
  }

  async function handleAddSolution(e: React.FormEvent) {
    e.preventDefault();
    if (!newSolutionTitle.trim()) return;
    setBusyId("add-solution");
    try {
      const supabase = createSupabaseBrowserClient();
      const { data, error } = await supabase
        .from("solutions")
        .insert({
          title: newSolutionTitle.trim(),
          sort_order: solutions.length + 1,
          highlights: ["Bổ sung sau", "Bổ sung sau", "Bổ sung sau"],
          is_active: true,
        })
        .select("*")
        .single();

      if (error || !data) {
        onError(`Không thể thêm giải pháp: ${error?.message ?? ""}`);
        return;
      }
      setSolutions((prev) => [...prev, data as Solution]);
      setNewSolutionTitle("");
      onSaved("Đã thêm gói giải pháp mới.");
    } finally {
      setBusyId(null);
    }
  }

  async function handleDeleteSolution(id: string) {
    if (!window.confirm("Bạn chắc chắn muốn xóa gói giải pháp này?")) return;
    setBusyId(`del-${id}`);
    try {
      const supabase = createSupabaseBrowserClient();
      const { error } = await supabase.from("solutions").delete().eq("id", id);
      if (error) {
        onError(`Không thể xóa: ${error.message}`);
        return;
      }
      setSolutions((prev) => prev.filter((s) => s.id !== id));
      onSaved("Đã xóa gói giải pháp.");
    } finally {
      setBusyId(null);
    }
  }

  async function handleSaveFaq(faq: FaqItem) {
    setBusyId(`faq-${faq.id}`);
    try {
      const supabase = createSupabaseBrowserClient();
      const { error } = await supabase
        .from("faqs")
        .update({
          question: faq.question.trim(),
          answer: faq.answer.trim(),
          sort_order: faq.sort_order,
        })
        .eq("id", faq.id);

      if (error) {
        onError(`Lỗi lưu câu hỏi: ${error.message}`);
        return;
      }
      onSaved("Đã lưu câu hỏi FAQ.");
    } finally {
      setBusyId(null);
    }
  }

  async function handleAddFaq(e: React.FormEvent) {
    e.preventDefault();
    if (!newQuestion.trim() || !newAnswer.trim()) return;
    setBusyId("add-faq");
    try {
      const supabase = createSupabaseBrowserClient();
      const { data, error } = await supabase
        .from("faqs")
        .insert({
          question: newQuestion.trim(),
          answer: newAnswer.trim(),
          sort_order: faqs.length + 1,
        })
        .select("*")
        .single();

      if (error || !data) {
        onError(`Không thể thêm câu hỏi: ${error?.message ?? ""}`);
        return;
      }
      setFaqs((prev) => [...prev, data as FaqItem]);
      setNewQuestion("");
      setNewAnswer("");
      onSaved("Đã thêm câu hỏi thường gặp.");
    } finally {
      setBusyId(null);
    }
  }

  async function handleDeleteFaq(id: string) {
    if (!window.confirm("Bạn chắc chắn muốn xóa câu hỏi này?")) return;
    setBusyId(`del-faq-${id}`);
    try {
      const supabase = createSupabaseBrowserClient();
      const { error } = await supabase.from("faqs").delete().eq("id", id);
      if (error) {
        onError(`Không thể xóa FAQ: ${error.message}`);
        return;
      }
      setFaqs((prev) => prev.filter((f) => f.id !== id));
      onSaved("Đã xóa câu hỏi FAQ.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-[#003366]">
          Các nhóm giải pháp bảo hiểm
        </h2>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {solutions.map((sol) => (
            <div
              key={sol.id}
              className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <input
                  type="text"
                  value={sol.title}
                  onChange={(e) =>
                    setSolutions((prev) =>
                      prev.map((item) =>
                        item.id === sol.id ? { ...item, title: e.target.value } : item
                      )
                    )
                  }
                  className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-base font-bold text-[#003366]"
                />
                <button
                  type="button"
                  aria-label="Xóa giải pháp"
                  onClick={() => handleDeleteSolution(sol.id)}
                  className="rounded-xl p-2 text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-center gap-3">
                {sol.image_url ? (
                  <img
                    src={sol.image_url}
                    alt={sol.title}
                    className="h-14 w-20 rounded-lg object-cover ring-1 ring-slate-200"
                  />
                ) : (
                  <div className="flex h-14 w-20 items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50 text-xs text-slate-400">
                    4:3
                  </div>
                )}

                <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#F4F7FA] px-3.5 py-2 text-xs font-bold text-[#005BAA] ring-1 ring-[#005BAA]/25">
                  {busyId === `upload-${sol.id}` ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Upload className="h-4 w-4" />
                  )}
                  <span>Tải ảnh minh họa</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleSolutionImageUpload(sol.id, e.target.files?.[0])
                    }
                  />
                </label>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">
                  Quyền lợi nổi bật (mỗi dòng 1 gạch đầu dòng)
                </label>
                <textarea
                  rows={4}
                  value={(sol.highlights ?? []).join("\n")}
                  onChange={(e) =>
                    setSolutions((prev) =>
                      prev.map((item) =>
                        item.id === sol.id
                          ? { ...item, highlights: e.target.value.split("\n") }
                          : item
                      )
                    )
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <button
                type="button"
                disabled={busyId === `save-${sol.id}`}
                onClick={() => handleSaveSolution(sol)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#005BAA] px-4 py-2 text-sm font-bold text-white hover:bg-[#004488] disabled:opacity-60"
              >
                {busyId === `save-${sol.id}` ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                <span>Lưu gói này</span>
              </button>
            </div>
          ))}
        </div>

        <form
          onSubmit={handleAddSolution}
          className="flex flex-col gap-2 rounded-2xl border border-dashed border-[#005BAA]/30 bg-white p-4 sm:flex-row"
        >
          <input
            type="text"
            value={newSolutionTitle}
            onChange={(e) => setNewSolutionTitle(e.target.value)}
            placeholder="Tên gói giải pháp mới..."
            className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2.5 text-base"
          />
          <button
            type="submit"
            disabled={busyId === "add-solution"}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FDB913] px-4 py-2.5 text-sm font-bold text-[#003366]"
          >
            <Plus className="h-4 w-4" />
            <span>Thêm gói giải pháp</span>
          </button>
        </form>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-bold text-[#003366]">Câu hỏi thường gặp (FAQ)</h2>

        <div className="space-y-3">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-2">
                <input
                  type="text"
                  value={faq.question}
                  onChange={(e) =>
                    setFaqs((prev) =>
                      prev.map((item) =>
                        item.id === faq.id ? { ...item, question: e.target.value } : item
                      )
                    )
                  }
                  className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-base font-bold text-[#003366]"
                />
                <button
                  type="button"
                  aria-label="Xóa câu hỏi"
                  onClick={() => handleDeleteFaq(faq.id)}
                  className="rounded-xl p-2 text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <textarea
                rows={2}
                value={faq.answer}
                onChange={(e) =>
                  setFaqs((prev) =>
                    prev.map((item) =>
                      item.id === faq.id ? { ...item, answer: e.target.value } : item
                    )
                  )
                }
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
              <button
                type="button"
                disabled={busyId === `faq-${faq.id}`}
                onClick={() => handleSaveFaq(faq)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#005BAA] px-4 py-2 text-sm font-bold text-white hover:bg-[#004488]"
              >
                <Save className="h-4 w-4" />
                <span>Lưu câu hỏi</span>
              </button>
            </div>
          ))}
        </div>

        <form
          onSubmit={handleAddFaq}
          className="space-y-3 rounded-2xl border border-dashed border-[#005BAA]/30 bg-white p-4"
        >
          <input
            type="text"
            required
            value={newQuestion}
            onChange={(e) => setNewQuestion(e.target.value)}
            placeholder="Câu hỏi mới..."
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base"
          />
          <textarea
            rows={2}
            required
            value={newAnswer}
            onChange={(e) => setNewAnswer(e.target.value)}
            placeholder="Nội dung giải đáp..."
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base"
          />
          <button
            type="submit"
            disabled={busyId === "add-faq"}
            className="inline-flex items-center gap-2 rounded-xl bg-[#FDB913] px-4 py-2.5 text-sm font-bold text-[#003366]"
          >
            <Plus className="h-4 w-4" />
            <span>Thêm câu hỏi FAQ</span>
          </button>
        </form>
      </section>
    </div>
  );
}
