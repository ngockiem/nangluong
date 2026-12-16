import type { Metadata } from 'next';
import { ArrowDown, Award, HardHat, Package } from 'lucide-react';
import { FadeImage } from '@/components/FadeImage';
import { EnergyButton } from '@/components/EnergyButton';
import { AboutCarousel } from '@/components/AboutCarousel';
import { CtaBanner } from '@/components/CtaBanner';

export const metadata: Metadata = {
  title: 'Về chúng tôi',
  description:
    'Tìm hiểu đội ngũ kỹ sư, năng lực thi công, phạm vi phục vụ và quy trình kỹ thuật 4 bước chuẩn mực của NHẬT QUANG.',
};

const PROCESS_STEPS = [
  {
    step: 'Bước 01',
    title: 'Khảo sát kết cấu & tải tiêu thụ',
    desc: 'Đo đạc trực tiếp diện tích mái, hướng nắng, điểm che bóng và biểu đồ dùng điện ban ngày để xác định công suất phù hợp.',
    image: '/images/about_step_01_site_survey_1776x1110_3x.webp',
    alt: 'Kỹ sư Nhật Quang đo đạc thực tế mái nhà bằng máy đo khoảng cách',
  },
  {
    step: 'Bước 02',
    title: 'Thiết kế hệ thống & chọn thiết bị',
    desc: 'Lên bản vẽ bố trí tấm pin, tính toán biến tần, tủ điện bảo vệ và thiết bị chính hãng có đầy đủ chứng từ CO/CQ.',
    image: '/images/about_step_02_system_design_1776x1110_3x.webp',
    alt: 'Kỹ sư điện mặt trời thiết kế bản vẽ bố trí tấm pin trên máy tính',
  },
  {
    step: 'Bước 03',
    title: 'Thi công chuẩn an toàn điện',
    desc: 'Lắp đặt khung giàn chắc chắn, đi dây âm ống gọn gàng, đấu nối tiếp địa và chống sét lan truyền theo tiêu chuẩn kỹ thuật.',
    image: '/images/about_step_03_solar_installation_1776x1110_3x.webp',
    alt: 'Kỹ thuật viên lắp đặt tấm pin lên khung nhôm và đi ống dây điện chuẩn an toàn',
  },
  {
    step: 'Bước 04',
    title: 'Nghiệm thu & bảo trì định kỳ',
    desc: 'Kiểm tra thông số vận hành, cài đặt theo dõi sản lượng trên điện thoại và đồng hành bảo dưỡng hệ thống dài lâu.',
    image: '/images/about_step_04_testing_handover_1776x1110_3x.webp',
    alt: 'Kỹ sư kiểm tra thông số biến tần và tủ điện bằng đồng hồ đo trước khi bàn giao',
  },
];

