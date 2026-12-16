'use client';

import Link from 'next/link';
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { HOME_FEATURED_PROJECTS } from '@/data/projects';
import { FadeImage } from './FadeImage';

export function HomeProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = HOME_FEATURED_PROJECTS.length;
  const activeProject = HOME_FEATURED_PROJECTS[activeIndex];

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);

  return (
    <section
      id="du-an"
      className="relative bg-surface py-section-sm lg:py-section-lg overflow-hidden"
    >
      <svg
        className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1440 960"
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
          d="M0 860 H420 L500 780 H1120 L1200 860 H1440"
          stroke="#94A3B8"
          strokeOpacity="0.18"
          strokeWidth="1"
        />
        <circle cx="440" cy="190" r="3.5" fill="#94A3B8" fillOpacity="0.3" />
        <circle cx="1060" cy="110" r="3" fill="#94A3B8" fillOpacity="0.28" />
        <circle cx="500" cy="780" r="3" fill="#94A3B8" fillOpacity="0.28" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-page-margin lg:px-gutter-xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md mb-gutter-lg lg:mb-gutter-xl w-full">
          <div className="flex flex-col gap-gutter-sm">
            <h2 className="font-display text-display-md-mobile lg:text-display-md text-deep-navy">
              Những công trình tạo nên khác biệt.
            </h2>
            <p className="font-body text-body-sm lg:text-body-md text-on-surface-variant">
              Các công trình tiêu biểu cho hộ gia đình, văn phòng công ty và xí nghiệp sản xuất tại Việt Nam.
            </p>
          </div>
          <Link
            href="/du-an"
            className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-energy-blue hover:text-deep-navy transition-colors shrink-0"
          >
            <span>Xem tất cả dự án</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Desktop Asymmetric Grid */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-gutter-lg">
          {HOME_FEATURED_PROJECTS.map((project) => (
            <Link
              key={project.id}
              href="/du-an"
              className={`${project.colSpanClass} ${project.minHeightClass} group relative rounded-md overflow-hidden bg-deep-navy block`}
            >
              <FadeImage
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-navy via-deep-navy/45 via-30% to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-gutter-lg flex items-end justify-between gap-gutter-md">
                <div>
                  <span className="font-label text-label-sm text-solar-yellow block mb-1">
                    {project.meta}
                  </span>
                  <h3 className="font-headline text-headline-sm text-on-secondary">
                    {project.title}
                  </h3>
                </div>
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-lowest/15 text-on-secondary group-hover:bg-energy-blue transition-colors duration-150 shrink-0">
                  <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Mobile Clean Single-Item Carousel (No Clipped Edges) */}
        <div className="lg:hidden flex flex-col gap-gutter-md">
          <div className="relative aspect-[4/3] w-full rounded-md overflow-hidden bg-deep-navy border border-outline-variant">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full h-full"
              >
                <Link href="/du-an" className="relative block w-full h-full">
                  <FadeImage
                    src={activeProject.image}
                    alt={activeProject.imageAlt}
                    fill
                    sizes="100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-deep-navy via-deep-navy/75 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 flex items-end justify-between gap-3">
                    <div className="min-w-0">
                      <span className="font-label text-label-sm text-solar-yellow block mb-0.5">
                        {activeProject.meta}
                      </span>
                      <h3 className="font-headline text-title-lg text-on-secondary truncate">
                        {activeProject.title}
                      </h3>
                    </div>
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-lowest/20 text-on-secondary shrink-0">
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-2" role="tablist" aria-label="Chọn dự án tiêu biểu">
              {HOME_FEATURED_PROJECTS.map((proj, idx) => (
                <button
                  key={proj.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`Dự án ${idx + 1}: ${proj.title}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                    idx === activeIndex
                      ? 'w-7 bg-energy-blue'
                      : 'w-3 bg-outline-variant hover:bg-energy-blue/60'
                  }`}
                />
              ))}
              <span className="ml-2 font-label text-label-sm text-outline tabular-nums">
                0{activeIndex + 1} / 0{total}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Dự án trước"
                className="w-9 h-9 rounded-full border border-outline-variant bg-surface-container-lowest text-deep-navy hover:border-energy-blue hover:text-energy-blue transition-colors inline-flex items-center justify-center cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Dự án tiếp theo"
                className="w-9 h-9 rounded-full border border-outline-variant bg-surface-container-lowest text-deep-navy hover:border-energy-blue hover:text-energy-blue transition-colors inline-flex items-center justify-center cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
