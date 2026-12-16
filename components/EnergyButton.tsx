import Link from 'next/link';
import type { ReactNode } from 'react';

interface EnergyButtonProps {
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  variant?: 'primary' | 'secondary' | 'accent';
  className?: string;
  children: ReactNode;
}

function CircuitOverlay() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 w-full h-full z-10"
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
      <circle cx="198" cy="12" r="2.2" fill="#E9B84D" className="btn-circuit-node" />
      <circle cx="2" cy="36" r="2.2" fill="#2878A5" className="btn-circuit-node" />
    </svg>
  );
}

export function EnergyButton({
  href,
  onClick,
  type = 'button',
  variant = 'primary',
  className = '',
  children,
}: EnergyButtonProps) {
  const variantClasses =
    variant === 'primary'
      ? 'bg-primary text-on-primary hover:bg-deep-navy hover:text-solar-yellow'
      : variant === 'accent'
      ? 'bg-solar-yellow text-deep-navy hover:bg-surface-container-lowest'
      : 'border border-on-secondary/45 bg-deep-navy/55 text-on-secondary hover:bg-deep-navy hover:text-solar-yellow hover:border-energy-blue';

  const baseClasses = `btn-energy inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded font-label text-label-lg transition-colors duration-150 group cursor-pointer ${variantClasses} ${className}`;

  if (href) {
    return (
      <Link href={href} onClick={onClick} className={baseClasses}>
        <span className="relative z-10 inline-flex items-center justify-center gap-gutter-sm">
          {children}
        </span>
        {variant !== 'accent' && <CircuitOverlay />}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={baseClasses}>
      <span className="relative z-10 inline-flex items-center justify-center gap-gutter-sm">
        {children}
      </span>
      {variant !== 'accent' && <CircuitOverlay />}
    </button>
  );
}
