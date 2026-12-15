"use client";

import { useState } from "react";
import { Menu, ShieldCheck, X } from "lucide-react";

const NAV_ITEMS = [
  { href: "#gioi-thieu", label: "Giới thiệu" },
  { href: "#giai-phap", label: "Giải pháp" },
  { href: "#hoat-dong", label: "Hoạt động" },
  { href: "#hoi-dap", label: "Hỏi đáp" },
  { href: "#lien-he", label: "Liên hệ" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="#" className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#005BAA] text-[#FDB913] shadow-sm">
            <ShieldCheck className="h-6 w-6" />
          </span>
          <span className="leading-tight">
            <span className="block text-base font-bold text-[#005BAA] sm:text-lg">
              Nhóm Thiên Hoàng
            </span>
            <span className="block text-xs font-medium text-slate-500">
              Bảo Việt Nhân thọ Gia Lai
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-[#003366] transition-colors hover:text-[#005BAA]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#dang-ky"
            className="rounded-xl bg-[#FDB913] px-4 py-2.5 text-sm font-bold text-[#003366] shadow-sm transition hover:brightness-95"
          >
            Nhận tư vấn
          </a>
          <button
            type="button"
            aria-label={menuOpen ? "Đóng menu" : "Mở menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-[#003366] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-slate-100 bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-semibold text-[#003366] active:bg-[#F4F7FA]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
