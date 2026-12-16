'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import { NEWS_POSTS, type PostCategorySlug } from '@/data/posts';
import { FadeImage } from './FadeImage';

type NewsFilter = 'all' | PostCategorySlug;

const ITEMS_PER_PAGE = 4;

const FILTER_TABS: { value: NewsFilter; label: string }[] = [
  { value: 'all', label: `Tất cả (${NEWS_POSTS.length})` },
  { value: 'residential', label: 'Hộ gia đình' },
  { value: 'factory', label: 'Doanh nghiệp & Xưởng' },
  { value: 'tech', label: 'Kỹ thuật & Lưu trữ' },
];

export function NewsClient() {
  const [activeFilter, setActiveFilter] = useState<NewsFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return NEWS_POSTS.filter((post) => {
      const matchCat = activeFilter === 'all' || post.categorySlug === activeFilter;
      const matchQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [activeFilter, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedPosts = filteredPosts.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const goToPage = (page: number) => {
    setCurrentPage(page);
    const section = document.getElementById('danh-sach-bai-viet');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="danh-sach-bai-viet"
      className="relative bg-surface py-section-sm lg:py-section-lg border-b border-outline-variant overflow-hidden"
    >
      <svg
        className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1440 820"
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
          d="M180 820 V660 L260 580 H940 L1020 660 H1440"
          stroke="#94A3B8"
          strokeOpacity="0.16"
          strokeWidth="1"
        />
        <circle cx="500" cy="190" r="3" fill="#94A3B8" fillOpacity="0.28" />
        <circle cx="1020" cy="660" r="3" fill="#94A3B8" fillOpacity="0.25" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-page-margin lg:px-gutter-xl">
        <div className="w-full flex flex-col gap-gutter-md lg:gap-gutter-lg mb-gutter-lg lg:mb-gutter-xl">
          <div className="w-full flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs lg:gap-gutter-sm">
              <h2 className="font-display text-display-md-mobile lg:text-display-md text-deep-navy">
                Bài viết chuyên môn mới nhất.
              </h2>
              <p className="font-body text-body-sm lg:text-body-md text-on-surface-variant text-pretty">
                Chọn chủ đề bên dưới để lọc nhanh hoặc bấm vào từng bài viết để đọc nội dung chi tiết.
              </p>
            </div>

            <div className="relative w-full lg:w-80 shrink-0">
              <Search
                className="w-4 h-4 text-outline absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Tìm bài viết kiến thức..."
                aria-label="Tìm kiếm bài viết"
                className="w-full pl-10 pr-9 py-2.5 rounded border border-outline-variant bg-surface-container-lowest text-deep-navy placeholder:text-outline font-body text-body-sm focus:border-energy-blue focus:ring-1 focus:ring-energy-blue outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setCurrentPage(1);
                  }}
                  aria-label="Xóa từ khóa tìm kiếm"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-outline hover:text-deep-navy p-1 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Filter Tabs */}
          <div
            className="w-full grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm"
            role="group"
            aria-label="Lọc bài viết theo chủ đề"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeFilter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => {
                    setActiveFilter(tab.value);
                    setCurrentPage(1);
                  }}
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

        {/* Articles Grid */}
        {paginatedPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg lg:gap-gutter-xl items-stretch">
            {paginatedPosts.map((post) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24 }}
                className="rounded-md border border-outline-variant bg-surface-container-lowest overflow-hidden flex flex-col group"
              >
                <Link
                  href={`/tin-tuc/${post.slug}`}
                  className="relative aspect-[16/9] overflow-hidden bg-surface-container block"
                >
                  <FadeImage
                    src={post.coverImage}
                    alt={post.coverAlt}
                    fill
                    sizes="(min-width: 768px) 48vw, 100vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 z-10 px-3 py-1 rounded-full bg-deep-navy/85 text-on-secondary font-label text-label-sm">
                    {post.category}
                  </span>
                </Link>
                <div className="p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-sm flex-1">
                  <div className="flex items-center gap-2 font-label text-label-sm text-outline">
                    <time dateTime={post.publishedAt}>{post.displayDate}</time>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="font-headline text-title-lg lg:text-headline-sm text-deep-navy">
                    <Link
                      href={`/tin-tuc/${post.slug}`}
                      className="hover:text-energy-blue transition-colors duration-150"
                    >
                      {post.title}
                    </Link>
                  </h3>
                  <p className="font-body text-body-sm lg:text-body-md text-on-surface-variant flex-1">
                    {post.excerpt}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="py-12 text-center rounded-md border border-outline-variant bg-surface-container-lowest">
            <p className="font-body text-body-md text-on-surface-variant mb-3">
              Không tìm thấy bài viết phù hợp với từ khóa &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter('all');
                setSearchQuery('');
                setCurrentPage(1);
              }}
              className="px-4 py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-deep-navy transition-colors cursor-pointer"
            >
              Xem tất cả bài viết
            </button>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <nav
            aria-label="Phân trang bài viết"
            className="mt-gutter-xl pt-gutter-lg border-t border-outline-variant flex items-center justify-center gap-gutter-sm"
          >
            <button
              type="button"
              onClick={() => goToPage(safePage - 1)}
              disabled={safePage === 1}
              className="inline-flex items-center gap-gutter-xs px-3.5 sm:px-4 py-2 rounded border border-outline-variant bg-surface-container-lowest text-deep-navy font-label text-label-md hover:border-energy-blue transition-colors duration-150 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>Trước</span>
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => {
              const active = pageNum === safePage;
              return (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => goToPage(pageNum)}
                  aria-current={active ? 'page' : undefined}
                  className={`w-10 h-10 rounded border font-label text-label-md tabular-nums transition-colors duration-150 cursor-pointer ${
                    active
                      ? 'border-energy-blue bg-primary text-on-primary'
                      : 'border-outline-variant bg-surface-container-lowest text-deep-navy hover:border-energy-blue'
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => goToPage(safePage + 1)}
              disabled={safePage === totalPages}
              className="inline-flex items-center gap-gutter-xs px-3.5 sm:px-4 py-2 rounded border border-outline-variant bg-surface-container-lowest text-deep-navy font-label text-label-md hover:border-energy-blue transition-colors duration-150 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <span>Sau</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </nav>
        )}
      </div>
    </section>
  );
}
