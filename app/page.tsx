import { FolderOpen, Image as ImageIcon, FileCode2, ShieldCheck } from "lucide-react";

const requiredFolders = [
  {
    icon: FileCode2,
    path: "design-files/pages",
    label: "Giao diện mẫu HTML (Desktop & Mobile)",
  },
  {
    icon: ImageIcon,
    path: "design-files/images",
    label: "Ảnh tĩnh, ảnh nội dung & hướng dẫn .md",
  },
  {
    icon: ShieldCheck,
    path: "design-files/nk copyright",
    label: "Thanh bản quyền demo (.demo-notice & NK.svg)",
  },
  {
    icon: FolderOpen,
    path: "favicon",
    label: "File favicon gốc để chuyển đổi sang public/",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <div
        role="note"
        className="w-full bg-slate-900 text-slate-200 text-xs sm:text-sm py-2 px-4 text-center"
      >
        Trang web demo bởi{" "}
        <a
          href="https://nklamweb.com"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-amber-400 underline underline-offset-4 hover:text-amber-300 transition-colors"
        >
          NK làm web
        </a>
      </div>

      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-sm font-bold text-white">
              NL
            </span>
            <span className="text-base font-semibold tracking-tight text-slate-900">
              ngockiem/nangluong
            </span>
          </div>
          <span className="text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-md">
            Next.js 15 sẵn sàng
          </span>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Dự án Next.js đã khởi động thành công
          </h1>
          <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-600">
            Kho GitHub <code className="rounded bg-slate-100 px-1.5 py-0.5 text-slate-800">ngockiem/nangluong</code> hiện mới chỉ có tệp{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-slate-800">.gitattributes</code>. Khung dự án Next.js (App Router + TypeScript + Tailwind CSS) đã được khởi tạo để máy chủ chạy ổn định và sẵn sàng dựng giao diện ngay khi bạn tải lên tài nguyên thiết kế.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {requiredFolders.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.path}
                  className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white border border-slate-200 text-emerald-700">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold text-slate-900 font-mono">
                      {item.path}
                    </h2>
                    <p className="mt-1 text-xs sm:text-sm text-slate-600">
                      {item.label}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
        Đẩy thư mục tài nguyên lên GitHub hoặc tải vào dự án và nhắn lại để xây dựng toàn bộ giao diện.
      </footer>
    </div>
  );
}