export default function AboutPage() {
  return (
    <main>
      {/* SECTION 01 — KINETIC ARCHITECTURAL HERO */}
      <section className="relative bg-deep-navy text-on-secondary py-section-sm lg:py-section-lg overflow-hidden">
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 1440 760"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 120 H340 L420 200 H920 L1000 120 H1440"
            stroke="#2878A5"
            strokeOpacity="0.45"
            strokeWidth="1.4"
            className="energy-line"
          />
          <path
            d="M160 760 V600 L240 520 H720 L800 600 H1440"
            stroke="#E9B84D"
            strokeOpacity="0.35"
            strokeWidth="1.2"
            className="energy-line"
          />
          <path
            d="M1120 0 V180 L1040 260 V540"
            stroke="#8BAF69"
            strokeOpacity="0.35"
            strokeWidth="1.2"
            className="energy-line"
          />
          <circle cx="420" cy="200" r="4.5" fill="#E9B84D" className="pulse-node" />
          <circle cx="1000" cy="120" r="4" fill="#2878A5" className="pulse-node" />
          <circle cx="720" cy="520" r="4" fill="#8BAF69" className="pulse-node" />
          <g transform="translate(1080 340)">
            <circle
              cx="0"
              cy="0"
              r="240"
              stroke="#CBD5E1"
              strokeOpacity="0.1"
              strokeWidth="1"
              strokeDasharray="6 10"
              className="orbit-spin"
            />
            <circle cx="0" cy="0" r="180" stroke="#2878A5" strokeOpacity="0.2" strokeWidth="1" />
          </g>
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-page-margin lg:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-md lg:gap-gutter-lg">
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-secondary text-balance">
                Điện mặt trời chuẩn kỹ thuật.
              </h1>
              <p className="font-body text-body-md lg:text-body-lg text-on-surface-dark-muted text-pretty">
                Thiết kế và thi công hệ thống điện mặt trời tối ưu cho hộ gia đình và doanh nghiệp Việt Nam.
              </p>

              <div className="flex flex-wrap items-center gap-gutter-sm lg:gap-gutter-md">
                <EnergyButton href="#khach-hang" variant="primary" className="py-3">
                  <span>Phạm vi phục vụ</span>
                  <ArrowDown
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </EnergyButton>
                <EnergyButton href="#quy-trinh" variant="secondary" className="py-3">
                  <span>Quy trình 4 bước</span>
                </EnergyButton>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-md pt-gutter-md lg:pt-gutter-lg border-t border-outline-dark">
                <div className="flex flex-col gap-gutter-xs">
                  <p className="font-display text-headline-md text-on-secondary tabular-nums">
                    85<span className="text-solar-yellow">+</span>
                  </p>
                  <p className="font-body text-body-sm text-on-surface-dark-muted">Công trình</p>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <p className="font-display text-headline-md text-on-secondary tabular-nums">
                    4,2<span className="text-solar-yellow"> MWp</span>
                  </p>
                  <p className="font-body text-body-sm text-on-surface-dark-muted">Công suất</p>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <p className="font-display text-headline-md text-on-secondary tabular-nums">
                    6<span className="text-solar-yellow">+</span>
                  </p>
                  <p className="font-body text-body-sm text-on-surface-dark-muted">Năm</p>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <p className="font-display text-headline-md text-on-secondary tabular-nums">
                    70<span className="text-solar-yellow">+</span>
                  </p>
                  <p className="font-body text-body-sm text-on-surface-dark-muted">Khách hàng</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 relative flex items-center justify-center py-gutter-sm lg:py-gutter-md">
              <div className="relative w-full max-w-lg">
                <div className="relative aspect-[4/4.2] rounded-xl overflow-hidden border border-outline-dark bg-surface-dark-elevated">
                  <FadeImage
                    src="/images/about_hero_solar_engineers_1530x1608_3x.webp"
                    alt="Đội ngũ kỹ sư điện mặt trời Nhật Quang kiểm tra hệ thống tấm pin"
                    fill
                    priority
                    sizes="(min-width: 1024px) 44vw, 100vw"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/60 via-transparent to-transparent" />
                </div>

                <div className="hidden sm:block absolute -bottom-6 -left-6 w-48 aspect-[4/3] rounded-md overflow-hidden border-2 border-deep-navy bg-surface-dark-elevated float-card">
                  <div className="relative w-full h-full">
                    <FadeImage
                      src="/images/home_high_efficiency_solar_array_3648x1563_3x.webp"
                      alt="Hệ thống tấm pin quang điện hiệu suất cao"
                      fill
                      sizes="192px"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className="absolute -top-3 right-2 sm:-top-4 sm:right-4 px-gutter-md py-2 rounded-full bg-secondary-container border border-outline-dark flex items-center gap-gutter-sm float-card">
                  <span className="w-2.5 h-2.5 rounded-full bg-solar-green" />
                  <span className="font-label text-label-md text-on-secondary">
                    Vận hành ổn định · 24/7
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02 — COMPANY OVERVIEW + 3-IMAGE SLIDER */}
      <section
        id="ve-nhat-quang"
        className="relative bg-surface py-section-sm lg:py-section-lg border-b border-outline-variant overflow-hidden"
      >
        <svg
          className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 1440 620"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 100 H360 L440 180 H980 L1060 100 H1440"
            stroke="#94A3B8"
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />
          <path
            d="M220 620 V500 L300 420 H920 L1000 500 H1440"
            stroke="#94A3B8"
            strokeOpacity="0.18"
            strokeWidth="1"
          />
          <circle cx="440" cy="180" r="3" fill="#94A3B8" fillOpacity="0.3" />
          <circle cx="1000" cy="500" r="3" fill="#94A3B8" fillOpacity="0.28" />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-page-margin lg:px-gutter-xl">
          <div className="w-full flex flex-col gap-gutter-xs lg:gap-gutter-sm mb-gutter-lg lg:mb-gutter-xl">
            <h2 className="font-display text-display-md-mobile lg:text-display-md text-deep-navy">
              Về Nhật Quang.
            </h2>
            <p className="font-body text-body-sm lg:text-body-md text-on-surface-variant">
              Đơn vị kỹ thuật điện mặt trời chú trọng tính thực tế, an toàn và hiệu quả dài hạn cho công trình Việt Nam.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
              <p className="font-body text-body-md lg:text-body-lg text-deep-navy text-pretty">
                Được thành lập bởi đội ngũ kỹ sư điện và năng lượng tái tạo, NHẬT QUANG tập trung vào các giải pháp điện mặt trời áp mái và lưu trữ vừa vặn với nhu cầu sử dụng thực tế tại Việt Nam.
              </p>

              <div className="flex flex-col divide-y divide-outline-variant border-y border-outline-variant">
                <div className="py-gutter-md flex items-start gap-gutter-md">
                  <HardHat className="w-6 h-6 text-energy-blue shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-title text-title-md text-deep-navy">
                      Chuyên môn kỹ thuật đồng bộ
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      Tư vấn, thiết kế và thi công trọn gói hệ thống hòa lưới bám tải và lưu trữ hybrid cho nhà ở, văn phòng và xí nghiệp.
                    </p>
                  </div>
                </div>

                <div className="py-gutter-md flex items-start gap-gutter-md">
                  <Award className="w-6 h-6 text-energy-blue shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-title text-title-md text-deep-navy">
                      Hơn 6 năm kinh nghiệm thực tế
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      Đã hoàn thiện hơn 85 công trình với tổng công suất 4,2 MWp, am hiểu đặc thù mái ngói, mái tôn và lưới điện tại Việt Nam.
                    </p>
                  </div>
                </div>

                <div className="py-gutter-md flex items-start gap-gutter-md">
                  <Package className="w-6 h-6 text-energy-blue shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-title text-title-md text-deep-navy">
                      Chủ động kho thiết bị &amp; nhân sự
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      Kho vật tư sẵn sàng tại TP.HCM cùng đội ngũ kỹ thuật cơ hữu giúp thi công đúng hẹn và bảo hành nhanh chóng.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <AboutCarousel />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 — CLIENT SEGMENTS & SCOPE (6-IMAGE BENTO GRID) */}
      <section
        id="khach-hang"
        className="relative bg-surface py-section-sm lg:py-section-lg border-b border-outline-variant overflow-hidden"
      >
        <div className="relative z-10 max-w-7xl mx-auto px-page-margin lg:px-gutter-xl">
          <div className="w-full flex flex-col gap-gutter-xs lg:gap-gutter-sm mb-gutter-lg lg:mb-gutter-xl">
            <h2 className="font-display text-display-md-mobile lg:text-display-md text-deep-navy">
              Khách hàng &amp; phạm vi phục vụ.
            </h2>
            <p className="font-body text-body-sm lg:text-body-md text-on-surface-variant">
              Sáu nhóm công trình tiêu biểu từ nhà ở dân dụng đến văn phòng và xí nghiệp sản xuất tại Việt Nam.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 lg:auto-rows-[210px] gap-gutter-md">
            {/* Bento 1 */}
            <div className="lg:col-span-5 lg:row-span-2 aspect-[4/3] lg:aspect-auto lg:min-h-[260px] relative rounded-md overflow-hidden border border-outline-variant bg-deep-navy group">
              <FadeImage
                src="/images/home_residential_solar_solution_1776x1110_3x.webp"
                alt="Nhà cấp 4 mái Thái lắp điện mặt trời"
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-deep-navy via-deep-navy/75 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 lg:p-gutter-lg flex flex-col gap-1">
                <span className="font-label text-label-sm text-solar-yellow tabular-nums">
                  5 – 8 kWp · Hộ gia đình
                </span>
                <h3 className="font-headline text-title-lg lg:text-headline-sm text-on-secondary">
                  Nhà cấp 4 mái Thái
                </h3>
                <p className="hidden sm:block font-body text-body-sm text-on-surface-dark-muted">
                  Thiết kế áp mái ngói gọn gàng, tối ưu chi phí điện sinh hoạt hằng tháng.
                </p>
              </div>
            </div>

            {/* Bento 2 */}
            <div className="lg:col-span-4 lg:row-span-1 aspect-[16/10] lg:aspect-auto lg:min-h-[210px] relative rounded-md overflow-hidden border border-outline-variant bg-deep-navy group">
              <FadeImage
                src="/images/home_project_thu_duc_townhouse_1479x1170_3x.webp"
                alt="Nhà phố hiện đại 2 tầng tại Thủ Đức"
                fill
                sizes="(min-width: 1024px) 34vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-deep-navy via-deep-navy/75 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 lg:p-gutter-md flex flex-col gap-0.5">
                <span className="font-label text-label-sm text-solar-yellow tabular-nums">
                  8 – 12 kWp
                </span>
                <h3 className="font-headline text-title-lg text-on-secondary">
                  Nhà phố hiện đại
                </h3>
              </div>
            </div>

            {/* Bento 3 */}
            <div className="lg:col-span-3 lg:row-span-2 aspect-[4/3] lg:aspect-auto lg:min-h-[260px] relative rounded-md overflow-hidden border border-outline-variant bg-deep-navy group">
              <FadeImage
                src="/images/home_residential_rooftop_solar_864x1152_3x.webp"
                alt="Nhà ống đô thị 3 tầng lắp điện mặt trời"
                fill
                sizes="(min-width: 1024px) 25vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-deep-navy via-deep-navy/80 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 lg:p-gutter-lg flex flex-col gap-1">
                <span className="font-label text-label-sm text-solar-yellow tabular-nums">
                  6 – 10 kWp
                </span>
                <h3 className="font-headline text-title-lg text-on-secondary">
                  Nhà ống đô thị
                </h3>
                <p className="hidden sm:block font-body text-body-sm text-on-surface-dark-muted">
                  Tận dụng sân thượng làm mái che chống nóng kết hợp phát điện.
                </p>
              </div>
            </div>

            {/* Bento 4 */}
            <div className="lg:col-span-4 lg:row-span-1 aspect-[16/10] lg:aspect-auto lg:min-h-[210px] relative rounded-md overflow-hidden border border-outline-variant bg-deep-navy group">
              <FadeImage
                src="/images/home_project_da_nang_interior_office_1479x1566_3x.webp"
                alt="Tòa nhà văn phòng công ty tại Việt Nam"
                fill
                sizes="(min-width: 1024px) 34vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-deep-navy via-deep-navy/75 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 lg:p-gutter-md flex flex-col gap-0.5">
                <span className="font-label text-label-sm text-solar-yellow tabular-nums">
                  25 – 50 kWp
                </span>
                <h3 className="font-headline text-title-lg text-on-secondary">
                  Văn phòng công ty
                </h3>
              </div>
            </div>

            {/* Bento 5 */}
            <div className="lg:col-span-7 lg:row-span-1 aspect-[16/10] lg:aspect-auto lg:min-h-[210px] relative rounded-md overflow-hidden border border-outline-variant bg-deep-navy group">
              <FadeImage
                src="/images/home_project_tan_binh_garment_factory_2097x1170_3x.webp"
                alt="Xí nghiệp sản xuất quy mô vừa"
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-deep-navy via-deep-navy/75 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 lg:p-gutter-lg flex flex-col gap-0.5">
                <span className="font-label text-label-sm text-solar-yellow tabular-nums">
                  80 – 150 kWp · Doanh nghiệp vừa
                </span>
                <h3 className="font-headline text-title-lg lg:text-headline-sm text-on-secondary">
                  Xí nghiệp &amp; xưởng sản xuất
                </h3>
              </div>
            </div>

            {/* Bento 6 */}
            <div className="lg:col-span-5 lg:row-span-1 aspect-[16/10] lg:aspect-auto lg:min-h-[210px] relative rounded-md overflow-hidden border border-outline-variant bg-deep-navy group">
              <FadeImage
                src="/images/home_project_binh_duong_workshop_bess_2097x1566_3x.webp"
                alt="Kho xưởng kết hợp lưu trữ điện năng"
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-deep-navy via-deep-navy/75 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 lg:p-gutter-lg flex flex-col gap-0.5">
                <span className="font-label text-label-sm text-solar-yellow tabular-nums">
                  50 – 200 kWp · Lưu trữ BESS
                </span>
                <h3 className="font-headline text-title-lg text-on-secondary">
                  Kho hàng &amp; Lưu trữ
                </h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04 — 4-STEP TECHNICAL PROCESS */}
      <section
        id="quy-trinh"
        className="relative bg-deep-navy text-on-secondary py-section-sm lg:py-section-lg overflow-hidden"
      >
        <div className="relative z-10 max-w-7xl mx-auto px-page-margin lg:px-gutter-xl">
          <div className="w-full flex flex-col gap-gutter-xs lg:gap-gutter-sm mb-gutter-lg lg:mb-gutter-xl">
            <h2 className="font-display text-display-md-mobile lg:text-display-md text-on-secondary">
              Làm đúng kỹ thuật ngay từ bản vẽ đầu tiên.
            </h2>
            <p className="font-body text-body-sm lg:text-body-md text-on-surface-dark-muted">
              Quy trình 4 bước chuẩn mực từ khảo sát thực địa đến vận hành dài hạn, minh bạch ở từng hạng mục.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg lg:gap-gutter-xl">
            {PROCESS_STEPS.map((item) => (
              <article key={item.step} className="flex flex-col gap-gutter-md group">
                <div className="relative aspect-[16/10] rounded-md overflow-hidden bg-surface-dark-elevated">
                  <FadeImage
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 768px) 48vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/55 via-transparent to-transparent" />
                </div>
                <div className="flex flex-col gap-gutter-xs pt-gutter-xs border-t border-outline-dark">
                  <span className="font-label text-label-md text-solar-yellow tabular-nums">
                    {item.step}
                  </span>
                  <h3 className="font-headline text-title-lg lg:text-headline-sm text-on-secondary">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-dark-muted">
                    {item.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05 — CTA BANNER */}
      <CtaBanner
        heading="Trao đổi cùng kỹ sư của chúng tôi."
        description="Bạn có thể tự ước tính nhanh công suất phù hợp hoặc đặt lịch khảo sát mái miễn phí cùng đội ngũ Nhật Quang."
        primaryLabel="Ước tính năng lượng"
        primaryHref="/giai-phap#cong-cu-uoc-tinh"
        secondaryLabel="Đặt lịch khảo sát"
        secondaryHref="/lien-he"
        borderTop
      />
    </main>
  );
}
