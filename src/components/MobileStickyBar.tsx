import { MessageCircle, PhoneCall } from 'lucide-react';
import type { TranslationDictionary } from '../i18n/types';
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  PHONE_TEL_HREF,
  validateInquiry,
  type InquiryFormState,
} from '../utils/inquiry';

interface MobileStickyBarProps {
  dict: TranslationDictionary;
  formState: InquiryFormState;
}

/**
 * Sticky bottom mobile action dock (md:hidden) with two 12px-radius side-by-side buttons:
 * Left (#0D0D0D): Call Now | Right (#E61E14): WhatsApp
 * Total height = 60px (with 56px header = 116px, 13.7% of 844px mobile viewport <= 15% cap).
 */
export function MobileStickyBar({ dict, formState }: MobileStickyBarProps) {
  const validation = validateInquiry(formState);
  const message = validation.isValid
    ? buildWhatsAppMessage(formState, dict)
    : dict.inquiry.quickWhatsAppGreeting;
  const whatsappUrl = buildWhatsAppUrl(message);

  return (
    <div
      data-testid="mobile-sticky-bar"
      className="fixed bottom-0 inset-x-0 z-40 grid grid-cols-2 gap-2.5 border-t border-[var(--color-border)] bg-white/95 backdrop-blur-md px-3 py-2 md:hidden"
    >
      <a
        href={PHONE_TEL_HREF}
        className="btn-mechanical flex min-h-[44px] items-center justify-center gap-2 rounded-[var(--radius-btn)] bg-[var(--color-brand-black)] px-3 py-2 text-xs font-bold text-white hover:bg-neutral-800 whitespace-nowrap tabular-nums"
      >
        <PhoneCall className="h-4 w-4 shrink-0 text-[var(--color-brand-red)]" strokeWidth={1.75} aria-hidden="true" />
        <span className="truncate">{dict.mobileBar.callNow}</span>
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-mechanical flex min-h-[44px] items-center justify-center gap-2 rounded-[var(--radius-btn)] bg-[var(--color-brand-red)] px-3 py-2 text-xs font-bold text-white hover:bg-[var(--color-brand-red-dark)] whitespace-nowrap"
      >
        <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
        <span className="truncate">{dict.mobileBar.whatsapp}</span>
      </a>
    </div>
  );
}
