import { useState } from 'react';
import { ArrowUpRight, ChevronDown, MapPin, Star } from 'lucide-react';
import {
  FAQ_ITEMS,
  SHOWROOM_LINKS,
  SHOWROOM_PILLARS,
  buildWhatsAppLink,
  type Language,
} from '../data/showroomData';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ShowroomSectionProps {
  lang: Language;
}

export function ShowroomSection({ lang }: ShowroomSectionProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* Showroom Strengths & 5.0 Star Trust Section */}
      <section id="showroom" className="py-14 sm:py-18 lg:py-24 bg-[var(--bg-canvas)] transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Left heading + Google rating summary */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <h2 className="text-[clamp(1.7rem,3vw,2.5rem)] font-bold tracking-tight text-[var(--text-primary)] leading-tight">
                {lang === 'bn'
                  ? 'কেন এলাকার গ্রাহকরা আমাদের ৫.০ স্টার রেটিং দিয়েছেন'
                  : 'Why Local Families Rate Our Showroom 5.0 Stars'}
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-3 leading-relaxed">
                {lang === 'bn'
                  ? 'স্বাধীন বাংলা ইলেকট্রনিক্স শুধু একটি দোকান নয় — দিঘিরপাড় ও কালিয়াকৈর এলাকার পরিবারগুলোর জন্য দীর্ঘমেয়াদী আস্থা ও সেবার একটি ঠিকানা।'
                  : 'Swadhin Bangla Electronics is built around lasting community trust across Dighirpar and Kaliakoir — honest guidance before you buy and reliable support after.'}
              </p>

              {/* Verified Google rating callout */}
              <div className="mt-8 bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-color)] p-6 transition-colors duration-200">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-3xl font-bold text-[var(--text-primary)] tabular-nums">
                    {lang === 'bn' ? '৫.০' : '5.0'}
                  </span>
                  <div className="flex items-center gap-0.5" aria-label={lang === 'bn' ? '৫ স্টার রেটিং' : '5 out of 5 stars'}>
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Star
                        key={star}
                        className="w-5 h-5 fill-[var(--star-color)] text-[var(--star-color)]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {lang === 'bn'
                    ? 'গুগল ম্যাপসে গ্রাহকদের আসল মতামত ও ছবি দেখুন, অথবা শোরুম ভিজিট করে আপনার অভিজ্ঞতা শেয়ার করুন।'
                    : 'Browse real visitor ratings and photos on Google Maps, or share your experience after visiting the showroom.'}
                </p>
                <a
                  href={SHOWROOM_LINKS.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-text)] hover:opacity-85 transition-opacity"
                >
                  {lang === 'bn' ? 'গুগল ম্যাপে রিভিউ দেখুন' : 'View Reviews on Google Maps'}
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right editorial pillars list */}
            <div className="lg:col-span-7 divide-y divide-[var(--border-color)] border-y border-[var(--border-color)]">
              {SHOWROOM_PILLARS.map((pillar) => (
                <div key={pillar.number} className="py-7 first:pt-6 last:pb-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
                  <div className="sm:col-span-2 font-latin text-sm font-bold text-[var(--accent-text)] tabular-nums pt-1">
                    {pillar.number}.
                  </div>
                  <div className="sm:col-span-10">
                    <h3 className="text-xl font-bold text-[var(--text-primary)] leading-snug">
                      {lang === 'bn' ? pillar.titleBn : pillar.titleEn}
                    </h3>
                    <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-2 leading-relaxed">
                      {lang === 'bn' ? pillar.descBn : pillar.descEn}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Visit Location & FAQ Section */}
      <section id="visit" className="py-14 sm:py-18 lg:py-24 bg-[var(--bg-surface)] border-t border-[var(--border-color)] transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Visit Showroom Premium Dark Band */}
          <div className="bg-[var(--banner-panel)] text-[var(--banner-panel-text)] border border-white/10 rounded-2xl p-7 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-14 lg:mb-20 shadow-[var(--shadow-card)]">
            <div className="lg:col-span-8">
              <p className="text-sm font-semibold text-[var(--banner-panel-accent)] mb-2">
                {lang === 'bn' ? 'সরাসরি শোরুমে আসুন বা যোগাযোগ করুন' : 'Visit or Message Our Showroom'}
              </p>
              <h2 className="text-[clamp(1.75rem,3vw,2.6rem)] font-bold tracking-tight leading-tight text-[var(--banner-panel-text)]">
                {lang === 'bn'
                  ? 'স্বাধীন বাংলা ইলেকট্রনিক্স শো-রুম'
                  : 'Swadhin Bangla Electronics Showroom'}
              </h2>
              <p className="text-sm sm:text-base text-[var(--banner-panel-muted)] mt-3 leading-relaxed max-w-2xl">
                {lang === 'bn'
                  ? 'দিঘিরপাড় বটতলা, পল্লী বিদ্যুৎ (চান্দুরা), কালিয়াকৈর, গাজীপুর। পণ্য, দাম বা কিস্তির তথ্যের জন্য সরাসরি হোয়াটসঅ্যাপে যোগাযোগ করুন।'
                  : 'Dighirpar Bottola, Palli Bidyut (Chandura), Kaliakoir, Gazipur. Reach out on WhatsApp anytime for stock availability, pricing, or installment terms.'}
              </p>
              <p className="mt-4 text-base sm:text-lg font-bold font-latin tabular-nums text-[var(--banner-panel-text)]">
                <a href={SHOWROOM_LINKS.telUrl} className="hover:underline">
                  {SHOWROOM_LINKS.phoneDisplay}
                </a>
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              <a
                href={buildWhatsAppLink(
                  lang === 'bn'
                    ? 'আসসালামু আলাইকুম, স্বাধীন বাংলা ইলেকট্রনিক্স শো-রুম। আমি যোগাযোগ করতে চাই।'
                    : 'Hello Swadhin Bangla Electronics, I would like to connect regarding your products.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 text-sm sm:text-base font-semibold text-white bg-[#25D366] hover:bg-[#1FB858] rounded-xl transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                {lang === 'bn' ? 'হোয়াটসঅ্যাপে মেসেজ' : 'Message on WhatsApp'}
              </a>

              <a
                href={SHOWROOM_LINKS.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 text-sm sm:text-base font-semibold text-[var(--accent-contrast)] bg-[var(--accent)] hover:bg-[var(--accent-hover)] rounded-xl transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                {lang === 'bn' ? 'গুগল ম্যাপ ডিরেকশন' : 'Google Maps Directions'}
              </a>

              <a
                href={SHOWROOM_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 text-sm sm:text-base font-semibold text-white bg-white/10 border border-white/20 rounded-xl hover:bg-white/15 transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                {lang === 'bn' ? 'ফেসবুক পেজ' : 'Facebook Page'}
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-[clamp(1.6rem,2.6vw,2.1rem)] font-bold tracking-tight text-[var(--text-primary)]">
                {lang === 'bn' ? 'সাধারণ জিজ্ঞাসা' : 'Frequently Asked Questions'}
              </h2>
            </div>

            <div className="divide-y divide-[var(--border-color)] border-y border-[var(--border-color)]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.qEn}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)]"
                    >
                      <span className="text-base sm:text-lg font-semibold text-[var(--text-primary)] leading-snug">
                        {lang === 'bn' ? item.qBn : item.qEn}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[var(--text-muted)] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[var(--accent-text)]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-5 pr-8 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                        {lang === 'bn' ? item.aBn : item.aEn}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
