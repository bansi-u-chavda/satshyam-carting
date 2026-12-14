import type { TranslationDictionary } from '../i18n/types';
import {
  FACEBOOK_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PHONE_TEL_HREF,
} from '../utils/inquiry';
import { BrandLogo } from './BrandLogo';
import { FacebookIcon, InstagramIcon } from './SocialIcons';

interface FooterProps {
  dict: TranslationDictionary;
}

export function Footer({ dict }: FooterProps) {
  return (
    <footer className="bg-[var(--color-brand-black)] text-white pb-24 md:pb-10">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Brand Plate & Summary */}
          <div className="md:col-span-4">
            <div className="inline-block rounded-[var(--radius-btn)] bg-white px-2.5 py-1.5">
              <BrandLogo compact />
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-300">
              {dict.footer.tagline}
            </p>
            <p className="mt-3 text-xs text-neutral-400">
              {dict.meta.proprietorLabel}:{' '}
              <span className="font-semibold text-neutral-200">
                {dict.meta.proprietorName}
              </span>
            </p>
          </div>

          {/* Quick Section Links */}
          <div className="md:col-span-2">
            <h2 className="text-xs font-bold tracking-wide text-neutral-400">
              {dict.footer.quickLinksTitle}
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="#materials" className="text-neutral-200 hover:text-white">
                  {dict.nav.materials}
                </a>
              </li>
              <li>
                <a href="#inquiry" className="text-neutral-200 hover:text-white">
                  {dict.nav.inquiry}
                </a>
              </li>
              <li>
                <a href="#estimator" className="text-neutral-200 hover:text-white">
                  {dict.nav.estimator}
                </a>
              </li>
              <li>
                <a href="#supply" className="text-neutral-200 hover:text-white">
                  {dict.nav.supply}
                </a>
              </li>
              <li>
                <a href="#yard" className="text-neutral-200 hover:text-white">
                  {dict.nav.yard}
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Yard Contact */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-bold tracking-wide text-neutral-400">
              {dict.footer.contactTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-300">
              {dict.yard.addressFull}
            </p>
            <p className="mt-2 text-xs font-semibold text-neutral-400">
              {dict.footer.hoursNote}
            </p>
            <a
              href={PHONE_TEL_HREF}
              className="mt-3 inline-block text-base font-extrabold text-white hover:text-[var(--color-brand-red)] tabular-nums"
            >
              {dict.meta.phoneDisplay}
            </a>
          </div>

          {/* Official Social Business Channels */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-bold tracking-wide text-neutral-400">
              {dict.footer.socialTitle}
            </h2>
            <div className="mt-3 flex flex-col gap-2.5">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={dict.social.followOnInstagram}
                className="btn-mechanical inline-flex min-h-[42px] items-center gap-2.5 rounded-[var(--radius-btn)] border border-neutral-800 bg-neutral-950 px-3.5 py-2 text-xs font-bold text-white hover:border-[var(--color-brand-red)] hover:text-[var(--color-brand-red)]"
              >
                <InstagramIcon className="h-4 w-4 text-[var(--color-brand-red)] shrink-0" />
                <span className="truncate">{INSTAGRAM_HANDLE}</span>
              </a>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={dict.social.visitFacebook}
                className="btn-mechanical inline-flex min-h-[42px] items-center gap-2.5 rounded-[var(--radius-btn)] border border-neutral-800 bg-neutral-950 px-3.5 py-2 text-xs font-bold text-white hover:border-white"
              >
                <FacebookIcon className="h-4 w-4 text-neutral-300 shrink-0" />
                <span className="truncate">{dict.social.facebookTitle}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-neutral-800 pt-6 text-xs text-neutral-400">
          © {new Date().getFullYear()} {dict.footer.copyright}
        </div>
      </div>
    </footer>
  );
}
