import Link from 'next/link';
import {
  Activity,
  ArrowRight,
  BadgeCheck,
  BatteryCharging,
  Building2,
  Check,
  Compass,
  HardHat,
  Headphones,
  Sun,
  Zap,
} from 'lucide-react';
import { NEWS_POSTS } from '@/data/posts';
import { FadeImage } from '@/components/FadeImage';
import { EnergyButton } from '@/components/EnergyButton';
import { HomeProjectsSection } from '@/components/HomeProjectsSection';
import { CtaBanner } from '@/components/CtaBanner';

const STEPS = [
  {
    num: '01',
    title: 'Tư vấn & khảo sát',
    desc: 'Đánh giá hiện trạng mái, nhu cầu sử dụng điện và hướng nắng thực tế.',
  },
  {
    num: '02',
    title: 'Thiết kế giải pháp',
    desc: 'Lên phương án bố trí tấm pin, kết cấu và cấu hình thiết bị phù hợp.',
  },
  {
    num: '03',
    title: 'Thi công & lắp đặt',
    desc: 'Lắp đặt gọn gàng, tuân thủ an toàn điện và đúng tiến độ cam kết.',
  },
  {
    num: '04',
    title: 'Kiểm tra & bàn giao',
    desc: 'Nghiệm thu thông số vận hành và hướng dẫn sử dụng chi tiết.',
  },
  {
    num: '05',
    title: 'Giám sát & bảo trì',
    desc: 'Đồng hành theo dõi hiệu suất và bảo dưỡng định kỳ dài hạn.',
  },
];

