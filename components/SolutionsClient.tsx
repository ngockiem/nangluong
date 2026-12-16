'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { FadeImage } from './FadeImage';
import { EnergyButton } from './EnergyButton';
import { CustomSelect } from './CustomSelect';

type BuildingType = 'residential' | 'factory' | 'commercial';
type RegionType = 'south' | 'central' | 'north';

const REGION_OPTIONS = [
  { value: 'south', label: 'Miền Nam (TP.HCM, Bình Dương, Long An...)' },
  { value: 'central', label: 'Miền Trung (Đà Nẵng, Nha Trang...)' },
  { value: 'north', label: 'Miền Bắc (Hà Nội, Hải Phòng, Bắc Ninh...)' },
];

const PACKAGES = [
  {
    id: 'residential' as BuildingType,
    presetBill: 5000000,
    tag: '5 – 12 kWp · Nhà cấp 4 & Nhà phố',
    title: 'Gói Hộ gia đình',
    desc: 'Giảm 60% – 85% tiền điện sinh hoạt bậc cao mỗi tháng, tùy chọn thêm pin lưu trữ 5 – 10 kWh cho ban đêm.',
    image: '/images/home_project_thu_duc_townhouse_1479x1170_3x.webp',
    alt: 'Hệ thống điện mặt trời hộ gia đình Việt Nam',
  },
  {
    id: 'commercial' as BuildingType,
    presetBill: 25000000,
    tag: '20 – 50 kWp · Văn phòng & Cửa hàng',
    title: 'Gói Văn phòng & Kinh doanh',
    desc: 'Cắt giảm trực tiếp biểu giá điện kinh doanh giờ cao điểm ban ngày cho tòa nhà văn phòng, showroom và quán lớn.',
    image: '/images/home_project_da_nang_interior_office_1479x1566_3x.webp',
    alt: 'Hệ thống điện mặt trời văn phòng công ty',
  },
  {
    id: 'factory' as BuildingType,
    presetBill: 80000000,
    tag: '60 – 200 kWp · Xí nghiệp & Kho xưởng',
    title: 'Gói Nhà xưởng & BESS',
    desc: 'Giảm nhiệt mái tôn từ 3 – 5°C, tối ưu chi phí vận hành dây chuyền sản xuất và đáp ứng tiêu chuẩn xanh xuất khẩu.',
    image: '/images/home_project_tan_binh_garment_factory_2097x1170_3x.webp',
    alt: 'Hệ thống điện mặt trời xí nghiệp sản xuất',
  },
];

const FAQ_ITEMS = [
  {
    q: 'Mái ngói hoặc mái tôn lắp điện mặt trời có bị khoan thủng hay dột nước không?',
    a: 'Không. Với mái ngói, Nhật Quang sử dụng hệ móc chữ Z inox 304 bắt trực tiếp vào xà gồ bên dưới viên ngói kết hợp gioăng EPDM mà không khoan cắt ngói. Với mái tôn seamlock hoặc cliplock, hệ kẹp chuyên dụng kẹp sát sóng tôn giúp chống thấm tuyệt đối.',
  },
  {
    q: 'Gia đình nên chọn hệ Hòa lưới Bám tải hay hệ Hybrid có pin lưu trữ?',
    a: 'Nếu gia đình có người ở nhà sử dụng điều hòa, thiết bị điện nhiều vào ban ngày (8h00 – 16h30), hệ Hòa lưới Bám tải giúp tối ưu chi phí đầu tư và hoàn vốn nhanh nhất. Nếu chủ yếu sinh hoạt buổi tối và cần dự phòng khi mất điện lưới, hệ Hybrid kết hợp pin Lithium LFP 5–10 kWh là lựa chọn phù hợp.',
  },
  {
    q: 'Thời gian thi công trọn gói một hệ thống mất bao lâu?',
    a: 'Hệ hộ gia đình (5 – 12 kWp) thường hoàn thiện lắp đặt và nghiệm thu trong 2 – 3 ngày làm việc. Hệ văn phòng và nhà xưởng SME (30 – 150 kWp) hoàn thiện trong 7 – 14 ngày mà không làm gián đoạn hoạt động sản xuất.',
  },
  {
    q: 'Chế độ bảo hành và theo dõi sản lượng sau khi bàn giao như thế nào?',
    a: 'Tấm pin quang điện được bảo hành hiệu suất đến 25 năm, biến tần bảo hành 5 – 10 năm theo chuẩn hãng. Khách hàng được cài đặt ứng dụng giám sát sản lượng 24/7 trên điện thoại và hưởng lịch kiểm tra, vệ sinh định kỳ từ đội ngũ kỹ sư Nhật Quang.',
  },
];

