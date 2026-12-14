import { useState } from 'react';
import { ArrowDownRight, PhoneCall } from 'lucide-react';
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
    <section className="relative bg-[var(--color-bg)] border-b border-[var(--color-border)]">
      {/* Desktop-only wider container for the hero image banner */}
      <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 sm:pt-8 lg:max-w-[1380px] lg:px-6 lg:pt-8">
        {/* Dominant Wide Hero Image Banner with High-Contrast Directional Scrim */}
        <div
          data-testid="hero-banner"
          className="relative flex min-h-[460px] flex-col justify-end overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-brand-black)] bg-[var(--color-brand-black)] sm:min-h-[520px] lg:min-h-[600px] lg:justify-center"
        >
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
              className="absolute inset-0 h-full w-full object-cover object-[68%_center]"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-[var(--color-brand-black)]" />
          )}

          {/* Measured Editorial Scrim: protects left text legibility while letting the wide yard photo shine */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/92 via-black/70 to-black/25 lg:bg-gradient-to-r lg:from-black/90 lg:via-black/62 lg:to-black/10"
          />

          {/* Foreground Copy & Primary Actions positioned cleanly on the left side */}
          <div className="relative z-10 w-full p-6 sm:p-10 lg:px-12 lg:py-14">
            <div className="max-w-xl">
              <LiveStatusBadge dict={dict} variant="overlay" />

              <h1
                className="mt-5 font-extrabold tracking-tight text-white leading-[1.12] [text-wrap:balance]"
                style={{ fontSize: 'clamp(1.95rem, 3.8vw, 3.25rem)' }}
              >
                {dict.hero.headline}
              </h1>

              <p className="mt-4 text-base leading-relaxed text-neutral-200 sm:text-lg">
                {dict.hero.subheadline}
              </p>

              {/* Two Crisp 8px-Radius Tactile CTAs */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#inquiry"
                  className="btn-mechanical inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[var(--radius-btn)] bg-[var(--color-brand-red)] px-6 py-3 text-sm font-bold text-white hover:bg-[var(--color-brand-red-dark)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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
                  className="btn-mechanical inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[var(--radius-btn)] bg-white px-5 py-3 text-sm font-bold text-[var(--color-brand-black)] hover:bg-neutral-100 whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-red)]"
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
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-6 sm:px-6 sm:pb-8 lg:pb-10">

        {/* Full-Width 4-Column Key Facts Strip (Clean single surface, hairline dividers) */}
        <div className="mt-6 grid grid-cols-2 overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] sm:mt-7 lg:grid-cols-4">
          <div className="border-b border-r border-[var(--color-border)] px-5 py-4 lg:border-b-0">
            <div className="text-lg font-extrabold text-[var(--color-brand-black)] tabular-nums sm:text-xl">
              {dict.hero.statYearsValue}
            </div>
            <div className="mt-0.5 text-xs font-medium text-neutral-600">
              {dict.hero.statYearsLabel}
            </div>
          </div>

          <div className="border-b border-[var(--color-border)] px-5 py-4 lg:border-b-0 lg:border-r">
            <div className="text-lg font-extrabold text-[var(--color-brand-red)] tabular-nums sm:text-xl">
              {dict.hero.statGoogleValue}
            </div>
            <div className="mt-0.5 text-xs font-medium text-neutral-600">
              {dict.hero.statGoogleLabel}
            </div>
          </div>

          <div className="border-r border-[var(--color-border)] px-5 py-4">
            <div className="text-lg font-extrabold text-[var(--color-brand-black)] sm:text-xl">
              {dict.hero.yardSpecMode}
            </div>
            <div className="mt-0.5 text-xs font-medium text-neutral-600">
              {dict.hero.kickerSupply}
            </div>
          </div>

          <div className="px-5 py-4">
            <div className="text-lg font-extrabold text-[var(--color-brand-black)] tabular-nums sm:text-xl">
              {dict.hero.statHoursValue}
            </div>
            <div className="mt-0.5 text-xs font-medium text-neutral-600">
              {dict.hero.yardSpecLocation}
            </div>
          </div>
        </div>

        {/* Simple 3-Step Ordering Guide so visitors immediately understand how dispatch works */}
        <div className="mt-6 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:mt-7 sm:p-6">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <p className="text-xs font-bold tracking-wide text-[var(--color-brand-red)]">
              {dict.process.sectionKicker}
            </p>
            <p className="text-sm font-extrabold text-[var(--color-brand-black)]">
              {dict.process.sectionTitle}
            </p>
          </div>

          <ol className="mt-4 grid grid-cols-1 gap-4 border-t border-[var(--color-border)] pt-4 md:grid-cols-3 md:gap-6">
            {dict.process.steps.map((step) => (
              <li key={step.index} className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--radius-badge)] bg-[var(--color-brand-black)] text-xs font-extrabold text-white tabular-nums">
                  {step.index}
                </span>
                <div className="min-w-0">
                  <h2 className="text-sm font-extrabold text-[var(--color-brand-black)]">
                    {step.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-neutral-600">
                    {step.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