export default function HomePage() {
  const latestPosts = NEWS_POSTS.slice(0, 3);

  return (
    <main>
      {/* SECTION 01 — HERO (Responsive Mobile Stack + Desktop Full-Bleed) */}
      <section
        id="trang-chu"
        className="relative bg-deep-navy text-on-secondary lg:min-h-[780px] xl:min-h-[860px] lg:flex lg:items-center overflow-hidden"
      >
        <div className="relative aspect-[4/3] lg:aspect-auto lg:absolute lg:inset-0 w-full">
          <FadeImage
            src="/images/home_hero_solar_architecture_3840x2400_3x.webp"
            alt="Hệ thống điện mặt trời áp mái trên công trình kiến trúc hiện đại tại Việt Nam"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-deep-navy via-deep-navy/35 via-30% to-transparent lg:bg-gradient-to-r lg:from-deep-navy/90 lg:via-deep-navy/70 lg:to-deep-navy/25" />

          {/* Mobile subtle circuit overlay on Hero image */}
          <svg
            className="lg:hidden pointer-events-none absolute inset-0 w-full h-full opacity-75"
            viewBox="0 0 390 292"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M24 24 H132 L156 48 H260"
              stroke="#2878A5"
              strokeWidth="1"
              className="energy-line"
            />
            <path
              d="M366 90 H290 L264 116 H180"
              stroke="#E9B84D"
              strokeWidth="1"
              className="energy-line"
            />
            <circle cx="260" cy="48" r="3" fill="#2878A5" className="pulse-node" />
            <circle cx="180" cy="116" r="3" fill="#E9B84D" className="pulse-node" />
          </svg>
        </div>

        {/* Desktop Animated Circuit-Board Energy Traces */}
        <svg
          className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none opacity-65"
          viewBox="0 0 1440 820"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 640 H460 L540 560 H920 L980 500 H1440"
            stroke="#2878A5"
            strokeWidth="1.5"
            className="energy-line"
          />
          <path
            d="M880 0 V210 L960 290 H1220 L1290 360 H1440"
            stroke="#E9B84D"
            strokeWidth="1.2"
            className="energy-line"
          />
          <path
            d="M680 820 V680 L760 600 H1120 L1180 540 V420"
            stroke="#8BAF69"
            strokeWidth="1.2"
            className="energy-line"
          />
          <circle cx="540" cy="560" r="4" fill="#E9B84D" className="pulse-node" />
          <circle cx="960" cy="290" r="4" fill="#2878A5" className="pulse-node" />
          <circle cx="1120" cy="600" r="3.5" fill="#8BAF69" className="pulse-node" />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-page-margin lg:px-gutter-xl pb-section-sm pt-2 -mt-6 lg:mt-0 lg:py-section-lg w-full">
          <div className="max-w-3xl flex flex-col gap-gutter-md lg:gap-gutter-lg">
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-secondary text-balance">
              Năng lượng sạch. Kiến tạo tương lai bền vững.
            </h1>

            <p className="font-body text-body-md lg:text-body-lg text-on-surface-dark-muted max-w-xl text-pretty">
              Giải pháp điện mặt trời thông minh cho ngôi nhà hiện đại và doanh nghiệp Việt Nam.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-gutter-sm lg:gap-gutter-md pt-gutter-xs lg:pt-gutter-sm">
              <EnergyButton href="/giai-phap" variant="primary">
                <span>Khám phá giải pháp</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </EnergyButton>

              <EnergyButton href="/lien-he" variant="secondary">
                <span>Nhận tư vấn miễn phí</span>
              </EnergyButton>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02 — TRUST & COMPANY CAPABILITIES */}
      <section className="relative bg-surface border-b border-outline-variant overflow-hidden">
        <svg
          className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 1440 360"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 90 H320 L380 150 H960 L1020 90 H1440"
            stroke="#94A3B8"
            strokeOpacity="0.25"
            strokeWidth="1.2"
          />
          <path
            d="M180 360 V260 L240 200 H640 L700 260 H1440"
            stroke="#94A3B8"
            strokeOpacity="0.2"
            strokeWidth="1"
          />
          <circle cx="380" cy="150" r="3" fill="#94A3B8" fillOpacity="0.35" />
          <circle cx="1020" cy="90" r="3" fill="#94A3B8" fillOpacity="0.35" />
          <circle cx="640" cy="200" r="2.5" fill="#94A3B8" fillOpacity="0.3" />
        </svg>
        <div className="relative z-10 max-w-7xl mx-auto px-page-margin lg:px-gutter-xl py-section-sm lg:py-section-md">
          <div className="flex flex-col gap-gutter-xs lg:gap-gutter-sm mb-gutter-md lg:mb-gutter-xl w-full">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy">
              Năng lực tạo nên niềm tin.
            </h2>
            <p className="font-body text-body-sm lg:text-body-md text-on-surface-variant">
              Đồng hành cùng các hộ gia đình, cửa hàng và xí nghiệp vừa và nhỏ tại Việt Nam với số liệu minh họa mẫu.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md lg:gap-gutter-xl pt-gutter-md lg:pt-gutter-lg border-t border-outline-variant">
            <div className="flex flex-col gap-gutter-xs">
              <p className="font-display text-display-md-mobile lg:text-display-md text-deep-navy tabular-nums">
                85<span className="text-energy-blue">+</span>
              </p>
              <p className="font-title text-body-sm lg:text-title-md text-on-surface-variant">
                Công trình đã triển khai
              </p>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <p className="font-display text-display-md-mobile lg:text-display-md text-deep-navy tabular-nums">
                4,2<span className="text-energy-blue"> MWp</span>
              </p>
              <p className="font-title text-body-sm lg:text-title-md text-on-surface-variant">
                Tổng công suất lắp đặt
              </p>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <p className="font-display text-display-md-mobile lg:text-display-md text-deep-navy tabular-nums">
                6<span className="text-energy-blue">+</span>
              </p>
              <p className="font-title text-body-sm lg:text-title-md text-on-surface-variant">
                Năm kinh nghiệm
              </p>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <p className="font-display text-display-md-mobile lg:text-display-md text-deep-navy tabular-nums">
                70<span className="text-energy-blue">+</span>
              </p>
              <p className="font-title text-body-sm lg:text-title-md text-on-surface-variant">
                Khách hàng đồng hành
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 — OUR SOLUTIONS */}
      <section
        id="giai-phap"
        className="relative bg-surface py-section-sm lg:py-section-lg overflow-hidden"
      >
        <svg
          className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 1440 860"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 160 H420 L500 240 H1080 L1140 180 H1440"
            stroke="#94A3B8"
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />
          <path
            d="M120 860 V680 L200 600 H780 L860 680 H1440"
            stroke="#94A3B8"
            strokeOpacity="0.18"
            strokeWidth="1"
          />
          <path
            d="M1260 0 V120 L1180 200 V460"
            stroke="#94A3B8"
            strokeOpacity="0.18"
            strokeWidth="1"
          />
          <circle cx="500" cy="240" r="3.5" fill="#94A3B8" fillOpacity="0.32" />
          <circle cx="1180" cy="200" r="3" fill="#94A3B8" fillOpacity="0.28" />
          <circle cx="780" cy="600" r="3" fill="#94A3B8" fillOpacity="0.28" />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-page-margin lg:px-gutter-xl">
          <div className="flex flex-col gap-gutter-xs lg:gap-gutter-sm mb-gutter-lg lg:mb-gutter-xl w-full">
            <h2 className="font-display text-display-md-mobile lg:text-display-md text-deep-navy">
              Giải pháp năng lượng cho mọi quy mô.
            </h2>
            <p className="font-body text-body-sm lg:text-body-md text-on-surface-variant">
              Thiết kế tối ưu riêng cho nhu cầu sinh hoạt gia đình và sản xuất công nghiệp.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-stretch">
            {/* Residential */}
            <article className="flex flex-col gap-gutter-md group">
              <div className="relative aspect-[4/3] lg:aspect-[16/10] rounded-md overflow-hidden bg-surface-container">
                <FadeImage
                  src="/images/home_residential_solar_solution_1776x1110_3x.webp"
                  alt="Nhà cấp 4 hiện đại tại Việt Nam lắp đặt điện mặt trời áp mái"
                  fill
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex-1 flex flex-col gap-gutter-sm pt-gutter-xs">
                <h3 className="font-headline text-title-lg lg:text-headline-md text-deep-navy">
                  Điện mặt trời hộ gia đình
                </h3>
                <p className="font-body text-body-sm lg:text-body-md text-on-surface-variant">
                  Chủ động nguồn điện sạch, giảm chi phí sinh hoạt cho nhà ở hiện đại.
                </p>
                <ul className="grid grid-cols-2 gap-gutter-xs pt-gutter-xs text-deep-navy">
                  {[
                    'Hệ thống áp mái',
                    'Pin lưu trữ điện',
                    'Giám sát thông minh',
                    'Lắp đặt trọn gói',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-gutter-sm">
                      <Check className="w-4 h-4 text-energy-blue shrink-0" aria-hidden="true" />
                      <span className="font-body text-body-sm lg:text-body-md">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-gutter-sm mt-auto">
                  <Link
                    href="/giai-phap#goi-giai-phap"
                    className="inline-flex items-center gap-gutter-sm text-energy-blue font-label text-label-lg hover:text-deep-navy transition-colors duration-150"
                  >
                    <span>Khám phá giải pháp</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </article>

            {/* Industrial */}
            <article className="flex flex-col gap-gutter-md pt-gutter-md lg:pt-0 border-t lg:border-t-0 border-outline-variant group">
              <div className="relative aspect-[4/3] lg:aspect-[16/10] rounded-md overflow-hidden bg-surface-container">
                <FadeImage
                  src="/images/home_industrial_solar_solution_1776x1110_3x.webp"
                  alt="Hệ thống điện mặt trời áp mái nhà xưởng quy mô vừa tại Việt Nam"
                  fill
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex-1 flex flex-col gap-gutter-sm pt-gutter-xs">
                <h3 className="font-headline text-title-lg lg:text-headline-md text-deep-navy">
                  Điện mặt trời doanh nghiệp
                </h3>
                <p className="font-body text-body-sm lg:text-body-md text-on-surface-variant">
                  Giải pháp tối ưu chi phí điện cho văn phòng, nhà xưởng và xí nghiệp.
                </p>
                <ul className="grid grid-cols-2 gap-gutter-xs pt-gutter-xs text-deep-navy">
                  {[
                    'Áp mái nhà xưởng',
                    'Hệ thống lưu trữ BESS',
                    'Quản lý năng lượng',
                    'Thiết kế & thi công',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-gutter-sm">
                      <Check className="w-4 h-4 text-energy-blue shrink-0" aria-hidden="true" />
                      <span className="font-body text-body-sm lg:text-body-md">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-gutter-sm mt-auto">
                  <Link
                    href="/giai-phap#goi-giai-phap"
                    className="inline-flex items-center gap-gutter-sm text-energy-blue font-label text-label-lg hover:text-deep-navy transition-colors duration-150"
                  >
                    <span>Khám phá giải pháp</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 04 — TECHNOLOGY & ENGINEERING */}
      <section
        id="cong-nghe"
        className="relative bg-deep-navy text-on-secondary py-section-sm lg:py-section-lg overflow-hidden"
      >
        <svg
          className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 1440 960"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 140 H360 L440 220 H1020 L1100 140 H1440"
            stroke="#CBD5E1"
            strokeOpacity="0.14"
            strokeWidth="1.2"
          />
          <path
            d="M980 0 V180 L900 260 H540"
            stroke="#CBD5E1"
            strokeOpacity="0.12"
            strokeWidth="1"
          />
          <path
            d="M0 840 H520 L600 760 H1160 L1240 840 H1440"
            stroke="#CBD5E1"
            strokeOpacity="0.14"
            strokeWidth="1.2"
          />
          <circle cx="440" cy="220" r="3.5" fill="#CBD5E1" fillOpacity="0.22" />
          <circle cx="1100" cy="140" r="3" fill="#CBD5E1" fillOpacity="0.2" />
          <circle cx="600" cy="760" r="3.5" fill="#CBD5E1" fillOpacity="0.22" />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-page-margin lg:px-gutter-xl">
          <div className="flex flex-col gap-gutter-xs lg:gap-gutter-sm mb-gutter-md lg:mb-gutter-xl w-full">
            <h2 className="font-display text-display-md-mobile lg:text-display-md text-on-secondary">
              Công nghệ tiên tiến. Hiệu suất vượt trội.
            </h2>
            <p className="font-body text-body-sm lg:text-body-md text-on-surface-dark-muted">
              Kết hợp phần cứng đồng bộ và hệ thống giám sát thông minh để tối ưu từng kWh điện tạo ra.
            </p>
          </div>

          <div className="relative aspect-[16/9] lg:aspect-[21/9] rounded-md overflow-hidden mb-gutter-lg lg:mb-gutter-xl">
            <FadeImage
              src="/images/home_high_efficiency_solar_array_3648x1563_3x.webp"
              alt="Hệ thống tấm pin quang điện hiệu suất cao"
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/70 via-transparent to-transparent" />
          </div>

          {/* Animated Flow Diagram */}
          <div className="hidden md:grid md:grid-cols-7 items-center gap-gutter-md py-gutter-lg border-y border-outline-dark mb-gutter-xl">
            <div className="md:col-span-1 flex flex-col items-center text-center gap-gutter-xs">
              <Sun className="w-10 h-10 text-solar-yellow" aria-hidden="true" />
              <span className="font-label text-label-md text-on-secondary">
                Tấm pin quang điện
              </span>
            </div>

            <div className="flex items-center justify-center">
              <svg width="100%" height="24" viewBox="0 0 80 24" fill="none" aria-hidden="true">
                <line x1="0" y1="12" x2="80" y2="12" stroke="#2878A5" strokeWidth="2" className="energy-line" />
                <circle cx="40" cy="12" r="4" fill="#E9B84D" className="pulse-node" />
              </svg>
            </div>

            <div className="md:col-span-1 flex flex-col items-center text-center gap-gutter-xs">
              <Zap className="w-10 h-10 text-energy-blue" aria-hidden="true" />
              <span className="font-label text-label-md text-on-secondary">
                Biến tần thông minh
              </span>
            </div>

            <div className="flex items-center justify-center">
              <svg width="100%" height="24" viewBox="0 0 80 24" fill="none" aria-hidden="true">
                <line x1="0" y1="12" x2="80" y2="12" stroke="#8BAF69" strokeWidth="2" className="energy-line" />
                <circle cx="40" cy="12" r="4" fill="#8BAF69" className="pulse-node" />
              </svg>
            </div>

            <div className="md:col-span-1 flex flex-col items-center text-center gap-gutter-xs">
              <BatteryCharging className="w-10 h-10 text-solar-green" aria-hidden="true" />
              <span className="font-label text-label-md text-on-secondary">Lưu trữ BESS</span>
            </div>

            <div className="flex items-center justify-center">
              <svg width="100%" height="24" viewBox="0 0 80 24" fill="none" aria-hidden="true">
                <line x1="0" y1="12" x2="80" y2="12" stroke="#2878A5" strokeWidth="2" className="energy-line" />
                <circle cx="40" cy="12" r="4" fill="#E9B84D" className="pulse-node" />
              </svg>
            </div>

            <div className="md:col-span-1 flex flex-col items-center text-center gap-gutter-xs">
              <Building2 className="w-10 h-10 text-on-secondary" aria-hidden="true" />
              <span className="font-label text-label-md text-on-secondary">Công trình</span>
            </div>
          </div>

          {/* 4 Core Technology Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg lg:gap-gutter-xl divide-y divide-outline-dark md:divide-y-0">
            <div className="pt-4 first:pt-0 md:pt-0 flex flex-col gap-gutter-sm">
              <Sun className="w-7 h-7 text-solar-yellow" aria-hidden="true" />
              <h3 className="font-headline text-title-lg text-on-secondary">
                Tấm pin hiệu suất cao
              </h3>
              <p className="font-body text-body-sm lg:text-body-md text-on-surface-dark-muted">
                Hấp thụ bức xạ mặt trời tối đa và duy trì sản lượng ổn định trong nhiều năm vận hành.
              </p>
            </div>
            <div className="pt-4 md:pt-0 flex flex-col gap-gutter-sm">
              <Zap className="w-7 h-7 text-energy-blue" aria-hidden="true" />
              <h3 className="font-headline text-title-lg text-on-secondary">
                Biến tần thông minh
              </h3>
              <p className="font-body text-body-sm lg:text-body-md text-on-surface-dark-muted">
                Chuyển đổi điện năng chính xác, an toàn và tự động điều phối phụ tải cho công trình.
              </p>
            </div>
            <div className="pt-4 md:pt-0 flex flex-col gap-gutter-sm">
              <BatteryCharging className="w-7 h-7 text-solar-green" aria-hidden="true" />
              <h3 className="font-headline text-title-lg text-on-secondary">
                Lưu trữ năng lượng
              </h3>
              <p className="font-body text-body-sm lg:text-body-md text-on-surface-dark-muted">
                Tích trữ nguồn điện dư vào ban ngày để chủ động sử dụng vào buổi tối hoặc giờ cao điểm.
              </p>
            </div>
            <div className="pt-4 md:pt-0 flex flex-col gap-gutter-sm">
              <Activity className="w-7 h-7 text-solar-yellow" aria-hidden="true" />
              <h3 className="font-headline text-title-lg text-on-secondary">
                Giám sát thông minh
              </h3>
              <p className="font-body text-body-sm lg:text-body-md text-on-surface-dark-muted">
                Theo dõi sản lượng điện mặt trời theo thời gian thực ngay trên điện thoại và máy tính.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05 — HOW IT WORKS */}
      <section className="relative bg-surface py-section-sm lg:py-section-lg border-b border-outline-variant overflow-hidden">
        <svg
          className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 1440 720"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 120 H540 L620 200 H1140 L1220 120 H1440"
            stroke="#94A3B8"
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />
          <path
            d="M840 720 V560 L920 480 H1440"
            stroke="#94A3B8"
            strokeOpacity="0.18"
            strokeWidth="1"
          />
          <circle cx="620" cy="200" r="3" fill="#94A3B8" fillOpacity="0.3" />
          <circle cx="920" cy="480" r="3" fill="#94A3B8" fillOpacity="0.28" />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-page-margin lg:px-gutter-xl">
          <div className="flex flex-col gap-gutter-xs lg:gap-gutter-sm mb-gutter-lg lg:mb-gutter-xl w-full">
            <h2 className="font-display text-display-md-mobile lg:text-display-md text-deep-navy">
              Từ ý tưởng đến nguồn năng lượng của bạn.
            </h2>
            <p className="font-body text-body-sm lg:text-body-md text-on-surface-variant">
              Quy trình 5 bước minh bạch giúp bạn dễ dàng theo dõi từ khâu khảo sát đến lúc vận hành.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
            <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col divide-y divide-outline-variant border-y border-outline-variant">
              {STEPS.map((step) => (
                <div
                  key={step.num}
                  className="py-3.5 lg:py-gutter-md flex items-start gap-gutter-md lg:gap-gutter-lg"
                >
                  <span className="font-headline text-title-md lg:text-title-lg text-energy-blue tabular-nums shrink-0">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="font-title text-title-md text-deep-navy">{step.title}</h3>
                    <p className="font-body text-body-sm text-on-surface-variant">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="order-1 lg:order-2 lg:col-span-5">
              <div className="relative aspect-[4/3] rounded-md overflow-hidden bg-surface-container">
                <FadeImage
                  src="/images/home_solar_installation_process_1464x1098_3x.webp"
                  alt="Đội ngũ kỹ sư lắp đặt tấm pin mặt trời trên mái"
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06 — FEATURED PROJECTS */}
      <HomeProjectsSection />

      {/* SECTION 07 — ENERGY CALCULATOR BANNER */}
      <section
        id="uoc-tinh"
        className="relative py-section-sm lg:py-section-lg bg-deep-navy text-on-secondary overflow-hidden"
      >
        <div className="absolute inset-0">
          <FadeImage
            src="/images/home_energy_calculator_banner_3840x1308_3x.webp"
            alt="Hệ thống điện mặt trời dưới ánh nắng mai"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-deep-navy/75" />
        </div>

        <svg
          className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 1440 420"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M680 0 V110 L760 190 H1180 L1260 110 H1440"
            stroke="#CBD5E1"
            strokeOpacity="0.16"
            strokeWidth="1.2"
          />
          <path
            d="M880 420 V310 L960 230 H1440"
            stroke="#CBD5E1"
            strokeOpacity="0.14"
            strokeWidth="1"
          />
          <circle cx="760" cy="190" r="3.5" fill="#CBD5E1" fillOpacity="0.25" />
          <circle cx="960" cy="230" r="3" fill="#CBD5E1" fillOpacity="0.22" />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-page-margin lg:px-gutter-xl">
          <div className="max-w-2xl flex flex-col gap-gutter-md">
            <h2 className="font-display text-display-md-mobile lg:text-display-md text-on-secondary text-balance">
              Tính toán tiềm năng tiết kiệm năng lượng.
            </h2>
            <p className="font-body text-body-md lg:text-body-lg text-on-surface-dark-muted text-pretty">
              Mỗi công trình có nhu cầu sử dụng điện khác nhau. Hãy ước tính công suất và chi phí đầu tư dự kiến chỉ trong vài bước.
            </p>
            <div className="pt-gutter-xs lg:pt-gutter-sm">
              <EnergyButton href="/giai-phap#cong-cu-uoc-tinh" variant="primary">
                <span>Mở công cụ ước tính</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </EnergyButton>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 08 — WHY CHOOSE US */}
      <section
        id="ve-chung-toi"
        className="relative bg-surface py-section-sm lg:py-section-lg border-b border-outline-variant overflow-hidden"
      >
        <svg
          className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 1440 680"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 130 H280 L360 210 H680"
            stroke="#94A3B8"
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />
          <path
            d="M120 680 V540 L200 460 H740 L820 540 H1440"
            stroke="#94A3B8"
            strokeOpacity="0.18"
            strokeWidth="1"
          />
          <circle cx="360" cy="210" r="3" fill="#94A3B8" fillOpacity="0.3" />
          <circle cx="820" cy="540" r="3" fill="#94A3B8" fillOpacity="0.28" />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-page-margin lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <h2 className="font-display text-display-md-mobile lg:text-display-md text-deep-navy text-balance">
                Đồng hành cùng bạn trên hành trình năng lượng sạch.
              </h2>
              <p className="font-body text-body-sm lg:text-body-md text-on-surface-variant">
                Sự tận tâm trong từng bản vẽ kỹ thuật và trách nhiệm bảo trì lâu dài sau khi bàn giao.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg pt-gutter-md border-t border-outline-variant">
              <div className="flex flex-col gap-gutter-xs">
                <Compass className="w-6 h-6 text-energy-blue" aria-hidden="true" />
                <h3 className="font-title text-title-md text-deep-navy">
                  Thiết kế phù hợp từng công trình
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Tối ưu theo kết cấu mái, hướng nắng và thói quen tiêu thụ điện.
                </p>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <BadgeCheck className="w-6 h-6 text-energy-blue" aria-hidden="true" />
                <h3 className="font-title text-title-md text-deep-navy">Thiết bị chính hãng</h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Nguồn gốc rõ ràng, đầy đủ chứng từ từ các nhà sản xuất uy tín.
                </p>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <HardHat className="w-6 h-6 text-energy-blue" aria-hidden="true" />
                <h3 className="font-title text-title-md text-deep-navy">
                  Đội ngũ kỹ thuật chuyên môn
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Kỹ sư giàu kinh nghiệm trực tiếp thiết kế và giám sát thi công.
                </p>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <Headphones className="w-6 h-6 text-solar-green" aria-hidden="true" />
                <h3 className="font-title text-title-md text-deep-navy">
                  Hỗ trợ và bảo trì lâu dài
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Đồng hành bảo hành, vệ sinh tấm pin và tối ưu vận hành định kỳ.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-gutter-md">
            <div className="relative rounded-md overflow-hidden aspect-[3/4] bg-surface-container">
              <FadeImage
                src="/images/home_engineering_team_864x1152_3x.webp"
                alt="Đội ngũ kỹ sư điện mặt trời Nhật Quang"
                fill
                sizes="(min-width: 1024px) 24vw, 46vw"
                className="object-cover"
              />
            </div>
            <div className="relative rounded-md overflow-hidden aspect-[3/4] mt-gutter-lg lg:mt-gutter-xl bg-surface-container">
              <FadeImage
                src="/images/home_residential_rooftop_solar_864x1152_3x.webp"
                alt="Công trình nhà phố lắp đặt điện mặt trời"
                fill
                sizes="(min-width: 1024px) 24vw, 46vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 09 — INSIGHTS & NEWS */}
      <section
        id="tin-tuc"
        className="relative bg-surface py-section-sm lg:py-section-lg overflow-hidden"
      >
        <svg
          className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 1440 640"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 100 H460 L540 180 H1120 L1200 100 H1440"
            stroke="#94A3B8"
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />
          <path
            d="M220 640 V520 L300 440 H960 L1040 520 H1440"
            stroke="#94A3B8"
            strokeOpacity="0.18"
            strokeWidth="1"
          />
          <circle cx="540" cy="180" r="3" fill="#94A3B8" fillOpacity="0.3" />
          <circle cx="1200" cy="100" r="3" fill="#94A3B8" fillOpacity="0.28" />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-page-margin lg:px-gutter-xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md mb-gutter-lg lg:mb-gutter-xl w-full">
            <div className="flex flex-col gap-gutter-xs lg:gap-gutter-sm">
              <h2 className="font-display text-display-md-mobile lg:text-display-md text-deep-navy">
                Góc nhìn về năng lượng tương lai.
              </h2>
              <p className="font-body text-body-sm lg:text-body-md text-on-surface-variant">
                Kiến thức thực tế giúp bạn hiểu rõ hơn về điện mặt trời và lưu trữ năng lượng.
              </p>
            </div>
            <Link
              href="/tin-tuc"
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-energy-blue hover:text-deep-navy transition-colors shrink-0"
            >
              <span>Xem tất cả bài viết</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg lg:gap-gutter-xl">
            {latestPosts.map((post) => (
              <article key={post.id} className="flex flex-col gap-gutter-md group">
                <Link
                  href={`/tin-tuc/${post.slug}`}
                  className="relative aspect-[4/3] rounded-md overflow-hidden bg-surface-container block"
                >
                  <FadeImage
                    src={post.coverImage}
                    alt={post.coverAlt}
                    fill
                    sizes="(min-width: 768px) 32vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
                <div className="flex flex-col gap-gutter-xs">
                  <time
                    dateTime={post.publishedAt}
                    className="font-label text-label-sm text-outline"
                  >
                    {post.displayDate}
                  </time>
                  <h3 className="font-title text-title-lg text-deep-navy group-hover:text-energy-blue transition-colors duration-150">
                    <Link href={`/tin-tuc/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10 — FINAL CTA */}
      <CtaBanner
        id="tu-van"
        heading="Cùng kiến tạo tương lai năng lượng bền vững."
        description="Chia sẻ nhu cầu của bạn. Chúng tôi sẽ giúp bạn tìm ra giải pháp năng lượng phù hợp."
        primaryLabel="Đăng ký tư vấn"
        primaryHref="/lien-he"
        secondaryLabel="Ước tính năng lượng"
        secondaryHref="/giai-phap#cong-cu-uoc-tinh"
      />
    </main>
  );
}
