import type { Metadata } from 'next';
import { NewsClient } from '@/components/NewsClient';
import { CtaBanner } from '@/components/CtaBanner';

export const metadata: Metadata = {
  title: 'Tin tức & Kiến thức Năng lượng',
  description:
    'Góc nhìn kỹ thuật, kinh nghiệm vận hành thực tế và hướng dẫn tính toán hiệu quả đầu tư điện mặt trời cho hộ gia đình và doanh nghiệp Việt Nam.',
};

export default function NewsPage() {
  return (
    <main>
      {/* SECTION 01 — NEWS HERO */}
      <section className="relative bg-deep-navy text-on-secondary py-section-sm lg:py-section-lg overflow-hidden">
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 1440 520"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 120 H380 L460 200 H1020 L1100 120 H1440"
            stroke="#2878A5"
            strokeOpacity="0.45"
            strokeWidth="1.4"
            className="energy-line"
          />
          <path
            d="M160 520 V400 L240 320 H860 L940 400 H1440"
            stroke="#E9B84D"
            strokeOpacity="0.35"
            strokeWidth="1.2"
            className="energy-line"
          />
          <circle cx="460" cy="200" r="4" fill="#E9B84D" className="pulse-node" />
          <circle cx="940" cy="400" r="4" fill="#2878A5" className="pulse-node" />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-page-margin lg:px-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-secondary text-balance">
              Tin tức &amp; Kiến thức Năng lượng.
            </h1>
            <p className="font-body text-body-md lg:text-body-lg text-on-surface-dark-muted text-pretty">
              Góc nhìn kỹ thuật, kinh nghiệm vận hành thực tế và hướng dẫn tính toán hiệu quả đầu tư điện mặt trời cho hộ gia đình và doanh nghiệp Việt Nam.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 02 — ARTICLES GRID, FILTER & PAGINATION */}
      <NewsClient />

      {/* SECTION 03 — CTA BANNER */}
      <CtaBanner
        heading="Cần kỹ sư tư vấn cấu hình phù hợp cho mái nhà bạn?"
        description="Đặt lịch khảo sát thực tế miễn phí hoặc xem các công trình Nhật Quang đã bàn giao trên toàn quốc."
        primaryLabel="Đặt lịch khảo sát"
        primaryHref="/lien-he"
        secondaryLabel="Xem dự án thực tế"
        secondaryHref="/du-an"
      />
    </main>
  );
}
