import { FadeImage } from './FadeImage';
import { EnergyButton } from './EnergyButton';

interface CtaBannerProps {
  id?: string;
  heading: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  borderTop?: boolean;
}

export function CtaBanner({
  id,
  heading,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
  borderTop = false,
}: CtaBannerProps) {
  return (
    <section
      id={id}
      className={`relative py-section-sm lg:py-section-lg bg-deep-navy text-on-secondary overflow-hidden ${
        borderTop ? 'border-t border-outline-dark' : ''
      }`}
    >
      <div className="absolute inset-0">
        <FadeImage
          src="/images/home_consultation_cta_banner_3840x1362_3x.webp"
          alt="Công trình điện mặt trời vào giờ vàng"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-deep-navy/75" />
      </div>

      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1440 420"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 120 H260 L340 200 H600"
          stroke="#CBD5E1"
          strokeOpacity="0.16"
          strokeWidth="1.2"
        />
        <path
          d="M840 200 H1100 L1180 120 H1440"
          stroke="#CBD5E1"
          strokeOpacity="0.16"
          strokeWidth="1.2"
        />
        <path
          d="M180 420 V310 L260 230 H480"
          stroke="#CBD5E1"
          strokeOpacity="0.12"
          strokeWidth="1"
        />
        <circle cx="340" cy="200" r="3" fill="#CBD5E1" fillOpacity="0.25" />
        <circle cx="1100" cy="200" r="3" fill="#CBD5E1" fillOpacity="0.25" />
      </svg>

      <div className="relative z-10 max-w-4xl mx-auto px-page-margin lg:px-gutter-xl text-center flex flex-col items-center gap-gutter-md lg:gap-gutter-lg">
        <h2 className="font-display text-display-md-mobile lg:text-display-md text-on-secondary text-balance">
          {heading}
        </h2>
        <p className="font-body text-body-md lg:text-body-lg text-on-surface-dark-muted max-w-2xl text-pretty">
          {description}
        </p>
        <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-gutter-sm sm:gap-gutter-md pt-gutter-xs sm:pt-gutter-sm">
          <EnergyButton href={primaryHref} variant="primary">
            {primaryLabel}
          </EnergyButton>
          <EnergyButton href={secondaryHref} variant="secondary">
            {secondaryLabel}
          </EnergyButton>
        </div>
      </div>
    </section>
  );
}
