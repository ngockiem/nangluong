import type { Metadata } from 'next';
import { ArrowDown, BatteryCharging, Check, Sun } from 'lucide-react';
import { FadeImage } from '@/components/FadeImage';
import { EnergyButton } from '@/components/EnergyButton';
import { SolutionsClient } from '@/components/SolutionsClient';
import { CtaBanner } from '@/components/CtaBanner';

export const metadata: Metadata = {
  title: 'Giải pháp & Ước tính Năng lượng',
  description:
    'So sánh hệ thống điện mặt trời Hòa lưới Bám tải và Hybrid Lưu trữ, lựa chọn gói theo quy mô và ước tính công suất đầu tư ngay.',
};

export default function SolutionsPage() {
  return (
    <main>
      {/* SECTION 01 — SOLUTIONS HERO */}
      <section className="relative bg-deep-navy text-on-secondary py-section-sm lg:py-section-lg overflow-hidden">
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 1440 680"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 120 H360 L440 200 H980 L1060 120 H1440"
            stroke="#2878A5"
            strokeOpacity="0.45"
            strokeWidth="1.4"
            className="energy-line"
          />
          <path
            d="M180 680 V540 L260 460 H880 L960 540 H1440"
            stroke="#E9B84D"
            strokeOpacity="0.35"
            strokeWidth="1.2"
            className="energy-line"
          />
          <circle cx="440" cy="200" r="4" fill="#E9B84D" className="pulse-node" />
          <circle cx="960" cy="540" r="4" fill="#2878A5" className="pulse-node" />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-page-margin lg:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-md lg:gap-gutter-lg">
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-secondary text-balance">
                Giải pháp điện mặt trời theo nhu cầu.
              </h1>
              <p className="font-body text-body-md lg:text-body-lg text-on-surface-dark-muted text-pretty">
                Lựa chọn cấu hình hòa lưới bám tải hoặc lưu trữ hybrid phù hợp với mái nhà, văn phòng và xí nghiệp sản xuất tại Việt Nam.
              </p>
              <div className="flex flex-wrap items-center gap-gutter-sm lg:gap-gutter-md">
                <EnergyButton href="#cong-cu-uoc-tinh" variant="primary" className="py-3">
                  <span>Ước tính chi phí ngay</span>
                  <ArrowDown
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </EnergyButton>
                <EnergyButton href="#goi-giai-phap" variant="secondary" className="py-3">
                  <span>Xem gói theo quy mô</span>
                </EnergyButton>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-gutter-md">
              <div className="relative rounded-md overflow-hidden aspect-[4/5] border border-outline-dark bg-surface-dark-elevated">
                <FadeImage
                  src="/images/solutions_residential_solar_card_858x1074_3x.webp"
                  alt="Giải pháp điện mặt trời cho hộ gia đình Việt Nam"
                  fill
                  priority
                  sizes="(min-width: 1024px) 24vw, 46vw"
                  className="object-cover"
                />
              </div>
              <div className="relative rounded-md overflow-hidden aspect-[4/5] mt-gutter-lg lg:mt-gutter-xl border border-outline-dark bg-surface-dark-elevated">
                <FadeImage
                  src="/images/solutions_industrial_solar_card_858x1074_3x.webp"
                  alt="Giải pháp điện mặt trời cho xí nghiệp và nhà xưởng"
                  fill
                  priority
                  sizes="(min-width: 1024px) 24vw, 46vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02 — SYSTEM ARCHITECTURES (ON-GRID VS HYBRID) */}
      <section
        id="mo-hinh-he-thong"
        className="relative bg-surface py-section-sm lg:py-section-lg border-b border-outline-variant overflow-hidden"
      >
        <div className="relative z-10 max-w-7xl mx-auto px-page-margin lg:px-gutter-xl">
          <div className="w-full flex flex-col gap-gutter-xs lg:gap-gutter-sm mb-gutter-lg lg:mb-gutter-xl">
            <h2 className="font-display text-display-md-mobile lg:text-display-md text-deep-navy">
              Hai mô hình hệ thống phổ biến.
            </h2>
            <p className="font-body text-body-sm lg:text-body-md text-on-surface-variant">
              Tùy theo thói quen sử dụng điện ban ngày hay nhu cầu dự phòng buổi tối, kỹ sư sẽ đề xuất cấu hình tối ưu nhất.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg lg:gap-gutter-xl items-stretch">
            {/* On-Grid */}
            <div className="rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-outline-variant pb-gutter-md">
                <div className="flex items-center gap-gutter-sm">
                  <Sun className="w-7 h-7 text-energy-blue shrink-0" aria-hidden="true" />
                  <h3 className="font-headline text-title-lg lg:text-headline-sm text-deep-navy">
                    Hệ thống Hòa lưới Bám tải
                  </h3>
                </div>
                <span className="font-label text-label-sm px-3 py-1 rounded-full bg-primary-container text-on-primary-container">
                  Tiết kiệm ban ngày
                </span>
              </div>
              <p className="font-body text-body-md text-on-surface-variant">
                Phù hợp cho hộ gia đình dùng điều hòa ban ngày, văn phòng công ty và xí nghiệp sản xuất hoạt động từ 7h00 – 17h00.
              </p>
              <ul className="flex flex-col gap-gutter-xs pt-gutter-xs text-deep-navy">
                {[
                  'Chi phí đầu tư ban đầu thấp nhất, hoàn vốn nhanh 3,5 – 4,5 năm',
                  'Thiết bị gọn nhẹ gồm tấm pin, biến tần hòa lưới và cảm biến bám tải',
                  'Không phát sinh chi phí bảo dưỡng pin lưu trữ',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-gutter-sm">
                    <Check
                      className="w-4 h-4 text-energy-blue shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span className="font-body text-body-md">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Hybrid / BESS */}
            <div className="rounded-md border border-outline-dark bg-deep-navy text-on-secondary p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-outline-dark pb-gutter-md">
                <div className="flex items-center gap-gutter-sm">
                  <BatteryCharging
                    className="w-7 h-7 text-solar-yellow shrink-0"
                    aria-hidden="true"
                  />
                  <h3 className="font-headline text-title-lg lg:text-headline-sm text-on-secondary">
                    Hệ thống Hybrid Lưu trữ
                  </h3>
                </div>
                <span className="font-label text-label-sm px-3 py-1 rounded-full bg-secondary-container text-solar-yellow">
                  Chủ động 24/7
                </span>
              </div>
              <p className="font-body text-body-md text-on-surface-dark-muted">
                Phù hợp cho gia đình sinh hoạt nhiều buổi tối, biệt thự, cửa hàng hoặc xưởng cần nguồn điện dự phòng khi mất điện lưới.
              </p>
              <ul className="flex flex-col gap-gutter-xs pt-gutter-xs text-on-secondary">
                {[
                  'Tích trữ điện dư ban ngày để sử dụng vào buổi tối và giờ cao điểm',
                  'Tự động chuyển mạch cấp điện dự phòng trong 10ms khi cúp điện',
                  'Pin lưu trữ Lithium LFP an toàn, tuổi thọ trên 6.000 chu kỳ sạc xả',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-gutter-sm">
                    <Check
                      className="w-4 h-4 text-solar-green shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span className="font-body text-body-md">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE PACKAGES, CALCULATOR & FAQ */}
      <SolutionsClient />

      {/* SECTION 05 — CTA BANNER */}
      <CtaBanner
        heading="Cần phương án thiết kế riêng cho mái nhà bạn?"
        description="Đặt lịch khảo sát thực tế miễn phí để kỹ sư Nhật Quang đo đạc và lên bản vẽ bố trí chi tiết."
        primaryLabel="Đặt lịch khảo sát"
        primaryHref="/lien-he"
        secondaryLabel="Về chúng tôi"
        secondaryHref="/ve-chung-toi"
        borderTop
      />
    </main>
  );
}
