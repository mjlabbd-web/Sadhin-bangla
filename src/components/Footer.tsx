import { ArrowUpRight, Check } from 'lucide-react';
import {
  SHOWROOM_LINKS,
  THEMES,
  buildWhatsAppLink,
  type Language,
  type ThemeId,
} from '../data/showroomData';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  lang: Language;
  theme: ThemeId;
  onLanguageChange: (lang: Language) => void;
  onThemeChange: (theme: ThemeId) => void;
}

export function Footer({ lang, theme, onLanguageChange, onThemeChange }: FooterProps) {
  return (
    <footer className="bg-[var(--bg-canvas)] border-t border-[var(--border-color)] transition-colors duration-200 pb-20 sm:pb-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 lg:pt-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[var(--border-color)]">
          <div className="md:col-span-5">
            <p className="text-xl font-bold text-[var(--text-primary)]">
              {lang === 'bn' ? 'স্বাধীন বাংলা ইলেকট্রনিক্স শো-রুম' : 'Swadhin Bangla Electronics'}
            </p>
            <p className="text-sm text-[var(--text-secondary)] mt-2.5 leading-relaxed max-w-sm">
              {lang === 'bn'
                ? 'দিঘিরপাড় বটতলা, পল্লী বিদ্যুৎ (চান্দুরা), কালিয়াকৈর, গাজীপুর। স্মার্টফোন, ফ্রিজ, স্মার্ট টিভি ও হোম অ্যাপ্লায়েন্সের বিশ্বস্ত ঠিকানা।'
                : 'Dighirpar Bottola, Palli Bidyut (Chandura), Kaliakoir, Gazipur. Your trusted local showroom for smartphones, refrigerators, TVs, and appliances.'}
            </p>
            <p className="mt-3 text-sm font-semibold font-latin tabular-nums text-[var(--text-primary)]">
              <a href={SHOWROOM_LINKS.telUrl} className="hover:text-[var(--accent-text)] transition-colors">
                {SHOWROOM_LINKS.phoneDisplay}
              </a>
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-sm font-semibold text-[var(--text-primary)] mb-3">
              {lang === 'bn' ? 'দ্রুত লিংক' : 'Quick Links'}
            </p>
            <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
              <li>
                <a href="#products" className="hover:text-[var(--text-primary)] transition-colors">
                  {lang === 'bn' ? 'পণ্যসমূহ' : 'Products'}
                </a>
              </li>
              <li>
                <a href="#installment" className="hover:text-[var(--text-primary)] transition-colors">
                  {lang === 'bn' ? 'কিস্তি হিসাব' : 'Installment Estimator'}
                </a>
              </li>
              <li>
                <a href="#showroom" className="hover:text-[var(--text-primary)] transition-colors">
                  {lang === 'bn' ? 'আমাদের শোরুম' : 'Our Showroom'}
                </a>
              </li>
              <li>
                <a href="#visit" className="hover:text-[var(--text-primary)] transition-colors">
                  {lang === 'bn' ? 'ঠিকানা ও জিজ্ঞাসা' : 'Location & FAQ'}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-sm font-semibold text-[var(--text-primary)] mb-3">
              {lang === 'bn' ? 'অনলাইন যোগাযোগ' : 'Connect Online'}
            </p>
            <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
              <li>
                <a
                  href={buildWhatsAppLink(
                    lang === 'bn'
                      ? 'আসসালামু আলাইকুম, স্বাধীন বাংলা ইলেকট্রনিক্স শো-রুম।'
                      : 'Hello Swadhin Bangla Electronics.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#16A34A] transition-colors font-medium"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                  <span>{lang === 'bn' ? 'হোয়াটসঅ্যাপ:' : 'WhatsApp:'}</span>
                  <span className="font-latin tabular-nums">{SHOWROOM_LINKS.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={SHOWROOM_LINKS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[var(--accent-text)] transition-colors"
                >
                  {lang === 'bn' ? 'অফিসিয়াল ফেসবুক পেজ' : 'Official Facebook Page'}
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SHOWROOM_LINKS.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[var(--accent-text)] transition-colors"
                >
                  {lang === 'bn' ? 'গুগল ম্যাপ লোকেশন ও রিভিউ' : 'Google Maps & Reviews'}
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar: Copyright + 3 Premium Themes selector + Language switch */}
        <div className="pt-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 text-xs text-[var(--text-muted)]">
          <p>
            © {new Date().getFullYear()}{' '}
            {lang === 'bn' ? 'স্বাধীন বাংলা ইলেকট্রনিক্স শো-রুম' : 'Swadhin Bangla Electronics Showroom'}.{' '}
            {lang === 'bn' ? 'সর্বস্বত্ব সংরক্ষিত।' : 'All rights reserved.'}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            {/* Inline 3 Premium Theme selector */}
            <div
              className="flex items-center gap-1.5 p-1 bg-[var(--bg-surface)] border border-[var(--border-color)] rounded-xl"
              role="group"
              aria-label={lang === 'bn' ? 'থিম পরিবর্তন করুন' : 'Switch theme'}
            >
              {THEMES.map((item) => {
                const isActive = theme === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onThemeChange(item.id)}
                    aria-pressed={isActive}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                      isActive
                        ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full border border-black/15 inline-flex items-center justify-center shrink-0"
                      style={{ backgroundColor: item.swatchAccent }}
                      aria-hidden="true"
                    >
                      {isActive && <Check className="w-2 h-2 text-white" strokeWidth={3} />}
                    </span>
                    <span>{lang === 'bn' ? item.nameBn : item.nameEn}</span>
                  </button>
                );
              })}
            </div>

            {/* Language switcher */}
            <div
              className="flex items-center gap-1 p-1 bg-[var(--bg-surface)] border border-[var(--border-color)] rounded-xl"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => onLanguageChange('bn')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  lang === 'bn'
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                বাংলা
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap font-latin ${
                  lang === 'en'
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                English
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
