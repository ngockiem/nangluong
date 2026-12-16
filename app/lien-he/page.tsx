import type { Metadata } from 'next';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { FadeImage } from '@/components/FadeImage';
import { ContactForm } from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Liên hệ & Đặt lịch khảo sát',
  description:
    'Đặt lịch khảo sát mái nhà thực tế miễn phí hoặc nhận phương án kỹ thuật và báo giá điện mặt trời chi tiết từ đội ngũ kỹ sư NHẬT QUANG.',
};

const REGIONS = [
  {
    region: 'Miền Nam',
    cities: 'TP.HCM · Bình Dương · Long An · Đồng Nai',
    sla: 'Đội kỹ sư khảo sát trực tiếp trong vòng 24 giờ.',
  },
  {
    region: 'Miền Trung',
    cities: 'Đà Nẵng · Nha Trang · Quy Nhơn',
    sla: 'Khảo sát và lập phương án kỹ thuật trong 24–48 giờ.',
  },
  {
    region: 'Miền Bắc',
    cities: 'Hà Nội · Bắc Ninh · Hải Phòng',
    sla: 'Hỗ trợ khảo sát công trình dân dụng và nhà xưởng SME.',
  },
];

export default function ContactPage() {
  return (
    <main>
      {/* SECTION 01 — CONTACT HERO */}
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
              Liên hệ đội ngũ kỹ sư Nhật Quang.
            </h1>
            <p className="font-body text-body-md lg:text-body-lg text-on-surface-dark-muted text-pretty">
              Đặt lịch khảo sát mái nhà thực tế miễn phí hoặc nhận phương án kỹ thuật và báo giá chi tiết trong vòng 24 giờ làm việc.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 02 — CONTACT FORM & OFFICE INFO */}
      <section
        id="form-lien-he"
        className="relative bg-surface py-section-sm lg:py-section-lg border-b border-outline-variant overflow-hidden"
      >
        <svg
          className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 1440 760"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 110 H420 L500 190 H1080 L1160 110 H1440"
            stroke="#94A3B8"
            strokeOpacity="0.2"
            strokeWidth="1.2"
          />
          <path
            d="M180 760 V600 L260 520 H940 L1020 600 H1440"
            stroke="#94A3B8"
            strokeOpacity="0.16"
            strokeWidth="1"
          />
          <circle cx="500" cy="190" r="3" fill="#94A3B8" fillOpacity="0.28" />
          <circle cx="1020" cy="600" r="3" fill="#94A3B8" fillOpacity="0.25" />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-page-margin lg:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
            {/* Left: Consultation Form */}
            <div className="lg:col-span-7 rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs border-b border-outline-variant pb-gutter-md">
                <h2 className="font-headline text-headline-sm lg:text-headline-md text-deep-navy">
                  Đăng ký tư vấn &amp; khảo sát miễn phí
                </h2>
                <p className="font-body text-body-sm lg:text-body-md text-on-surface-variant">
                  Điền thông tin bên dưới, kỹ sư phụ trách khu vực sẽ liên hệ xác nhận lịch hẹn.
                </p>
              </div>

              <ContactForm />
            </div>

            {/* Right: Office & Direct Channels */}
            <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
              <div className="rounded-md overflow-hidden border border-outline-variant bg-surface-container-lowest">
                <div className="relative aspect-[16/10] overflow-hidden bg-surface-container">
                  <FadeImage
                    src="/images/contact_office_facade_1458x912_3x.webp"
                    alt="Văn phòng Công ty Điện mặt trời Nhật Quang"
                    fill
                    priority
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md">
                  <h3 className="font-headline text-title-lg lg:text-headline-sm text-deep-navy">
                    Thông tin liên hệ trực tiếp
                  </h3>

                  <div className="flex flex-col gap-gutter-md pt-gutter-xs border-t border-outline-variant">
                    <div className="flex items-start gap-gutter-sm">
                      <MapPin
                        className="w-5 h-5 text-energy-blue shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <span className="font-label text-label-sm text-outline block">
                          Trụ sở chính
                        </span>
                        <p className="font-body text-body-md text-deep-navy">
                          Tòa nhà Nhật Quang, TP. Thủ Đức, TP. Hồ Chí Minh
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-gutter-sm">
                      <Phone
                        className="w-5 h-5 text-energy-blue shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <span className="font-label text-label-sm text-outline block">
                          Hotline kỹ thuật
                        </span>
                        <p className="font-headline text-title-md text-deep-navy tabular-nums">
                          1900 0000 (Mẫu)
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-gutter-sm">
                      <Mail
                        className="w-5 h-5 text-energy-blue shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <span className="font-label text-label-sm text-outline block">
                          Email tiếp nhận hồ sơ
                        </span>
                        <p className="font-body text-body-md text-deep-navy">
                          lienhe@nhatquang.vn
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-gutter-sm">
                      <Clock
                        className="w-5 h-5 text-energy-blue shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <span className="font-label text-label-sm text-outline block">
                          Thời gian làm việc
                        </span>
                        <p className="font-body text-body-md text-deep-navy">
                          Thứ 2 – Thứ 7 · 08:00 – 17:30
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 — REGIONAL COVERAGE */}
      <section className="bg-deep-navy text-on-secondary py-section-sm lg:py-section-md">
        <div className="max-w-7xl mx-auto px-page-margin lg:px-gutter-xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg lg:gap-gutter-xl items-stretch">
            {REGIONS.map((item) => (
              <div
                key={item.region}
                className="rounded-md border border-outline-dark bg-surface-dark-elevated p-gutter-lg flex flex-col gap-gutter-xs"
              >
                <span className="font-label text-label-sm text-solar-yellow uppercase">
                  {item.region}
                </span>
                <h3 className="font-headline text-title-lg text-on-secondary">
                  {item.cities}
                </h3>
                <p className="font-body text-body-sm text-on-surface-dark-muted">
                  {item.sla}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
