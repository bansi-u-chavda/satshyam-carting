import { useEffect, useState } from 'react';
import { Clock, MapPin, Phone } from 'lucide-react';
import type { Language, TranslationDictionary } from '../i18n/types';
import {
  FACEBOOK_URL,
  INSTAGRAM_URL,
  PHONE_TEL_HREF,
} from '../utils/inquiry';
import { BrandLogo } from './BrandLogo';
import { FacebookIcon, InstagramIcon } from './SocialIcons';

interface HeaderProps {
  lang: Language;
  dict: TranslationDictionary;
  onLanguageChange: (nextLang: Language) => void;
}

export function Header({ lang, dict, onLanguageChange }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Skip link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-[var(--radius-btn)] focus:bg-[var(--color-brand-black)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {dict.nav.skipToContent}
      </a>

      {/* Non-sticky Top Utility Strip (#0D0D0D) — scrolls away so mobile sticky height stays strictly <= 15% */}
      <div id="top" className="bg-[var(--color-brand-black)] text-white border-b border-neutral-800">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2 text-xs sm:px-6">
          <div className="flex items-center gap-4 min-w-0">
            <span className="inline-flex items-center gap-1.5 text-neutral-200 whitespace-nowrap shrink-0">
              <Clock className="h-3.5 w-3.5 text-[var(--color-brand-red)] shrink-0" aria-hidden="true" />
              <span>{dict.meta.hoursShort}</span>
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-neutral-300 truncate">
              <MapPin className="h-3.5 w-3.5 text-[var(--color-brand-red)] shrink-0" aria-hidden="true" />
              <span className="truncate">{dict.meta.locationShort}</span>
            </span>
          </div>

          <div className="flex items-center gap-3.5 shrink-0">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={dict.social.followOnInstagram}
              className="hidden sm:inline-flex items-center justify-center rounded-[var(--radius-inner)] text-neutral-300 hover:text-[var(--color-brand-red)] transition-colors duration-150"
            >
              <InstagramIcon className="h-3.5 w-3.5" />
            </a>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={dict.social.visitFacebook}
              className="hidden sm:inline-flex items-center justify-center rounded-[var(--radius-inner)] text-neutral-300 hover:text-[var(--color-brand-red)] transition-colors duration-150"
            >
              <FacebookIcon className="h-3.5 w-3.5" />
            </a>
            <span className="hidden sm:inline text-neutral-700" aria-hidden="true">
              |
            </span>
            <a
              href={PHONE_TEL_HREF}
              className="inline-flex items-center gap-1.5 font-semibold tracking-wide text-white hover:text-neutral-200 whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="h-3.5 w-3.5 text-[var(--color-brand-red)] shrink-0" aria-hidden="true" />
              <span>{dict.meta.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Curved Header (backdrop-blur-md bg-white/95) with scroll-triggered 14px bottom curve & 8px language toggle */}
      <header
        data-scrolled={isScrolled ? 'true' : 'false'}
        className={`sticky top-0 z-30 h-14 sm:h-16 bg-white/95 backdrop-blur-md border-b border-[var(--color-border)] transition-[border-radius,box-shadow] duration-150 ${
          isScrolled
            ? 'rounded-b-[var(--radius-card)] shadow-[0_4px_14px_rgba(13,13,13,0.06)]'
            : ''
        }`}
      >
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6">
          {/* Zone 1: Crisp SC Satshyam Brand Logo */}
          <a
            href="#top"
            className="inline-flex items-center shrink-0 rounded-[var(--radius-inner)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-red)]"
            aria-label={dict.meta.businessName}
          >
            <BrandLogo compact priority />
          </a>

          {/* Zone 2: Clean single-line text navigation links */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-6 text-sm font-semibold text-neutral-700"
          >
            <a
              href="#materials"
              className="whitespace-nowrap shrink-0 py-1 text-neutral-700 hover:text-[var(--color-brand-black)] border-b-2 border-transparent hover:border-[var(--color-brand-red)] transition-colors duration-150"
            >
              {dict.nav.materials}
            </a>
            <a
              href="#estimator"
              className="whitespace-nowrap shrink-0 py-1 text-neutral-700 hover:text-[var(--color-brand-black)] border-b-2 border-transparent hover:border-[var(--color-brand-red)] transition-colors duration-150"
            >
              {dict.nav.estimator}
            </a>
            <a
              href="#inquiry"
              className="whitespace-nowrap shrink-0 py-1 text-neutral-700 hover:text-[var(--color-brand-black)] border-b-2 border-transparent hover:border-[var(--color-brand-red)] transition-colors duration-150"
            >
              {dict.nav.inquiry}
            </a>
            <a
              href="#supply"
              className="whitespace-nowrap shrink-0 py-1 text-neutral-700 hover:text-[var(--color-brand-black)] border-b-2 border-transparent hover:border-[var(--color-brand-red)] transition-colors duration-150"
            >
              {dict.nav.supply}
            </a>
            <a
              href="#yard"
              className="whitespace-nowrap shrink-0 py-1 text-neutral-700 hover:text-[var(--color-brand-black)] border-b-2 border-transparent hover:border-[var(--color-brand-red)] transition-colors duration-150"
            >
              {dict.nav.yard}
            </a>
          </nav>

          {/* Zone 3: 12px-Radius Segmented Language Toggle with 10px-Radius Active Tab */}
          <div
            role="group"
            aria-label="Language selection"
            className="inline-flex items-center gap-1 rounded-[var(--radius-btn)] border border-[var(--color-border)] bg-[var(--color-bg)] p-1 shrink-0"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              aria-pressed={lang === 'en'}
              aria-label={dict.nav.switchToEn}
              className={`btn-mechanical rounded-[var(--radius-inner)] px-3.5 py-1.5 min-h-[34px] text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-black)] ${
                lang === 'en'
                  ? 'bg-[var(--color-brand-red)] text-white'
                  : 'bg-transparent text-[var(--color-brand-black)] hover:bg-[var(--color-border)]'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('gu')}
              aria-pressed={lang === 'gu'}
              aria-label={dict.nav.switchToGu}
              className={`btn-mechanical rounded-[var(--radius-inner)] px-3.5 py-1.5 min-h-[34px] text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-black)] ${
                lang === 'gu'
                  ? 'bg-[var(--color-brand-red)] text-white'
                  : 'bg-transparent text-[var(--color-brand-black)] hover:bg-[var(--color-border)]'
              }`}
            >
              ગુજરાતી
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
