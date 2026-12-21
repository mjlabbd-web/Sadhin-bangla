import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import {
  SHOWROOM_LINKS,
  buildWhatsAppLink,
  formatBDT,
  formatNumber,
  type Language,
} from '../data/showroomData';
import { WhatsAppIcon } from './WhatsAppIcon';

interface InstallmentCalculatorProps {
  lang: Language;
  price: number;
  downPayment: number;
  productLabel: string;
  onPriceChange: (value: number) => void;
  onDownPaymentChange: (value: number) => void;
  onProductLabelChange: (pair: { bn: string; en: string }) => void;
}

const TENURE_OPTIONS = [3, 6, 9, 12];

const QUICK_PRESETS = [
  { labelBn: 'স্মার্টফোন', labelEn: 'Smartphone', price: 18500, deposit: 2000 },
  { labelBn: 'ফ্রিজ', labelEn: 'Refrigerator', price: 38500, deposit: 1000 },
  { labelBn: 'স্মার্ট টিভি', labelEn: 'Smart TV', price: 26500, deposit: 1000 },
  { labelBn: 'হোম অ্যাপ্লায়েন্স', labelEn: 'Appliance', price: 4500, deposit: 1000 },
];

export function InstallmentCalculator({
  lang,
  price,
  downPayment,
  productLabel,
  onPriceChange,
  onDownPaymentChange,
  onProductLabelChange,
}: InstallmentCalculatorProps) {
  const [months, setMonths] = useState(6);
  const [copied, setCopied] = useState(false);

  const maxDownPayment = Math.max(1000, Math.floor(price * 0.6));
  const safeDownPayment = Math.min(Math.max(1000, downPayment), maxDownPayment);
  const financedAmount = Math.max(0, price - safeDownPayment);
  const monthlyEstimate = financedAmount / months;

  const inquiryText =
    lang === 'bn'
      ? `আসসালামু আলাইকুম, স্বাধীন বাংলা ইলেকট্রনিক্স শো-রুম।\nআমি "${productLabel}" (আনুমানিক মূল্য: ${formatBDT(price, 'bn')}) কিস্তিতে নিতে আগ্রহী।\nপ্রাথমিক জমা: ${formatBDT(safeDownPayment, 'bn')}\nমেয়াদ: ${formatNumber(months, 'bn')} মাস\nসম্ভাব্য মাসিক কিস্তি: ${formatBDT(monthlyEstimate, 'bn')}\nদয়া করে বর্তমান স্টক, আসল মূল্য ও কিস্তির শর্তাবলী জানাবেন।`
      : `Hello Swadhin Bangla Electronics,\nI am interested in "${productLabel}" (est. price: ${formatBDT(price, 'en')}) on installment.\nInitial deposit: ${formatBDT(safeDownPayment, 'en')}\nDuration: ${months} months\nEst. monthly payment: ${formatBDT(monthlyEstimate, 'en')}\nPlease confirm live price, stock, and installment terms.`;

  const copyInquiryText = async () => {
    try {
      await navigator.clipboard.writeText(inquiryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="installment" className="py-14 sm:py-18 lg:py-24 bg-[var(--bg-surface)] border-y border-[var(--border-color)] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <h2 className="text-[clamp(1.7rem,3vw,2.5rem)] font-bold tracking-tight text-[var(--text-primary)] leading-tight">
            {lang === 'bn' ? 'সহজ কিস্তির আনুমানিক হিসাব' : 'Easy Installment Estimator'}
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-2.5 leading-relaxed">
            {lang === 'bn'
              ? 'মাত্র ১,০০০ টাকা জমা দিয়ে কিস্তি শুরুর সুবিধা। হিসাব করে সরাসরি হোয়াটসঅ্যাপে পাঠিয়ে শর্তাবলী নিশ্চিত করুন।'
              : 'Estimate your monthly installment plan starting from ৳1,000 deposit and send it straight to WhatsApp for confirmation.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Controls column */}
          <div className="lg:col-span-7 space-y-8">
            {/* Quick category preset buttons */}
            <div>
              <p className="text-sm font-semibold text-[var(--text-primary)] mb-3">
                {lang === 'bn' ? 'দ্রুত বিভাগ নির্বাচন করুন' : 'Quick category presets'}
              </p>
              <div className="flex flex-wrap gap-2">
                {QUICK_PRESETS.map((preset) => {
                  const presetLabel = lang === 'bn' ? preset.labelBn : preset.labelEn;
                  const isActive =
                    productLabel === presetLabel || (preset.price === price && preset.deposit === safeDownPayment);
                  return (
                    <button
                      key={preset.labelEn}
                      type="button"
                      onClick={() => {
                        onProductLabelChange({ bn: preset.labelBn, en: preset.labelEn });
                        onPriceChange(preset.price);
                        onDownPaymentChange(preset.deposit);
                      }}
                      className={`px-4 py-2 text-sm font-semibold rounded-xl border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                        isActive
                          ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)]'
                          : 'bg-[var(--bg-surface-alt)] text-[var(--text-secondary)] border-[var(--border-color)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      {presetLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Price slider */}
            <div>
              <div className="flex items-baseline justify-between gap-4 mb-2.5">
                <label htmlFor="emi-price-slider" className="text-sm font-semibold text-[var(--text-primary)]">
                  {lang === 'bn' ? 'পণ্যের আনুমানিক মূল্য' : 'Estimated product price'}
                </label>
                <span className="text-xl font-bold text-[var(--text-primary)] tabular-nums">
                  {formatBDT(price, lang)}
                </span>
              </div>
              <input
                id="emi-price-slider"
                type="range"
                min={3000}
                max={100000}
                step={500}
                value={price}
                onChange={(e) => {
                  const nextPrice = Number(e.target.value);
                  onPriceChange(nextPrice);
                  if (downPayment > nextPrice * 0.6) {
                    onDownPaymentChange(Math.max(1000, Math.floor((nextPrice * 0.6) / 500) * 500));
                  }
                }}
                className="emi-slider"
              />
              <div className="flex justify-between text-xs text-[var(--text-muted)] mt-2 tabular-nums">
                <span>{formatBDT(3000, lang)}</span>
                <span>{formatBDT(100000, lang)}</span>
              </div>
            </div>

            {/* Down payment slider */}
            <div>
              <div className="flex items-baseline justify-between gap-4 mb-2.5">
                <label htmlFor="emi-deposit-slider" className="text-sm font-semibold text-[var(--text-primary)]">
                  {lang === 'bn' ? 'প্রাথমিক জমা (ডাউন পেমেন্ট)' : 'Initial down payment'}
                </label>
                <span className="text-xl font-bold text-[var(--text-primary)] tabular-nums">
                  {formatBDT(safeDownPayment, lang)}
                </span>
              </div>
              <input
                id="emi-deposit-slider"
                type="range"
                min={1000}
                max={maxDownPayment}
                step={500}
                value={safeDownPayment}
                onChange={(e) => onDownPaymentChange(Number(e.target.value))}
                className="emi-slider"
              />
              <div className="flex justify-between text-xs text-[var(--text-muted)] mt-2 tabular-nums">
                <span>{formatBDT(1000, lang)}</span>
                <span>{formatBDT(maxDownPayment, lang)}</span>
              </div>
            </div>

            {/* Tenure selector */}
            <div>
              <p className="text-sm font-semibold text-[var(--text-primary)] mb-3">
                {lang === 'bn' ? 'কিস্তির মেয়াদ' : 'Installment duration'}
              </p>
              <div className="grid grid-cols-4 gap-1.5 p-1 bg-[var(--bg-studio)] rounded-xl">
                {TENURE_OPTIONS.map((t) => {
                  const isActive = months === t;
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setMonths(t)}
                      className={`py-2.5 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                        isActive
                          ? 'bg-[var(--bg-surface)] text-[var(--accent-text)] shadow-sm'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {lang === 'bn' ? `${formatNumber(t, 'bn')} মাস` : `${t} mo`}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Summary panel */}
          <div className="lg:col-span-5 bg-[var(--bg-surface-alt)] rounded-2xl border border-[var(--border-color)] p-6 sm:p-8 transition-colors duration-200">
            <p className="text-sm font-medium text-[var(--text-secondary)]">
              {lang === 'bn' ? 'সম্ভাব্য মাসিক কিস্তি' : 'Estimated monthly payment'}
            </p>
            <p className="text-[clamp(2.25rem,4vw,3rem)] font-bold text-[var(--accent-text)] tracking-tight mt-1 tabular-nums">
              {formatBDT(monthlyEstimate, lang)}
              <span className="text-base font-medium text-[var(--text-secondary)] ml-1.5">
                {lang === 'bn' ? '/ মাস' : '/ month'}
              </span>
            </p>

            {/* Proportional visual bar */}
            <div className="mt-6">
              <div className="h-2.5 w-full rounded-full overflow-hidden bg-[var(--accent-soft)] flex">
                <div
                  className="h-full bg-[var(--accent)] transition-all duration-200"
                  style={{ width: `${Math.min(100, (safeDownPayment / price) * 100)}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-[var(--text-muted)] mt-2">
                <span>{lang === 'bn' ? 'প্রাথমিক জমা' : 'Deposit'}</span>
                <span>{lang === 'bn' ? 'বাকি কিস্তির পরিমাণ' : 'Remaining balance'}</span>
              </div>
            </div>

            <dl className="mt-6 pt-5 border-t border-[var(--border-color)] space-y-3 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[var(--text-secondary)]">{lang === 'bn' ? 'নির্বাচিত পণ্য' : 'Selected item'}</dt>
                <dd className="font-semibold text-[var(--text-primary)] text-right truncate max-w-[180px]">{productLabel}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[var(--text-secondary)]">{lang === 'bn' ? 'মোট মূল্য' : 'Total price'}</dt>
                <dd className="font-semibold text-[var(--text-primary)] tabular-nums">{formatBDT(price, lang)}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[var(--text-secondary)]">{lang === 'bn' ? 'প্রাথমিক জমা' : 'Initial deposit'}</dt>
                <dd className="font-semibold text-[var(--text-primary)] tabular-nums">{formatBDT(safeDownPayment, lang)}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[var(--text-secondary)]">{lang === 'bn' ? 'বাকি পরিমাণ' : 'Financed balance'}</dt>
                <dd className="font-semibold text-[var(--text-primary)] tabular-nums">{formatBDT(financedAmount, lang)}</dd>
              </div>
            </dl>

            <div className="mt-7 space-y-2.5">
              <a
                href={buildWhatsAppLink(inquiryText)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-4 text-sm font-semibold text-white bg-[#25D366] hover:bg-[#1FB858] rounded-xl transition-colors inline-flex items-center justify-center gap-2"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                {lang === 'bn' ? 'হোয়াটসঅ্যাপে হিসাব পাঠান' : 'Send Estimate on WhatsApp'}
              </a>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={copyInquiryText}
                  className="w-full py-3 px-4 text-sm font-medium text-[var(--text-primary)] bg-[var(--bg-surface)] border border-[var(--border-color)] rounded-xl hover:border-[var(--border-strong)] transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#16A34A]" aria-hidden="true" />
                      {lang === 'bn' ? 'কপি হয়েছে!' : 'Copied!'}
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[var(--text-muted)]" aria-hidden="true" />
                      {lang === 'bn' ? 'হিসাব কপি' : 'Copy text'}
                    </>
                  )}
                </button>

                <a
                  href={SHOWROOM_LINKS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 text-sm font-medium text-[var(--text-primary)] bg-[var(--bg-surface)] border border-[var(--border-color)] rounded-xl hover:border-[var(--border-strong)] transition-colors inline-flex items-center justify-center gap-1 whitespace-nowrap"
                >
                  {lang === 'bn' ? 'ফেসবুক পেজ' : 'Facebook'}
                  <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)]" aria-hidden="true" />
                </a>
              </div>
            </div>

            <p className="text-xs text-[var(--text-muted)] mt-4 leading-relaxed">
              {lang === 'bn'
                ? '* এটি কেবল প্রাথমিক আনুমানিক হিসাব (কোনো সার্ভিস চার্জ ছাড়া)। প্রকৃত কিস্তির শর্ত, সার্ভিস চার্জ ও ডাউন পেমেন্ট পণ্যের মডেল অনুযায়ী শোরুমে নির্ধারিত হয়।'
                : '* Indicative equal split without service fees. Actual deposit, processing fee, and eligibility terms are confirmed at the showroom counter.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
