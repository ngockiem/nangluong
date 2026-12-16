import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calculator } from 'lucide-react';
import { getPostBySlug, getRelatedPosts, NEWS_POSTS } from '@/data/posts';
import { FadeImage } from '@/components/FadeImage';
import { EnergyButton } from '@/components/EnergyButton';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return NEWS_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return { title: 'Không tìm thấy bài viết' };
  }
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.publishedAt,
      images: [{ url: post.detailCoverImage, alt: post.coverAlt }],
    },
  };
}

export default async function ArticleDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedPosts(post.slug, 3);

  return (
    <main>
      {/* SEPARATED DARK ARTICLE HEADER BAND */}
      <section className="relative bg-deep-navy text-on-secondary py-section-sm lg:py-section-md overflow-hidden">
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 1440 420"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 100 H360 L440 180 H1020 L1100 100 H1440"
            stroke="#2878A5"
            strokeOpacity="0.4"
            strokeWidth="1.2"
            className="energy-line"
          />
          <circle cx="440" cy="180" r="3.5" fill="#E9B84D" className="pulse-node" />
        </svg>

        <div className="relative z-10 max-w-4xl mx-auto px-page-margin lg:px-gutter-xl flex flex-col gap-gutter-md">
          <Link
            href="/tin-tuc"
            className="inline-flex items-center gap-gutter-xs text-on-surface-dark-muted hover:text-solar-yellow font-label text-label-md transition-colors self-start"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Quay lại danh sách tin tức</span>
          </Link>

          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="px-3 py-1 rounded-full bg-secondary-container border border-outline-dark text-solar-yellow font-label text-label-sm">
              {post.category}
            </span>
            <time
              dateTime={post.publishedAt}
              className="font-label text-label-sm text-on-surface-dark-muted"
            >
              {post.displayDate}
            </time>
            <span className="text-on-surface-dark-muted" aria-hidden="true">
              ·
            </span>
            <span className="font-label text-label-sm text-on-surface-dark-muted">
              {post.readTime}
            </span>
            <span className="text-on-surface-dark-muted" aria-hidden="true">
              ·
            </span>
            <span className="font-label text-label-sm text-on-surface-dark-muted">
              {post.author}
            </span>
          </div>

          <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-secondary text-balance">
            {post.title}
          </h1>
        </div>
      </section>

      {/* ARTICLE DETAIL BODY */}
      <article className="bg-surface py-section-sm lg:py-section-lg border-b border-outline-variant">
        <div className="max-w-4xl mx-auto px-page-margin lg:px-gutter-xl flex flex-col gap-gutter-lg">
          <div className="relative rounded-md overflow-hidden border border-outline-variant bg-surface-container aspect-[16/9]">
            <FadeImage
              src={post.detailCoverImage}
              alt={post.coverAlt}
              fill
              priority
              sizes="(min-width: 1024px) 896px, 100vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col gap-gutter-md font-body text-body-md lg:text-body-lg text-on-surface-variant">
            {post.blocks.map((block, index) => {
              if (block.type === 'h2') {
                return (
                  <h2
                    key={index}
                    className="font-headline text-title-lg lg:text-headline-sm text-deep-navy pt-gutter-sm"
                  >
                    {block.text}
                  </h2>
                );
              }
              if (block.type === 'ul' && block.items) {
                return (
                  <ul
                    key={index}
                    className="list-disc pl-6 flex flex-col gap-2 text-deep-navy"
                  >
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                );
              }
              return <p key={index}>{block.text}</p>;
            })}
          </div>

          <div className="pt-gutter-lg border-t border-outline-variant flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-between gap-gutter-md">
            <EnergyButton href="/giai-phap#cong-cu-uoc-tinh" variant="primary" className="py-3">
              <span>Ước tính công suất cho mái nhà bạn</span>
              <Calculator className="w-4 h-4" aria-hidden="true" />
            </EnergyButton>
            <Link
              href="/tin-tuc"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded border border-outline-variant bg-surface-container-lowest text-deep-navy font-label text-label-lg hover:border-energy-blue transition-colors duration-150"
            >
              <span>Xem các bài viết khác</span>
            </Link>
          </div>
        </div>
      </article>

      {/* RELATED ARTICLES */}
      <section className="bg-surface-container-low py-section-sm lg:py-section-md">
        <div className="max-w-7xl mx-auto px-page-margin lg:px-gutter-xl">
          <h2 className="font-headline text-headline-sm lg:text-headline-md text-deep-navy mb-gutter-lg">
            Bài viết liên quan
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg lg:gap-gutter-xl items-stretch">
            {relatedPosts.map((rel) => (
              <article
                key={rel.id}
                className="rounded-md border border-outline-variant bg-surface-container-lowest overflow-hidden flex flex-col group"
              >
                <Link
                  href={`/tin-tuc/${rel.slug}`}
                  className="relative aspect-[16/9] overflow-hidden bg-surface-container block"
                >
                  <FadeImage
                    src={rel.coverImage}
                    alt={rel.coverAlt}
                    fill
                    sizes="(min-width: 768px) 32vw, 100vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 z-10 px-3 py-1 rounded-full bg-deep-navy/85 text-on-secondary font-label text-label-sm">
                    {rel.category}
                  </span>
                </Link>
                <div className="p-gutter-lg flex flex-col gap-gutter-xs flex-1">
                  <h3 className="font-headline text-title-lg text-deep-navy">
                    <Link
                      href={`/tin-tuc/${rel.slug}`}
                      className="hover:text-energy-blue transition-colors duration-150"
                    >
                      {rel.title}
                    </Link>
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
