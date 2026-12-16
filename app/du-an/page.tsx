import type { Metadata } from 'next';
import { ArrowDown } from 'lucide-react';
import { FadeImage } from '@/components/FadeImage';
import { EnergyButton } from '@/components/EnergyButton';
import { ProjectsClient } from '@/components/ProjectsClient';
import { CtaBanner } from '@/components/CtaBanner';

export const metadata: Metadata = {
  title: 'Dự án Tiêu biểu',
  description:
    'Tổng hợp các dự án điện mặt trời hộ gia đình, văn phòng và nhà xưởng SME do đội ngũ kỹ sư NHẬT QUANG thiết kế và thi công trọn gói.',
};

export default function ProjectsPage() {
  return (
    <main>
      {/* SECTION 01 — PROJECTS HERO */}
      <section className="relative bg-deep-navy text-on-secondary py-section-sm lg:py-section-lg overflow-hidden">
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 1440 620"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 140 H380 L460 220 H1020 L1100 140 H1440"
            stroke="#2878A5"
            strokeOpacity="0.45"
            strokeWidth="1.4"
            className="energy-line"
          />
          <path
            d="M160 620 V500 L240 420 H860 L940 500 H1440"
            stroke="#E9B84D"
            strokeOpacity="0.35"
            strokeWidth="1.2"
            className="energy-line"
          />
          <circle cx="460" cy="220" r="4" fill="#E9B84D" className="pulse-node" />
          <circle cx="940" cy="500" r="4" fill="#2878A5" className="pulse-node" />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-page-margin lg:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-end">
            <div className="lg:col-span-7 flex flex-col gap-gutter-md lg:gap-gutter-lg">
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-secondary text-balance">
                Công trình thực tế đã bàn giao.
              </h1>
              <p className="font-body text-body-md lg:text-body-lg text-on-surface-dark-muted max-w-2xl text-pretty">
                Tổng hợp các dự án điện mặt trời hộ gia đình, văn phòng và nhà xưởng SME do đội ngũ kỹ sư Nhật Quang trực tiếp khảo sát, thiết kế và thi công trọn gói.
              </p>
              <div className="flex flex-wrap items-center gap-gutter-sm lg:gap-gutter-md">
                <EnergyButton href="#danh-sach-du-an" variant="primary" className="py-3">
                  <span>Xem danh sách dự án</span>
                  <ArrowDown
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </EnergyButton>
                <EnergyButton
                  href="/giai-phap#cong-cu-uoc-tinh"
                  variant="secondary"
                  className="py-3"
                >
                  <span>Ước tính công trình tương tự</span>
                </EnergyButton>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-3 gap-gutter-sm sm:gap-gutter-md pt-gutter-lg lg:pt-0 border-t lg:border-t-0 lg:border-l border-outline-dark lg:pl-gutter-xl">
              <div className="flex flex-col gap-gutter-xs">
                <p className="font-display text-headline-lg-mobile lg:text-headline-lg text-solar-yellow tabular-nums">
                  85+
                </p>
                <p className="font-body text-body-sm text-on-surface-dark-muted">
                  Công trình bàn giao
                </p>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <p className="font-display text-headline-lg-mobile lg:text-headline-lg text-on-secondary tabular-nums whitespace-nowrap">
                  4,2 MWp
                </p>
                <p className="font-body text-body-sm text-on-surface-dark-muted">
                  Tổng công suất
                </p>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <p className="font-display text-headline-lg-mobile lg:text-headline-lg text-solar-green tabular-nums">
                  99,4%
                </p>
                <p className="font-body text-body-sm text-on-surface-dark-muted">
                  Thời gian ổn định
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02 — INTERACTIVE PROJECT DIRECTORY */}
      <ProjectsClient />

      {/* SECTION 03 — FEATURED CASE STUDY BREAKDOWN */}
      <section className="relative bg-deep-navy text-on-secondary py-section-sm lg:py-section-lg overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto px-page-margin lg:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <span className="font-label text-label-sm text-solar-yellow uppercase">
                Hồ sơ công trình tiêu biểu
              </span>
              <h2 className="font-headline text-headline-sm lg:text-headline-md text-on-secondary">
                Xưởng cơ khí Tân Uyên — 120 kWp.
              </h2>
              <p className="font-body text-body-md text-on-surface-dark-muted text-pretty">
                Doanh nghiệp vận hành 20 máy phay CNC từ 7h30 đến 17h00 mỗi ngày, chịu chi phí điện giờ cao điểm cao. Nhật Quang đã thiết kế hệ hòa lưới bám tải gồm 208 tấm pin công suất 580 Wp và biến tần 110 kW, thi công hoàn thiện trong 14 ngày không gián đoạn sản xuất.
              </p>
              <div className="grid grid-cols-3 gap-gutter-sm sm:gap-gutter-md pt-gutter-md border-t border-outline-dark">
                <div>
                  <p className="font-display text-headline-sm lg:text-headline-md text-solar-yellow tabular-nums">
                    16.200
                  </p>
                  <p className="font-body text-body-sm text-on-surface-dark-muted">
                    kWh/tháng thực tế
                  </p>
                </div>
                <div>
                  <p className="font-display text-headline-sm lg:text-headline-md text-solar-green tabular-nums">
                    42%
                  </p>
                  <p className="font-body text-body-sm text-on-surface-dark-muted">
                    Giảm tiền điện
                  </p>
                </div>
                <div>
                  <p className="font-display text-headline-sm lg:text-headline-md text-on-secondary tabular-nums">
                    3,8 năm
                  </p>
                  <p className="font-body text-body-sm text-on-surface-dark-muted">
                    Hoàn vốn dự kiến
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 relative rounded-md overflow-hidden border border-outline-dark bg-surface-dark-elevated aspect-[16/10]">
              <FadeImage
                src="/images/home_project_tan_binh_garment_factory_2097x1170_3x.webp"
                alt="Toàn cảnh hệ thống điện mặt trời 120 kWp tại xưởng cơ khí Tân Uyên"
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04 — CTA BANNER */}
      <CtaBanner
        heading="Muốn triển khai công trình tương tự cho mái nhà hoặc nhà xưởng?"
        description="Ước tính nhanh công suất phù hợp hoặc đặt lịch kỹ sư Nhật Quang khảo sát thực tế hoàn toàn miễn phí."
        primaryLabel="Ước tính công suất ngay"
        primaryHref="/giai-phap#cong-cu-uoc-tinh"
        secondaryLabel="Đặt lịch khảo sát"
        secondaryHref="/lien-he"
        borderTop
      />
    </main>
  );
}
