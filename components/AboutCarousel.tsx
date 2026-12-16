'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { FadeImage } from './FadeImage';

const SLIDES = [
  {
    src: '/images/about_office_showroom_facade_1770x1326_3x.webp',
    alt: 'Mặt tiền văn phòng và showroom Nhật Quang tại TP. Hồ Chí Minh',
    caption: '01 / 03 · Mặt tiền văn phòng & showroom Nhật Quang',
    label: 'Mặt tiền công ty',
  },
  {
    src: '/images/about_solar_equipment_warehouse_1770x1326_3x.webp',
    alt: 'Kho lưu trữ tấm pin mặt trời và biến tần chính hãng',
    caption: '02 / 03 · Kho thiết bị tấm pin & biến tần chính hãng',
    label: 'Kho thiết bị',
  },
  {
    src: '/images/about_engineering_team_group_1770x1326_3x.webp',
    alt: 'Đội ngũ kỹ sư và nhân sự kỹ thuật Nhật Quang',
    caption: '03 / 03 · Đội ngũ kỹ sư và nhân sự chuyên môn',
    label: 'Đội ngũ nhân sự',
  },
];

export function AboutCarousel() {
  const [current, setCurrent] = useState(0);
  const slide = SLIDES[current];

  const prev = () => setCurrent((c) => (c - 1 + SLIDES.length) % SLIDES.length);
  const next = () => setCurrent((c) => (c + 1) % SLIDES.length);

  return (
    <div className="flex flex-col gap-gutter-md">
      <div className="relative aspect-[4/3] rounded-md overflow-hidden border border-outline-variant bg-deep-navy">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.src}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="relative w-full h-full"
          >
            <FadeImage
              src={slide.src}
              alt={slide.alt}
              fill
              sizes="(min-width: 1024px) 48vw, 100vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-x-0 bottom-0 h-[36%] bg-gradient-to-t from-deep-navy via-deep-navy/55 to-transparent pointer-events-none" />

        <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-gutter-md flex items-center justify-between gap-gutter-sm">
          <span className="font-label text-label-sm sm:text-label-md text-on-secondary truncate">
            {slide.caption}
          </span>
          <div className="flex items-center gap-gutter-xs shrink-0">
            <button
              type="button"
              onClick={prev}
              aria-label="Ảnh trước"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-deep-navy/75 border border-on-secondary/30 text-on-secondary hover:bg-primary transition-colors duration-150 inline-flex items-center justify-center cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Ảnh tiếp theo"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-deep-navy/75 border border-on-secondary/30 text-on-secondary hover:bg-primary transition-colors duration-150 inline-flex items-center justify-center cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-sm" role="tablist" aria-label="Chọn ảnh giới thiệu">
          {SLIDES.map((item, idx) => (
            <button
              key={item.src}
              type="button"
              role="tab"
              aria-selected={idx === current}
              aria-label={item.label}
              onClick={() => setCurrent(idx)}
              className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                idx === current
                  ? 'w-8 bg-energy-blue'
                  : 'w-4 bg-outline-variant hover:bg-energy-blue'
              }`}
            />
          ))}
        </div>
        <span className="font-label text-label-sm text-outline">
          Văn phòng · Kho vận · Nhân sự
        </span>
      </div>
    </div>
  );
}
