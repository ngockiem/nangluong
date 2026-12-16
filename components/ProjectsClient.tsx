'use client';

import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Search, X } from 'lucide-react';
import { PROJECTS_DIRECTORY, type ProjectCategory } from '@/data/projects';
import { FadeImage } from './FadeImage';

type FilterValue = 'all' | ProjectCategory;

const FILTER_TABS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: `Tất cả (${PROJECTS_DIRECTORY.length})` },
  { value: 'residential', label: 'Hộ gia đình' },
  { value: 'commercial', label: 'Thương mại & Văn phòng' },
  { value: 'factory', label: 'Nhà xưởng & BESS' },
];

export function ProjectsClient() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS_DIRECTORY.filter((project) => {
      const matchCategory = activeFilter === 'all' || project.category === activeFilter;
      const matchQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.categoryLabel.toLowerCase().includes(q) ||
        project.capacity.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });
  }, [activeFilter, searchQuery]);

  return (
    <section
      id="danh-sach-du-an"
      className="relative bg-surface py-section-sm lg:py-section-lg border-b border-outline-variant overflow-hidden"
    >
      <svg
        className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1440 900"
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
          d="M180 900 V720 L260 640 H940 L1020 720 H1440"
          stroke="#94A3B8"
          strokeOpacity="0.16"
          strokeWidth="1"
        />
        <circle cx="500" cy="190" r="3" fill="#94A3B8" fillOpacity="0.28" />
        <circle cx="1020" cy="720" r="3" fill="#94A3B8" fillOpacity="0.25" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-page-margin lg:px-gutter-xl">
        <div className="w-full flex flex-col gap-gutter-md lg:gap-gutter-lg mb-gutter-lg lg:mb-gutter-xl">
          <div className="w-full flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs lg:gap-gutter-sm">
              <h2 className="font-display text-display-md-mobile lg:text-display-md text-deep-navy">
                Danh mục công trình tiêu biểu.
              </h2>
              <p className="font-body text-body-sm lg:text-body-md text-on-surface-variant text-pretty">
                Lọc theo nhóm công trình để xem thông số công suất, cấu hình thiết bị và hiệu quả thực tế.
              </p>
            </div>

            {/* Search Filter */}
            <div className="relative w-full lg:w-80 shrink-0">
              <Search
                className="w-4 h-4 text-outline absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm theo tỉnh, công suất..."
                aria-label="Tìm kiếm công trình"
                className="w-full pl-10 pr-9 py-2.5 rounded border border-outline-variant bg-surface-container-lowest text-deep-navy placeholder:text-outline font-body text-body-sm focus:border-energy-blue focus:ring-1 focus:ring-energy-blue outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Xóa từ khóa tìm kiếm"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-outline hover:text-deep-navy p-1 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            className="w-full grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm"
            role="group"
            aria-label="Lọc dự án theo loại công trình"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeFilter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setActiveFilter(tab.value)}
                  className={`w-full px-3 sm:px-4 py-2.5 rounded border font-label text-label-md text-center transition-colors duration-150 cursor-pointer ${
                    active
                      ? 'border-energy-blue bg-primary text-on-primary'
                      : 'border-outline-variant bg-surface-container-lowest text-deep-navy hover:border-energy-blue'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg lg:gap-gutter-xl items-stretch">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24 }}
                className="rounded-md border border-outline-variant bg-surface-container-lowest overflow-hidden flex flex-col group"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-surface-container">
                  <FadeImage
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 32vw, (min-width: 768px) 48vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-label text-label-sm text-energy-blue uppercase">
                      {project.categoryLabel}
                    </span>
                    <span className="font-label text-label-sm text-outline tabular-nums">
                      {project.date}
                    </span>
                  </div>
                  <h3 className="font-headline text-title-lg text-deep-navy">
                    {project.title}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant flex-1">
                    {project.description}
                  </p>
                  <div className="grid grid-cols-2 gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
                    <div>
                      <span className="font-label text-label-sm text-outline block">
                        Công suất
                      </span>
                      <span className="font-headline text-title-md text-deep-navy tabular-nums">
                        {project.capacity}
                      </span>
                    </div>
                    <div>
                      <span className="font-label text-label-sm text-outline block">
                        {project.metricLabel}
                      </span>
                      <span className="font-headline text-title-md text-energy-blue tabular-nums">
                        {project.metricValue}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="py-12 text-center rounded-md border border-outline-variant bg-surface-container-lowest">
            <p className="font-body text-body-md text-on-surface-variant mb-3">
              Không tìm thấy công trình phù hợp với từ khóa &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-deep-navy transition-colors cursor-pointer"
            >
              Xem tất cả 11 công trình
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
