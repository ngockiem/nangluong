'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronRight, Menu, Search, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { NEWS_POSTS } from '@/data/posts';
import { PROJECTS_DIRECTORY } from '@/data/projects';

const NAV_ITEMS = [
  { href: '/', label: 'Trang chủ', num: '01' },
  { href: '/ve-chung-toi', label: 'Về chúng tôi', num: '02' },
  { href: '/giai-phap', label: 'Giải pháp', num: '03' },
  { href: '/du-an', label: 'Dự án', num: '04' },
  { href: '/tin-tuc', label: 'Tin tức', num: '05' },
];

const QUICK_PAGES = [
  { title: 'Giải pháp Hòa lưới & Hybrid Lưu trữ', href: '/giai-phap', type: 'Giải pháp' },
  { title: 'Công cụ ước tính công suất & chi phí điện mặt trời', href: '/giai-phap#cong-cu-uoc-tinh', type: 'Công cụ' },
  { title: 'Về Nhật Quang & Quy trình kỹ thuật 4 bước', href: '/ve-chung-toi', type: 'Giới thiệu' },
  { title: 'Đăng ký khảo sát mái nhà miễn phí', href: '/lien-he', type: 'Liên hệ' },
];

function NavCircuitSvg() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 w-full h-full overflow-visible"
      viewBox="0 0 100 34"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 0 L8 4 H92 L100 17"
        stroke="#2878A5"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        className="nav-trace-top"
      />
      <path
        d="M100 34 L92 30 H8 L0 17"
        stroke="#2878A5"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        className="nav-trace-bottom"
      />
      <circle cx="100" cy="17" r="1.5" fill="#2878A5" className="nav-trace-node" />
      <circle cx="0" cy="17" r="1.5" fill="#2878A5" className="nav-trace-node" />
    </svg>
  );
}

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (searchOpen) {
      const t = setTimeout(() => searchInputRef.current?.focus(), 60);
      return () => clearTimeout(t);
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const isContactActive = pathname === '/lien-he';

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const matchedPosts = NEWS_POSTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    ).map((p) => ({
      title: p.title,
      subtitle: `${p.category} · ${p.displayDate}`,
      href: `/tin-tuc/${p.slug}`,
      badge: 'Tin tức',
    }));

    const matchedProjects = PROJECTS_DIRECTORY.filter(
      (pr) =>
        pr.title.toLowerCase().includes(q) ||
        pr.description.toLowerCase().includes(q) ||
        pr.categoryLabel.toLowerCase().includes(q) ||
        pr.capacity.toLowerCase().includes(q)
    ).map((pr) => ({
      title: pr.title,
      subtitle: `${pr.categoryLabel} · ${pr.capacity}`,
      href: '/du-an#danh-sach-du-an',
      badge: 'Dự án',
    }));

    const matchedPages = QUICK_PAGES.filter(
      (pg) =>
        pg.title.toLowerCase().includes(q) || pg.type.toLowerCase().includes(q)
    ).map((pg) => ({
      title: pg.title,
      subtitle: pg.type,
      href: pg.href,
      badge: pg.type,
    }));

    return [...matchedPosts, ...matchedProjects, ...matchedPages].slice(0, 8);
  }, [query]);

  return (
    <>
      <header
        id="site-header"
        className="sticky top-0 left-0 right-0 z-50 border-b border-on-secondary/15 bg-deep-navy/95 backdrop-blur-md text-on-secondary"
      >
        <div className="max-w-7xl mx-auto px-page-margin lg:px-gutter-xl h-16 lg:h-20 flex items-center justify-between gap-gutter-sm lg:gap-gutter-lg">
          <Link
            href="/"
            className="flex items-center shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-energy-blue rounded-sm"
            aria-label="NHẬT QUANG — Trang chủ"
          >
            <span className="hidden lg:inline-flex">
              <BrandLogo />
            </span>
            <span className="inline-flex lg:hidden">
              <BrandLogo compact />
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden lg:flex items-center gap-gutter-xl"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-circuit-link relative px-3 py-2 font-label text-label-lg transition-colors duration-150 ${
                    active
                      ? 'is-active text-solar-yellow'
                      : 'text-on-secondary hover:text-solar-yellow'
                  }`}
                >
                  <span>{item.label}</span>
                  <NavCircuitSvg />
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 lg:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setSearchOpen(true);
              }}
              aria-label="Tìm kiếm nội dung"
              className="w-9 h-9 lg:w-10 lg:h-10 rounded border border-outline-dark/90 bg-secondary-container/60 text-on-secondary hover:border-energy-blue hover:text-solar-yellow transition-colors duration-150 inline-flex items-center justify-center cursor-pointer"
            >
              <Search className="w-4 h-4 lg:w-[18px] lg:h-[18px]" aria-hidden="true" />
            </button>

            <Link
              href="/lien-he"
              className={`btn-energy inline-flex items-center justify-center gap-gutter-sm px-3.5 py-2 lg:px-gutter-lg lg:py-2.5 rounded font-label text-label-md lg:text-label-lg whitespace-nowrap transition-colors duration-150 ${
                isContactActive
                  ? 'bg-solar-yellow text-deep-navy hover:bg-surface-container-lowest'
                  : 'bg-primary text-on-primary hover:bg-deep-navy hover:text-solar-yellow'
              }`}
            >
              <span className="relative z-10">Liên hệ</span>
              {!isContactActive && (
                <svg
                  className="pointer-events-none absolute inset-0 w-full h-full z-10 hidden lg:block"
                  viewBox="0 0 200 48"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 10 L10 2 H188 L198 12"
                    stroke="#E9B84D"
                    strokeWidth="1.5"
                    vectorEffect="non-scaling-stroke"
                    className="btn-circuit-line"
                  />
                  <path
                    d="M198 38 L190 46 H12 L2 36"
                    stroke="#2878A5"
                    strokeWidth="1.5"
                    vectorEffect="non-scaling-stroke"
                    className="btn-circuit-line"
                  />
                  <circle
                    cx="198"
                    cy="12"
                    r="2.2"
                    fill="#E9B84D"
                    className="btn-circuit-node"
                  />
                  <circle
                    cx="2"
                    cy="36"
                    r="2.2"
                    fill="#2878A5"
                    className="btn-circuit-node"
                  />
                </svg>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-drawer"
              className="lg:hidden w-9 h-9 rounded border border-outline-dark flex items-center justify-center text-on-secondary hover:border-energy-blue transition-colors duration-150 cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence initial={false}>
          {mobileOpen && (
            <motion.div
              id="mobile-drawer"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden overflow-hidden bg-surface-dark-elevated border-t border-energy-blue/30"
            >
              <nav
                aria-label="Menu di động"
                className="px-page-margin py-gutter-md flex flex-col"
              >
                {NAV_ITEMS.map((item, idx) => {
                  const active = isActive(item.href);
                  const isLast = idx === NAV_ITEMS.length - 1;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between py-3 px-3 font-label text-label-lg transition-colors ${
                        active
                          ? 'rounded-md bg-energy-blue/15 border-l-2 border-energy-blue text-solar-yellow'
                          : `${
                              !isLast ? 'border-b border-on-secondary/10' : ''
                            } text-on-secondary hover:text-solar-yellow`
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`font-label text-label-sm tabular-nums ${
                            active ? 'text-energy-blue' : 'text-on-surface-dark-muted'
                          }`}
                        >
                          {item.num}
                        </span>
                        <span>{item.label}</span>
                      </span>
                      {active ? (
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <ChevronRight
                          className="w-4 h-4 text-on-surface-dark-muted"
                          aria-hidden="true"
                        />
                      )}
                    </Link>
                  );
                })}
              </nav>
              <div className="px-page-margin py-3 bg-deep-navy/70 border-t border-outline-dark flex items-center justify-between text-body-sm text-on-surface-dark-muted">
                <span>Hotline: 1900 0000</span>
                <Link
                  href="/lien-he"
                  onClick={() => setMobileOpen(false)}
                  className="text-solar-yellow font-label text-label-md hover:underline"
                >
                  Nhận tư vấn →
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Global Search Modal (Desktop & Mobile) */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[70] bg-deep-navy/75 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4"
            onClick={() => setSearchOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Tìm kiếm trên NHẬT QUANG"
          >
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-md border border-outline-dark bg-surface-container-lowest text-on-surface shadow-2xl overflow-hidden"
            >
              <div className="flex items-center gap-3 px-4 py-3.5 border-b border-outline-variant bg-surface">
                <Search className="w-5 h-5 text-energy-blue shrink-0" aria-hidden="true" />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Tìm dự án, bài viết kiến thức, công suất (VD: BESS, mái ngói, 120 kWp)..."
                  className="w-full bg-transparent text-deep-navy placeholder:text-outline font-body text-body-md outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="text-outline hover:text-deep-navy font-label text-label-sm px-2 py-1 cursor-pointer"
                  >
                    Xóa
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Đóng hộp tìm kiếm"
                  className="w-8 h-8 rounded flex items-center justify-center text-outline hover:text-deep-navy hover:bg-surface-container transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="max-h-[60vh] overflow-y-auto p-4">
                {!query.trim() ? (
                  <div className="flex flex-col gap-3">
                    <p className="font-label text-label-sm text-outline uppercase">
                      Truy cập nhanh
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {QUICK_PAGES.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setSearchOpen(false)}
                          className="p-3 rounded border border-outline-variant/80 hover:border-energy-blue bg-surface/60 hover:bg-primary-container/30 transition-colors flex items-center justify-between gap-2"
                        >
                          <span className="font-body text-body-sm text-deep-navy">
                            {item.title}
                          </span>
                          <ChevronRight className="w-4 h-4 text-energy-blue shrink-0" />
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : searchResults.length > 0 ? (
                  <div className="flex flex-col divide-y divide-outline-variant/60">
                    {searchResults.map((res, i) => (
                      <Link
                        key={`${res.href}-${i}`}
                        href={res.href}
                        onClick={() => setSearchOpen(false)}
                        className="py-3 px-2 hover:bg-surface rounded transition-colors flex items-center justify-between gap-3"
                      >
                        <div className="flex flex-col gap-0.5 min-w-0">
                          <span className="font-title text-title-md text-deep-navy truncate">
                            {res.title}
                          </span>
                          <span className="font-body text-body-sm text-outline">
                            {res.subtitle}
                          </span>
                        </div>
                        <span className="shrink-0 px-2.5 py-0.5 rounded bg-primary-container text-on-primary-container font-label text-label-sm">
                          {res.badge}
                        </span>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="py-8 text-center font-body text-body-md text-outline">
                    Không tìm thấy kết quả phù hợp cho &ldquo;{query}&rdquo;. Hãy thử từ khóa khác như &ldquo;Hybrid&rdquo;, &ldquo;BESS&rdquo; hoặc &ldquo;mái ngói&rdquo;.
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
