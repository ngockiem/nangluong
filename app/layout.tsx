import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-be-vietnam-pro",
});

export const metadata: Metadata = {
  title: "Năng Lượng — Web Demo",
  description:
    "Dự án web Next.js (App Router, TypeScript, Tailwind CSS) được khởi tạo từ kho GitHub ngockiem/nangluong.",
  openGraph: {
    title: "Năng Lượng — Web Demo",
    description:
      "Dự án web Next.js (App Router, TypeScript, Tailwind CSS) được khởi tạo từ kho GitHub ngockiem/nangluong.",
    type: "website",
    locale: "vi_VN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${beVietnamPro.variable} scroll-smooth`}>
      <body className="min-h-screen bg-slate-50 font-sans text-slate-900 antialiased overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
