export function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-gutter-sm">
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="2" y="2" width="11" height="11" rx="1.5" fill="#E9B84D" />
        <rect x="15" y="2" width="11" height="11" rx="1.5" fill="#2878A5" />
        <rect x="2" y="15" width="11" height="11" rx="1.5" fill="#2878A5" />
        <rect x="15" y="15" width="11" height="11" rx="1.5" fill="#F6F7F3" />
      </svg>
      <span
        className={
          compact
            ? 'font-headline text-title-md tracking-tight whitespace-nowrap'
            : 'font-headline text-title-lg tracking-tight whitespace-nowrap'
        }
      >
        NHẬT QUANG
      </span>
    </span>
  );
}
