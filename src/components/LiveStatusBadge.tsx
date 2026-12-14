import { useEffect, useState } from 'react';
import type { TranslationDictionary } from '../i18n/types';
import { getYardStatusIST } from '../utils/yardStatus';

interface LiveStatusBadgeProps {
  dict: TranslationDictionary;
}

/**
 * Dynamically evaluates IST (Asia/Kolkata) operating hours (8:00 AM - 8:00 PM).
 * Strictly functional 6px-radius status badge — zero pulsing rings or fake animations.
 */
export function LiveStatusBadge({ dict }: LiveStatusBadgeProps) {
  const [status, setStatus] = useState(() => getYardStatusIST());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setStatus(getYardStatusIST());
    }, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div
      data-testid="live-yard-status"
      data-open={status.isOpen ? 'true' : 'false'}
      className="inline-flex items-center gap-2.5 rounded-[var(--radius-badge)] border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2 text-xs font-bold text-[var(--color-brand-black)]"
    >
      <span
        aria-hidden="true"
        className={`h-2.5 w-2.5 rounded-[3px] shrink-0 ${
          status.isOpen ? 'bg-[#16A34A]' : 'bg-[var(--color-brand-red)]'
        }`}
      />
      <span>{status.isOpen ? dict.hero.statusOpen : dict.hero.statusClosed}</span>
    </div>
  );
}
