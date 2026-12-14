import { useState } from 'react';
import {
  ArrowUpRight,
  Clock,
  MapPin,
  Minus,
  Navigation,
  Phone,
  Plus,
  User,
} from 'lucide-react';
import type { TranslationDictionary } from '../i18n/types';
import {
  FACEBOOK_URL,
  GOOGLE_MAPS_DIRECTIONS_URL,
  GOOGLE_MAPS_EMBED_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PHONE_TEL_HREF,
} from '../utils/inquiry';
import { RevealSection } from './RevealSection';
import { FacebookIcon, InstagramIcon } from './SocialIcons';

interface FaqAndMapSectionProps {
  dict: TranslationDictionary;
}

/**
 * Clean FAQ Accordion (4 collapsible 12px-radius items) paired with a
 * 16px-radius Embedded Google Maps Yard Card centered on Mashal Circle, Palanpur Road, Surat,
 * plus official Instagram & Facebook business channel cards.
 */
export function FaqAndMapSection({ dict }: FaqAndMapSectionProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    dict.faq.items[0]?.id ?? null
  );

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const y = dict.yard;
  const s = dict.social;

  return (
    <RevealSection
      id="yard"
      className="bg-[var(--color-surface)] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left 6 Cols: 4 Collapsible 12px-Radius FAQ Accordion Items + Official Social Channels */}
          <div className="lg:col-span-6">
            <p className="text-xs font-bold tracking-wide text-[var(--color-brand-red)]">
              {dict.faq.sectionKicker}
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[var(--color-brand-black)] sm:text-3xl [text-wrap:balance]">
              {dict.faq.sectionTitle}
            </h2>

            <div className="mt-6 space-y-3">
              {dict.faq.items.map((item) => {
                const isOpen = openFaqId === item.id;
                const panelId = `faq-panel-${item.id}`;

                return (
                  <div
                    key={item.id}
                    className={`overflow-hidden rounded-[var(--radius-card)] border transition-colors duration-150 ${
                      isOpen
                        ? 'border-[var(--color-brand-black)] bg-[var(--color-surface)]'
                        : 'border-[var(--color-border)] bg-[var(--color-bg)] hover:border-[var(--color-brand-black)]'
                    }`}
                  >
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleFaq(item.id)}
                        className="btn-mechanical flex w-full min-h-[56px] items-center justify-between gap-4 rounded-[var(--radius-card)] px-5 py-4 text-left text-sm font-bold text-[var(--color-brand-black)] cursor-pointer sm:text-base focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-brand-red)]"
                      >
                        <span>{item.question}</span>
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--radius-btn)] border ${
                            isOpen
                              ? 'border-[var(--color-brand-red)] bg-[var(--color-brand-red)] text-white'
                              : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-brand-black)]'
                          }`}
                          aria-hidden="true"
                        >
                          {isOpen ? (
                            <Minus className="h-3.5 w-3.5" strokeWidth={2} />
                          ) : (
                            <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                          )}
                        </span>
                      </button>
                    </h3>
                    {isOpen && (
                      <div
                        id={panelId}
                        className="border-t border-[var(--color-border)] bg-[var(--color-bg)] px-5 py-4 text-sm leading-relaxed text-[var(--color-text)]"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Official Instagram & Facebook Business Cards */}
            <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div className="flex flex-col justify-between rounded-[var(--radius-card)] border border-[var(--color-brand-black)] bg-[var(--color-brand-black)] p-5 text-white">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[var(--color-brand-red)]">
                      {s.instagramLabel}
                    </span>
                    <InstagramIcon className="h-4 w-4 text-[var(--color-brand-red)] shrink-0" />
                  </div>
                  <h3 className="mt-1.5 text-base font-extrabold text-white">
                    {s.instagramTitle}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-neutral-300">
                    {s.instagramDesc}
                  </p>
                </div>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.instagramCta} (${INSTAGRAM_HANDLE})`}
                  className="btn-mechanical mt-4 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-[var(--radius-btn)] bg-[var(--color-brand-red)] px-4 py-2 text-xs font-bold text-white hover:bg-[var(--color-brand-red-dark)] whitespace-nowrap"
                >
                  <span>{s.instagramCta}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <div className="flex flex-col justify-between rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg)] p-5 text-[var(--color-brand-black)]">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-neutral-600">
                      {s.facebookLabel}
                    </span>
                    <FacebookIcon className="h-4 w-4 text-[var(--color-brand-black)] shrink-0" />
                  </div>
                  <h3 className="mt-1.5 text-base font-extrabold text-[var(--color-brand-black)]">
                    {s.facebookTitle}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-text)]">
                    {s.facebookDesc}
                  </p>
                </div>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.visitFacebook}
                  className="btn-mechanical mt-4 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-[var(--radius-btn)] border border-[var(--color-brand-black)] bg-[var(--color-surface)] px-4 py-2 text-xs font-bold text-[var(--color-brand-black)] hover:bg-[var(--color-brand-black)] hover:text-white whitespace-nowrap"
                >
                  <span>{s.facebookCta}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right 6 Cols: 16px-Radius Embedded Google Maps Yard Card */}
          <div className="lg:col-span-6">
            <p className="text-xs font-bold tracking-wide text-[var(--color-brand-red)]">
              {y.sectionKicker}
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[var(--color-brand-black)] sm:text-3xl [text-wrap:balance]">
              {y.sectionTitle}
            </h2>

            <div className="mt-6 overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg)] shadow-[0_1px_2px_rgba(13,13,13,0.04)]">
              {/* Embedded Map centered on Mashal Circle, Palanpur Road, Surat */}
              <div className="relative h-[280px] w-full border-b border-[var(--color-border)] bg-neutral-200 sm:h-[310px]">
                <iframe
                  title={y.mapTitle}
                  src={GOOGLE_MAPS_EMBED_URL}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>

              {/* Structured Yard Details */}
              <div className="p-5 sm:p-6">
                <dl className="space-y-3 text-sm">
                  <div className="rounded-[var(--radius-inner)] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3">
                    <dt className="flex items-center gap-2 text-xs font-bold text-neutral-600">
                      <MapPin className="h-3.5 w-3.5 text-[var(--color-brand-red)] shrink-0" strokeWidth={1.75} aria-hidden="true" />
                      <span>{y.addressLabel}</span>
                    </dt>
                    <dd className="mt-1 text-sm font-bold leading-relaxed text-[var(--color-brand-black)]">
                      {y.addressFull}
                    </dd>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-[var(--radius-inner)] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3">
                      <dt className="flex items-center gap-2 text-xs font-bold text-neutral-600">
                        <Clock className="h-3.5 w-3.5 text-[var(--color-brand-red)] shrink-0" strokeWidth={1.75} aria-hidden="true" />
                        <span>{y.hoursLabel}</span>
                      </dt>
                      <dd className="mt-1 text-xs font-extrabold text-[var(--color-brand-black)] tabular-nums sm:text-sm">
                        {y.hoursValue}
                      </dd>
                    </div>

                    <div className="rounded-[var(--radius-inner)] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3">
                      <dt className="flex items-center gap-2 text-xs font-bold text-neutral-600">
                        <User className="h-3.5 w-3.5 text-[var(--color-brand-black)] shrink-0" strokeWidth={1.75} aria-hidden="true" />
                        <span>{y.proprietorLabel}</span>
                      </dt>
                      <dd className="mt-1 text-xs font-bold text-[var(--color-brand-black)] sm:text-sm">
                        {dict.meta.proprietorName}
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <a
                    href={GOOGLE_MAPS_DIRECTIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-mechanical inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[var(--radius-btn)] bg-[var(--color-brand-red)] px-3.5 py-2.5 text-xs font-bold text-white hover:bg-[var(--color-brand-red-dark)] whitespace-nowrap sm:text-[13px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-black)]"
                  >
                    <Navigation className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>{y.directionsCta}</span>
                  </a>

                  <a
                    href={PHONE_TEL_HREF}
                    className="btn-mechanical inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[var(--radius-btn)] bg-[var(--color-brand-black)] px-3.5 py-2.5 text-xs font-bold text-white hover:bg-neutral-800 whitespace-nowrap tabular-nums sm:text-[13px]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[var(--color-brand-red)]" strokeWidth={1.75} aria-hidden="true" />
                    <span>{y.callCta}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
