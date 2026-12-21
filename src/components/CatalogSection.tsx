import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Search, X } from 'lucide-react';
import {
  CATEGORIES,
  SHOWROOM_LINKS,
  SHOWROOM_PRODUCTS,
  buildWhatsAppLink,
  formatBDT,
  type Language,
  type ProductCategory,
  type ShowroomProduct,
} from '../data/showroomData';
import { ProductVisual } from './ProductVisual';
import { WhatsAppIcon } from './WhatsAppIcon';

interface CatalogSectionProps {
  lang: Language;
  onSelectForCalculator: (product: ShowroomProduct) => void;
}

export function CatalogSection({ lang, onSelectForCalculator }: CatalogSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const [query, setQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<ShowroomProduct | null>(null);

  useEffect(() => {
    if (!selectedProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProduct(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProduct]);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SHOWROOM_PRODUCTS.filter((item) => {
      const matchesCat = activeCategory === 'all' || item.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.brand.toLowerCase().includes(q) ||
        item.nameBn.toLowerCase().includes(q) ||
        item.nameEn.toLowerCase().includes(q) ||
        item.specsBn.toLowerCase().includes(q) ||
        item.specsEn.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, query]);

  return (
    <section id="products" className="py-14 sm:py-18 lg:py-24 bg-[var(--bg-canvas)] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-9">
          <div className="max-w-2xl">
            <h2 className="text-[clamp(1.7rem,3vw,2.5rem)] font-bold tracking-tight text-[var(--text-primary)] leading-tight">
              {lang === 'bn' ? 'জনপ্রিয় পণ্য ও কালেকশন' : 'Popular Products & Categories'}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-2.5 leading-relaxed">
              {lang === 'bn'
                ? 'দেখানো মূল্যগুলো আনুমানিক রেফারেন্স। বর্তমান বাজারদর, মডেল স্টক ও উৎসবের ছাড় জানতে শোরুমে আসুন বা হোয়াটসঅ্যাপে মেসেজ করুন।'
                : 'Prices shown are indicative estimates. Visit the showroom or message us on WhatsApp for live stock pricing and offers.'}
            </p>
          </div>

          {/* Search input */}
          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={lang === 'bn' ? 'ব্র্যান্ড বা পণ্য খুঁজুন...' : 'Search brand or product...'}
              aria-label={lang === 'bn' ? 'পণ্য খুঁজুন' : 'Search products'}
              className="w-full h-11 pl-10 pr-9 text-sm bg-[var(--bg-surface)] border border-[var(--border-color)] rounded-xl text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:border-[var(--accent)] transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={lang === 'bn' ? 'সার্চ মুছুন' : 'Clear search'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Interactive category tabs */}
        <div className="flex overflow-x-auto pb-2 mb-8 gap-1.5 border-b border-[var(--border-color)]">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2.5 text-sm font-semibold rounded-t-xl whitespace-nowrap shrink-0 transition-colors border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                  isActive
                    ? 'text-[var(--accent-text)] border-[var(--accent)] bg-[var(--bg-surface)]'
                    : 'text-[var(--text-secondary)] border-transparent hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)]/60'
                }`}
              >
                {lang === 'bn' ? cat.labelBn : cat.labelEn}
              </button>
            );
          })}
        </div>

        {/* Uniform 3-column grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-color)] overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-card)]"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProduct(product)}
                  className="w-full text-left flex flex-col flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)]"
                >
                  <ProductVisual
                    src={product.image}
                    alt={lang === 'bn' ? product.imageAltBn : product.imageAltEn}
                    brand={product.brand}
                  />

                  <div className="p-5 sm:p-6 flex flex-col flex-1">
                    {/* Clean unboxed metadata */}
                    <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] mb-2">
                      <span className="font-latin font-semibold text-[var(--text-secondary)]">{product.brand}</span>
                      <span aria-hidden="true">·</span>
                      <span>{lang === 'bn' ? product.availabilityBn : product.availabilityEn}</span>
                    </div>

                    <h3 className="text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-text)] transition-colors leading-snug">
                      {lang === 'bn' ? product.nameBn : product.nameEn}
                    </h3>

                    <p className="text-sm text-[var(--text-secondary)] mt-1.5 leading-relaxed flex-1">
                      {lang === 'bn' ? product.specsBn : product.specsEn}
                    </p>

                    <div className="mt-5 pt-4 border-t border-[var(--border-color)] flex items-end justify-between gap-4">
                      <div>
                        <p className="text-xs text-[var(--text-muted)]">
                          {lang === 'bn' ? 'আনুমানিক শুরু' : 'Indicative from'}
                        </p>
                        <p className="text-lg font-bold text-[var(--text-primary)] tabular-nums">
                          {formatBDT(product.price, lang)}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent-text)] whitespace-nowrap shrink-0">
                        {lang === 'bn' ? 'বিস্তারিত' : 'Details'}
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-color)] py-16 px-6 text-center">
            <p className="text-base font-semibold text-[var(--text-primary)]">
              {lang === 'bn' ? 'কোনো পণ্য পাওয়া যায়নি' : 'No matching products found'}
            </p>
            <p className="text-sm text-[var(--text-secondary)] mt-1.5 mb-5">
              {lang === 'bn' ? 'অন্য কীওয়ার্ড বা বিভাগ নির্বাচন করে চেষ্টা করুন।' : 'Try clearing your search or choosing another category.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveCategory('all');
              }}
              className="px-4 py-2 text-sm font-semibold text-[var(--accent-text)] bg-[var(--accent-soft)] rounded-lg hover:opacity-90 transition-opacity"
            >
              {lang === 'bn' ? 'সব পণ্য দেখুন' : 'Reset filters'}
            </button>
          </div>
        )}
      </div>

      {/* Product Detail Slide-Over Drawer */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-drawer-title"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="relative w-full max-w-md bg-[var(--bg-surface)] text-[var(--text-primary)] h-full overflow-y-auto shadow-2xl flex flex-col border-l border-[var(--border-color)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[var(--bg-surface)] border-b border-[var(--border-color)]">
              <span className="font-latin text-sm font-semibold text-[var(--text-secondary)]">{selectedProduct.brand}</span>
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label={lang === 'bn' ? 'বন্ধ করুন' : 'Close drawer'}
                className="w-10 h-10 rounded-lg inline-flex items-center justify-center text-[var(--text-secondary)] hover:bg-[var(--bg-studio)] hover:text-[var(--text-primary)] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <ProductVisual
              src={selectedProduct.image}
              alt={lang === 'bn' ? selectedProduct.imageAltBn : selectedProduct.imageAltEn}
              brand={selectedProduct.brand}
            />

            <div className="p-6 flex-1 flex flex-col">
              <div className="text-xs text-[var(--text-muted)] mb-1.5">
                {lang === 'bn' ? selectedProduct.availabilityBn : selectedProduct.availabilityEn}
                <span className="mx-2" aria-hidden="true">·</span>
                {lang === 'bn'
                  ? `সর্বনিম্ন জমা ${formatBDT(selectedProduct.minDownPayment, lang)}`
                  : `Min. deposit ${formatBDT(selectedProduct.minDownPayment, lang)}`}
              </div>

              <h3 id="product-drawer-title" className="text-2xl font-bold text-[var(--text-primary)] leading-snug">
                {lang === 'bn' ? selectedProduct.nameBn : selectedProduct.nameEn}
              </h3>

              <p className="text-2xl font-bold text-[var(--accent-text)] mt-3 tabular-nums">
                {formatBDT(selectedProduct.price, lang)}
                <span className="text-xs font-normal text-[var(--text-muted)] ml-2">
                  {lang === 'bn' ? '(আনুমানিক মূল্য)' : '(indicative estimate)'}
                </span>
              </p>

              <p className="text-sm text-[var(--text-secondary)] mt-3 leading-relaxed">
                {lang === 'bn' ? selectedProduct.specsBn : selectedProduct.specsEn}
              </p>

              <div className="mt-6 pt-5 border-t border-[var(--border-color)]">
                <h4 className="text-sm font-semibold text-[var(--text-primary)] mb-3">
                  {lang === 'bn' ? 'প্রধান বৈশিষ্ট্য ও সুবিধা' : 'Key Highlights'}
                </h4>
                <ul className="space-y-2.5">
                  {(lang === 'bn' ? selectedProduct.highlightsBn : selectedProduct.highlightsEn).map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                      <Check className="w-4 h-4 text-[var(--accent-text)] mt-1 shrink-0" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto pt-8 space-y-2.5">
                <a
                  href={buildWhatsAppLink(
                    lang === 'bn'
                      ? `আসসালামু আলাইকুম, আমি "${selectedProduct.nameBn}" (${formatBDT(selectedProduct.price, 'bn')}) এর বর্তমান দাম ও কিস্তির শর্ত জানতে চাই।`
                      : `Hello Swadhin Bangla Electronics, I would like to ask about live price & installment terms for "${selectedProduct.nameEn}" (${formatBDT(selectedProduct.price, 'en')}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 text-sm font-semibold text-white bg-[#25D366] hover:bg-[#1FB858] rounded-xl transition-colors inline-flex items-center justify-center gap-2"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  {lang === 'bn' ? 'হোয়াটসঅ্যাপে অর্ডার ও দাম জানুন' : 'Ask Price on WhatsApp'}
                </a>

                <button
                  type="button"
                  onClick={() => {
                    onSelectForCalculator(selectedProduct);
                    setSelectedProduct(null);
                  }}
                  className="w-full py-3.5 px-4 text-sm font-semibold text-[var(--accent-contrast)] bg-[var(--accent)] rounded-xl hover:bg-[var(--accent-hover)] transition-colors"
                >
                  {lang === 'bn' ? 'এই পণ্যের কিস্তি হিসাব করুন' : 'Calculate Installment Plan'}
                </button>

                <a
                  href={SHOWROOM_LINKS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 text-sm font-semibold text-[var(--text-primary)] bg-[var(--bg-surface-alt)] border border-[var(--border-color)] rounded-xl hover:border-[var(--border-strong)] transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  {lang === 'bn' ? 'ফেসবুক পেজে দেখুন' : 'View on Facebook'}
                  <ArrowUpRight className="w-4 h-4 text-[var(--text-secondary)]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
