import type { Metadata } from "next";
import { Be_Vietnam_Pro, Inter } from "next/font/google";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-be-vietnam-pro",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nhóm Thiên Hoàng – Bảo Việt Nhân thọ Gia Lai",
  description:
    "Tư vấn giải pháp bảo vệ tài chính, quỹ học vấn, chăm sóc sức khỏe và hưu trí an nhàn cùng Nhóm Thiên Hoàng – Bảo Việt Nhân thọ Gia Lai.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${beVietnamPro.variable} ${inter.variable}`}>
      <body className="antialiased selection:bg-[#005BAA]/15 selection:text-[#003366]">
        {children}
      </body>
    </html>
  );
}
