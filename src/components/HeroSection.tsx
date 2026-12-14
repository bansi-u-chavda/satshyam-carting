import { useState } from 'react';
import { ArrowDownRight, PhoneCall, Truck } from 'lucide-react';
import type { TranslationDictionary } from '../i18n/types';
import { PHONE_TEL_HREF } from '../utils/inquiry';
import { LiveStatusBadge } from './LiveStatusBadge';

interface HeroSectionProps {
  dict: TranslationDictionary;
}

const HERO_YARD_WEBP = `${import.meta.env.BASE_URL}images/hero_materials_yard_1797233643133.webp`;

export function HeroSection({ dict }: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section className="relative bg-[var(--color-bg)] bg-brick-grid border-b border-[var(--color-border)]">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:py-14">
        {/* Split Hero Grid: Left Value Proposition + Right 16px Showcase Card */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column (7 cols): Live IST Status Badge, Bilingual SEO H1 & Two 12px Tactile CTAs */}
          <div className="flex flex-col justify-between rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[0_1px_2px_rgba(13,13,13,0.04)] sm:p-8 lg:col-span-7 lg:p-10">
            <div>
              <LiveStatusBadge dict={dict} />

              <h1
                className="mt-5 font-extrabold tracking-tight text-[var(--color-brand-black)] leading-[1.1] [text-wrap:balance]"
                style={{ fontSize: 'clamp(1.95rem, 3.5vw, 3.1rem)' }}
              >
                {dict.hero.headline}
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--color-text)] sm:text-lg">
                {dict.hero.subheadline}
              </p>
            </div>

            {/* Two 12px-Radius Solid Tactile CTAs (#E61E14 Primary + #0D0D0D Call) */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#inquiry"
                className="btn-mechanical inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[var(--radius-btn)] bg-[var(--color-brand-red)] px-6 py-3 text-sm font-bold text-white hover:bg-[var(--color-brand-red-dark)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-black)]"
              >
                <span>{dict.hero.primaryCta}</span>
                <ArrowDownRight
                  className="h-4 w-4 shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>

              <a
                href={PHONE_TEL_HREF}
                className="btn-mechanical inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[var(--radius-btn)] bg-[var(--color-brand-black)] px-5 py-3 text-sm font-bold text-white hover:bg-neutral-800 whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-red)]"
              >
                <PhoneCall
                  className="h-4 w-4 shrink-0 text-[var(--color-brand-red)]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{dict.hero.secondaryCta}</span>
              </a>
            </div>
          </div>

          {/* Right Column (5 cols): 16px-Radius Showcase Card with LCP WebP Yard Photo + Trust Metrics */}
          <div className="flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-brand-black)] text-white shadow-[0_1px_2px_rgba(13,13,13,0.06)] lg:col-span-5">
            <div className="relative flex-1 bg-neutral-900 aspect-[16/10] lg:aspect-auto lg:min-h-[260px]">
              {!imgFailed ? (
                <img
                  src={HERO_YARD_WEBP}
                  alt={dict.hero.yardPhotoAlt}
                  width={1200}
                  height={670}
                  decoding="async"
                  fetchPriority="high"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[var(--color-brand-black)] p-8 text-center text-white">
                  <div className="grid grid-cols-3 gap-1.5 mb-3" aria-hidden="true">
                    <span className="h-3.5 w-7 rounded-[3px] bg-[var(--color-brand-red)]" />
                    <span className="h-3.5 w-7 rounded-[3px] bg-[var(--color-brand-red)]" />
                    <span className="h-3.5 w-4 rounded-[3px] bg-neutral-600" />
                    <span className="h-3.5 w-7 rounded-[3px] bg-white" />
                    <span className="h-3.5 w-7 rounded-[3px] bg-[var(--color-brand-red)]" />
                    <span className="h-3.5 w-4 rounded-[3px] bg-[var(--color-brand-red)]" />
                  </div>
                  <p className="text-sm font-bold">{dict.meta.businessName}</p>
                </div>
              )}
            </div>

            {/* Showcase Card Trust Panel: 10+ Years, 5.0★ Google & Bulk/Retail Dispatch */}
            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-neutral-800 text-xs font-bold text-neutral-200">
                <span className="inline-flex items-center gap-1.5">
                  <Truck className="h-3.5 w-3.5 text-[var(--color-brand-red)] shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>{dict.hero.yardSpecLocation}</span>
                </span>
                <span className="text-neutral-300 tabular-nums">{dict.meta.hoursShort}</span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2.5">
                <div className="rounded-[var(--radius-inner)] border border-neutral-800 bg-neutral-950 px-3 py-2.5">
                  <div className="text-sm sm:text-base font-extrabold text-white tabular-nums leading-tight">
                    {dict.hero.statYearsValue}
                  </div>
                  <div className="mt-1 text-[11px] font-medium text-neutral-400 leading-snug">
                    {dict.hero.statYearsLabel}
                  </div>
                </div>

                <div className="rounded-[var(--radius-inner)] border border-neutral-800 bg-neutral-950 px-3 py-2.5">
                  <div className="text-sm sm:text-base font-extrabold text-[var(--color-brand-red)] tabular-nums leading-tight">
                    {dict.hero.statGoogleValue}
                  </div>
                  <div className="mt-1 text-[11px] font-medium text-neutral-400 leading-snug">
                    {dict.hero.statGoogleLabel}
                  </div>
                </div>

                <div className="rounded-[var(--radius-inner)] border border-neutral-800 bg-neutral-950 px-3 py-2.5">
                  <div className="text-sm sm:text-base font-extrabold text-white leading-tight">
                    {dict.hero.yardSpecMode}
                  </div>
                  <div className="mt-1 text-[11px] font-medium text-neutral-400 leading-snug">
                    {dict.hero.kickerSupply}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
