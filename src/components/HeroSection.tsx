import { useState } from 'react';
import { ArrowUpRight, MapPin, Star, Store } from 'lucide-react';
import { SHOWROOM_LINKS, buildWhatsAppLink, type Language } from '../data/showroomData';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeroSectionProps {
  lang: Language;
}

export function HeroSection({ lang }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  const heroWhatsAppUrl = buildWhatsAppLink(
    lang === 'bn'
      ? 'আসসালামু আলাইকুম, স্বাধীন বাংলা ইলেকট্রনিক্স শো-রুম। আমি পণ্য ও কিস্তির অফার সম্পর্কে জানতে চাই।'
      : 'Hello Swadhin Bangla Electronics, I would like to ask about available products and installment offers.'
  );

  return (
    <section id="top" className="bg-[var(--bg-canvas)] pt-4 pb-10 sm:pt-6 sm:pb-12 lg:pt-8 lg:pb-14 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Grand Full-Width Showcase Banner (identical premium banner system on both PC & mobile) */}
        <div className="relative w-full min-h-[460px] sm:min-h-[520px] lg:min-h-[600px] rounded-2xl overflow-hidden bg-[#0B1220] border border-[var(--border-color)] shadow-[var(--shadow-card)] flex flex-col justify-end">
          {/* Background real showroom photo */}
          {!imgError ? (
            <img
              src={SHOWROOM_LINKS.storefrontImage}
              alt={
                lang === 'bn'
                  ? 'স্বাধীন বাংলা ইলেকট্রনিক্স শো-রুম, দিঘিরপাড়, কালিয়াকৈর, গাজীপুর'
                  : 'Swadhin Bangla Electronics Showroom exterior in Dighirpar, Kaliakoir, Gazipur'
              }
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="absolute inset-0 w-full h-full object-cover object-center sm:object-[68%_45%] scale-[1.01]"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#0B1220] flex items-center justify-center">
              <Store className="w-20 h-20 text-white/15" aria-hidden="true" />
            </div>
          )}

          {/* Measured directional scrim ensuring WCAG AA readability on BOTH desktop and mobile */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/62 to-black/20 lg:bg-gradient-to-r lg:from-black/90 lg:via-black/64 lg:to-black/18"
          />

          {/* Banner content */}
          <div className="relative z-10 w-full px-5 py-7 sm:px-10 sm:py-12 lg:px-14 lg:py-16 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <div className="max-w-2xl text-white">
              {/* Clean unboxed rating & location line */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-white/90 mb-4">
                <span className="inline-flex items-center gap-1.5 font-semibold text-white tabular-nums">
                  <Star className="w-4 h-4 fill-[#FBBF24] text-[#FBBF24]" aria-hidden="true" />
                  {lang === 'bn' ? '৫.০ গুগল রেটিং' : '5.0 Google Rating'}
                </span>
                <span aria-hidden="true" className="text-white/45">·</span>
                <span>{lang === 'bn' ? 'দিঘিরপাড় বটতলা, কালিয়াকৈর, গাজীপুর' : 'Dighirpar Bottola, Kaliakoir, Gazipur'}</span>
              </div>

              <h1 className="text-[clamp(1.85rem,4.4vw,3.65rem)] font-bold leading-[1.12] tracking-tight text-white mb-4">
                {lang === 'bn'
                  ? 'স্বাধীন বাংলা ইলেকট্রনিক্স — সহজ কিস্তিতে বিশ্বস্ত শোরুম'
                  : 'Swadhin Bangla Electronics — Flagship Showroom on Easy EMI'}
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-white/85 leading-relaxed max-w-xl mb-7">
                {lang === 'bn'
                  ? 'অফিসিয়াল realme, vivo ও Infinix স্মার্টফোন, টেম্পার্ড গ্লাস ফ্রিজ, স্মার্ট LED টিভি এবং হোম অ্যাপ্লায়েন্স — মাত্র ১,০০০ টাকা জমা দিয়ে সহজ কিস্তিতে।'
                  : 'Official realme, vivo & Infinix smartphones, glass-door refrigerators, Smart LED TVs, and home appliances — installment plans starting from just ৳1,000.'}
              </p>

              {/* Primary action buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={heroWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 sm:px-6 sm:py-3.5 text-sm sm:text-base font-semibold text-white bg-[#25D366] hover:bg-[#1FB858] rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-black focus-visible:ring-[#25D366]"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  {lang === 'bn' ? 'হোয়াটসঅ্যাপে যোগাযোগ' : 'Chat on WhatsApp'}
                </a>

                <a
                  href={SHOWROOM_LINKS.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 sm:px-6 sm:py-3.5 text-sm sm:text-base font-semibold text-[#0F172A] bg-white hover:bg-[#F1F5F9] rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-black focus-visible:ring-white"
                >
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  {lang === 'bn' ? 'গুগল ম্যাপে দেখুন' : 'Get Directions'}
                </a>

                <a
                  href={SHOWROOM_LINKS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-3 sm:py-3.5 text-sm sm:text-base font-semibold text-white bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/25 rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-black focus-visible:ring-white"
                >
                  {lang === 'bn' ? 'ফেসবুক পেজ' : 'Facebook'}
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Subtle glass brands readout on right (always neat on mobile & desktop) */}
            <div className="lg:text-right border-t lg:border-t-0 lg:border-l border-white/20 pt-4 lg:pt-0 lg:pl-8 shrink-0">
              <p className="text-xs text-white/70 mb-1.5">
                {lang === 'bn' ? 'অফিসিয়াল ও জনপ্রিয় ব্র্যান্ড' : 'Featured Showroom Brands'}
              </p>
              <div className="flex flex-wrap lg:justify-end items-center gap-x-5 gap-y-1 font-latin text-base sm:text-lg font-bold tracking-tight text-white">
                <span>realme</span>
                <span>vivo</span>
                <span>Infinix</span>
              </div>
              <p className="text-xs text-white/80 mt-2 font-latin tabular-nums">
                {SHOWROOM_LINKS.phoneDisplay}
              </p>
            </div>
          </div>
        </div>

        {/* Full-width 4-column premium trust strip directly below banner */}
        <div className="mt-5 grid grid-cols-2 lg:grid-cols-4 bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-color)] overflow-hidden divide-x divide-y lg:divide-y-0 divide-[var(--border-color)] transition-colors duration-200">
          <div className="p-5 sm:p-6">
            <p className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tabular-nums">
              {lang === 'bn' ? '৫.০ / ৫' : '5.0 / 5'}
            </p>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
              {lang === 'bn' ? 'গুগল গ্রাহক রেটিং' : 'Google customer rating'}
            </p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="text-2xl sm:text-3xl font-bold text-[var(--accent-text)] tabular-nums">
              {lang === 'bn' ? '৳১,০০০' : '৳1,000'}
            </p>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
              {lang === 'bn' ? 'সর্বনিম্ন জমার কিস্তি অফার*' : 'Min. installment deposit*'}
            </p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tabular-nums">
              {lang === 'bn' ? '৩+ ব্র্যান্ড' : '3+ Brands'}
            </p>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1 font-latin">
              realme · vivo · Infinix
            </p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tabular-nums">
              {lang === 'bn' ? '১৬ ডিসেম্বর' : 'Dec 16'}
            </p>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
              {lang === 'bn' ? 'বার্ষিক লটারী ও পুরস্কার অনুষ্ঠান' : 'Annual Victory Day draw'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