export function SolutionsClient() {
  const [bill, setBill] = useState<number>(5000000);
  const [buildingType, setBuildingType] = useState<BuildingType>('residential');
  const [region, setRegion] = useState<RegionType>('south');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const regionFactor = region === 'south' ? 1.0 : region === 'central' ? 0.96 : 0.85;
  const kwp = Math.max(3, Math.round(bill / 3100 / (135 * regionFactor)));
  const monthlyYield = Math.round(kwp * 135 * regionFactor);
  const unitCost =
    buildingType === 'factory' ? 11.5 : buildingType === 'commercial' ? 12.5 : 14.0;
  const minCost = Math.round(kwp * (unitCost - 1));
  const maxCost = Math.round(kwp * (unitCost + 1.5));
  const estSavings = ((monthlyYield * 2950) / 1000000).toFixed(1).replace('.', ',');

  const formatVnd = (n: number) => `${n.toLocaleString('vi-VN')} VND`;

  const applyPreset = (type: BuildingType, presetBill: number) => {
    setBuildingType(type);
    setBill(presetBill);
    const el = document.getElementById('cong-cu-uoc-tinh');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* SECTION 03 — PACKAGES BY SCALE */}
      <section
        id="goi-giai-phap"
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
            d="M0 110 H360 L440 190 H980 L1060 110 H1440"
            stroke="#94A3B8"
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />
          <path
            d="M160 680 V540 L240 460 H880 L960 540 H1440"
            stroke="#94A3B8"
            strokeOpacity="0.18"
            strokeWidth="1"
          />
          <circle cx="440" cy="190" r="3" fill="#94A3B8" fillOpacity="0.3" />
          <circle cx="960" cy="540" r="3" fill="#94A3B8" fillOpacity="0.28" />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-page-margin lg:px-gutter-xl">
          <div className="w-full flex flex-col gap-gutter-xs lg:gap-gutter-sm mb-gutter-lg lg:mb-gutter-xl">
            <h2 className="font-display text-display-md-mobile lg:text-display-md text-deep-navy">
              Giải pháp theo từng quy mô công trình.
            </h2>
            <p className="font-body text-body-sm lg:text-body-md text-on-surface-variant">
              Chọn nhóm công trình bên dưới để xem cấu hình tiêu chuẩn và tính nhanh chi phí đầu tư dự kiến.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg lg:gap-gutter-xl items-stretch">
            {PACKAGES.map((pkg) => (
              <article
                key={pkg.id}
                className="rounded-md border border-outline-variant bg-surface-container-lowest overflow-hidden flex flex-col group"
              >
                <div className="relative aspect-[16/10] bg-surface-container overflow-hidden">
                  <FadeImage
                    src={pkg.image}
                    alt={pkg.alt}
                    fill
                    sizes="(min-width: 1024px) 32vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-gutter-lg flex-1 flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-sm text-energy-blue tabular-nums">
                    {pkg.tag}
                  </span>
                  <h3 className="font-headline text-title-lg lg:text-headline-sm text-deep-navy">
                    {pkg.title}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant">{pkg.desc}</p>
                  <div className="pt-gutter-sm mt-auto">
                    <button
                      type="button"
                      onClick={() => applyPreset(pkg.id, pkg.presetBill)}
                      className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-energy-blue hover:text-deep-navy transition-colors cursor-pointer"
                    >
                      <span>Ước tính gói này</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 04 — INTEGRATED SOLAR CALCULATOR */}
      <section
        id="cong-cu-uoc-tinh"
        className="relative bg-surface-container-low py-section-sm lg:py-section-lg border-b border-outline-variant overflow-hidden"
      >
        <svg
          className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 1440 620"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 130 H340 L420 210 H1020 L1100 130 H1440"
            stroke="#94A3B8"
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />
          <path
            d="M220 620 V500 L300 420 H940 L1020 500 H1440"
            stroke="#94A3B8"
            strokeOpacity="0.18"
            strokeWidth="1"
          />
          <circle cx="420" cy="210" r="3" fill="#94A3B8" fillOpacity="0.3" />
          <circle cx="1020" cy="500" r="3" fill="#94A3B8" fillOpacity="0.28" />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-page-margin lg:px-gutter-xl">
          <div className="w-full flex flex-col gap-gutter-xs lg:gap-gutter-sm mb-gutter-lg lg:mb-gutter-xl">
            <h2 className="font-display text-display-md-mobile lg:text-display-md text-deep-navy">
              Công cụ ước tính công suất &amp; chi phí.
            </h2>
            <p className="font-body text-body-sm lg:text-body-md text-on-surface-variant">
              Điều chỉnh mức tiền điện hằng tháng, loại công trình và khu vực để xem công suất và chi phí đầu tư tham khảo.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
            {/* Left Inputs */}
            <div className="lg:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <label
                    htmlFor="bill-range"
                    className="font-label text-label-md text-deep-navy"
                  >
                    Tiền điện trung bình / tháng
                  </label>
                  <span className="font-headline text-title-md text-energy-blue tabular-nums shrink-0">
                    {formatVnd(bill)}
                  </span>
                </div>
                <input
                  id="bill-range"
                  type="range"
                  min={2000000}
                  max={150000000}
                  step={1000000}
                  value={bill}
                  onChange={(e) => setBill(Number(e.target.value))}
                  className="w-full accent-energy-blue cursor-pointer"
                />
                <div className="flex justify-between font-label text-label-sm text-outline tabular-nums">
                  <span>2 triệu VND</span>
                  <span>150 triệu VND</span>
                </div>
              </div>

              <div className="flex flex-col gap-gutter-sm pt-gutter-md border-t border-outline-variant">
                <span className="font-label text-label-md text-deep-navy">Loại công trình</span>
                <div
                  className="grid grid-cols-3 gap-gutter-sm"
                  role="group"
                  aria-label="Loại công trình"
                >
                  {[
                    { id: 'residential' as BuildingType, label: 'Nhà ở' },
                    { id: 'factory' as BuildingType, label: 'Nhà xưởng' },
                    { id: 'commercial' as BuildingType, label: 'Thương mại' },
                  ].map((item) => {
                    const active = buildingType === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setBuildingType(item.id)}
                        className={`px-2 sm:px-3 py-2.5 rounded border font-label text-label-md transition-colors duration-150 cursor-pointer ${
                          active
                            ? 'border-energy-blue bg-primary text-on-primary'
                            : 'border-outline-variant bg-surface-container-lowest text-deep-navy hover:border-energy-blue'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-gutter-md border-t border-outline-variant">
                <CustomSelect
                  id="region-select"
                  label="Khu vực lắp đặt"
                  value={region}
                  options={REGION_OPTIONS}
                  onChange={(val) => setRegion(val as RegionType)}
                />
              </div>
            </div>

            {/* Right Output Panel */}
            <div className="lg:col-span-7 bg-deep-navy text-on-secondary rounded-md p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-lg">
              <h3 className="font-headline text-title-lg text-on-secondary border-b border-outline-dark pb-gutter-md">
                Kết quả ước tính tham khảo
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-on-surface-dark-muted">
                    Công suất hệ thống đề xuất
                  </span>
                  <p className="font-display text-headline-lg-mobile lg:text-headline-lg text-solar-yellow tabular-nums">
                    {kwp} kWp
                  </p>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-on-surface-dark-muted">
                    Sản lượng điện ước tính
                  </span>
                  <p className="font-display text-headline-lg-mobile lg:text-headline-lg text-on-secondary tabular-nums">
                    {monthlyYield.toLocaleString('vi-VN')} kWh/tháng
                  </p>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-on-surface-dark-muted">
                    Chi phí đầu tư dự kiến
                  </span>
                  <p className="font-display text-headline-sm lg:text-headline-md text-on-secondary tabular-nums">
                    {minCost.toLocaleString('vi-VN')} – {maxCost.toLocaleString('vi-VN')} triệu VND
                  </p>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-on-surface-dark-muted">
                    Mức tiết kiệm tham khảo
                  </span>
                  <p className="font-display text-headline-sm lg:text-headline-md text-solar-green tabular-nums">
                    ~ {estSavings} triệu VND/tháng
                  </p>
                </div>
              </div>

              <p className="font-body text-body-sm text-on-surface-dark-muted pt-gutter-md border-t border-outline-dark">
                * Lưu ý: Số liệu chỉ mang tính chất minh họa tham khảo. Chi phí và sản lượng thực tế phụ thuộc vào kết cấu mái, hướng nắng và cấu hình thiết bị cụ thể.
              </p>

              <div>
                <EnergyButton href="/lien-he" variant="primary">
                  <span>Nhận báo giá chi tiết</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </EnergyButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04B — INTERACTIVE FAQ ACCORDION */}
      <section className="bg-surface py-section-sm lg:py-section-md">
        <div className="max-w-4xl mx-auto px-page-margin lg:px-gutter-xl">
          <div className="flex flex-col gap-gutter-xs mb-gutter-lg">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy">
              Câu hỏi thường gặp.
            </h2>
            <p className="font-body text-body-sm lg:text-body-md text-on-surface-variant">
              Giải đáp nhanh những băn khoăn phổ biến trước khi đầu tư điện mặt trời áp mái.
            </p>
          </div>

          <div className="flex flex-col divide-y divide-outline-variant border-y border-outline-variant">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-4 lg:py-5 text-left flex items-center justify-between gap-4 cursor-pointer group"
                  >
                    <span className="font-title text-title-md text-deep-navy group-hover:text-energy-blue transition-colors">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-energy-blue shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 font-body text-body-md text-on-surface-variant pr-6">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
