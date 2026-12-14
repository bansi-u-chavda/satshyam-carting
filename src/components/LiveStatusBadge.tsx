import { useEffect, useState } from 'react';
import type { TranslationDictionary } from '../i18n/types';
import { getYardStatusIST } from '../utils/yardStatus';

interface LiveStatusBadgeProps {
  dict: TranslationDictionary;
  variant?: 'light' | 'overlay';
}

/**
 * Dynamically evaluates IST (Asia/Kolkata) operating hours (8:00 AM - 8:00 PM).
 * Strictly functional 6px-radius status badge — zero pulsing rings or fake animations.
 */
export function LiveStatusBadge({
  dict,
  variant = 'light',
}: LiveStatusBadgeProps) {
  const [status, setStatus] = useState(() => getYardStatusIST());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setStatus(getYardStatusIST());
    }, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  const surfaceClass =
    variant === 'overlay'
      ? 'border-white/25 bg-black/60 text-white backdrop-blur-sm'
      : 'border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-brand-black)]';

  return (
    <div
      data-testid="live-yard-status"
      data-open={status.isOpen ? 'true' : 'false'}
      className={`inline-flex items-center gap-2.5 rounded-[var(--radius-badge)] border px-3.5 py-1.5 text-xs font-bold ${surfaceClass}`}
    >
      <span
        aria-hidden="true"
        className={`h-2.5 w-2.5 rounded-[3px] shrink-0 ${
          status.isOpen ? 'bg-[#22C55E]' : 'bg-[var(--color-brand-red)]'
        }`}
      />
      <span>{status.isOpen ? dict.hero.statusOpen : dict.hero.statusClosed}</span>
    </div>
  );
}
