import { useState } from 'react';

interface BrandLogoProps {
  compact?: boolean;
  priority?: boolean;
  className?: string;
}

const LOGO_WEBP_SRC = `${import.meta.env.BASE_URL}images/sc-satshyam-logo.webp`;

export function BrandLogo({
  compact = false,
  priority = false,
  className = '',
}: BrandLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <span
        className={`inline-flex items-center gap-2 select-none ${className}`}
        aria-label="SC Satshyam Carting Agent"
      >
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-inner)] bg-[var(--color-brand-black)] text-sm font-extrabold tracking-tight text-white">
          <span className="text-[var(--color-brand-red)]">S</span>C
        </span>
        <span className="text-sm font-extrabold tracking-tight text-[var(--color-brand-black)] whitespace-nowrap">
          SC Satshyam
        </span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center rounded-[var(--radius-inner)] bg-white overflow-hidden select-none ${
        compact ? 'h-11 w-[124px] sm:h-12 sm:w-[138px]' : 'h-14 w-[160px]'
      } ${className}`}
    >
      <img
        src={LOGO_WEBP_SRC}
        alt="SC Satshyam Carting Agent logo"
        width={compact ? 138 : 160}
        height={compact ? 48 : 56}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="h-full w-full object-cover object-[50%_53%] logo-clean-surface"
      />
    </span>
  );
}
