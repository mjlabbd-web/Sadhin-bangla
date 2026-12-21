import { useEffect, useRef, useState } from 'react';
import { Check, Palette, X } from 'lucide-react';
import {
  THEMES,
  buildWhatsAppLink,
  type Language,
  type ThemeId,
} from '../data/showroomData';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FloatingControlsProps {
  lang: Language;
  theme: ThemeId;
  onThemeChange: (theme: ThemeId) => void;
}

export function FloatingControls({ lang, theme, onThemeChange }: FloatingControlsProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  const whatsAppHref = buildWhatsAppLink(
    lang === 'bn'
      ? 'আসসালামু আলাইকুম, স্বাধীন বাংলা ইলেকট্রনিক্স শো-রুম। আমি পণ্য ও কিস্তির তথ্য জানতে চাই।'
      : 'Hello Swadhin Bangla Electronics, I would like to inquire about products and installments.'
  );

  return (
    <>
      {/* Bottom-left: Compact Theme Switcher Icon */}
      <div ref={containerRef} className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40">
        {open && (
          <div
            role="menu"
            aria-label={lang === 'bn' ? 'থিম নির্বাচন করুন' : 'Choose a theme'}
            className="mb-3 w-56 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-color)] shadow-[var(--shadow-card)] p-2"
          >
            <div className="px-2.5 py-1.5 flex items-center justify-between border-b border-[var(--border-color)] mb-1">
              <span className="text-xs font-semibold text-[var(--text-primary)]">
                {lang === 'bn' ? 'থিম পরিবর্তন করুন' : 'Select Theme'}
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={lang === 'bn' ? 'বন্ধ করুন' : 'Close'}
                className="text-[var(--text-muted)] hover:text-[var(--text-primary)] p-0.5 rounded"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {THEMES.map((item) => {
              const isActive = theme === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={isActive}
                  onClick={() => {
                    onThemeChange(item.id);
                    setOpen(false);
                  }}
                  className={`w-full flex items-center justify-between gap-3 px-2.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
                      : 'text-[var(--text-primary)] hover:bg-[var(--bg-studio)]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className="w-5 h-5 rounded-full border border-black/15 relative overflow-hidden shrink-0"
                      style={{
                        background: `linear-gradient(135deg, ${item.swatchBg} 50%, ${item.swatchAccent} 50%)`,
                      }}
                      aria-hidden="true"
                    />
                    <span>{lang === 'bn' ? item.nameBn : item.nameEn}</span>
                  </span>
                  {isActive && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        )}

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={lang === 'bn' ? 'থিম পরিবর্তন করুন' : 'Change theme'}
          title={lang === 'bn' ? 'থিম পরিবর্তন করুন' : 'Change theme'}
          className="w-12 h-12 rounded-full bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] shadow-[var(--shadow-float)] inline-flex items-center justify-center hover:scale-105 active:scale-95 transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--accent)]"
        >
          <Palette className="w-5 h-5 text-[var(--accent-text)]" aria-hidden="true" />
        </button>
      </div>

      {/* Bottom-right: Direct WhatsApp Icon Button */}
      <a
        href={whatsAppHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={
          lang === 'bn'
            ? 'হোয়াটসঅ্যাপে যোগাযোগ করুন (+880 1789-988433)'
            : 'Chat on WhatsApp (+880 1789-988433)'
        }
        title="WhatsApp: +880 1789-988433"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-[#25D366] hover:bg-[#1FB858] text-white shadow-[0_10px_28px_rgba(37,211,102,0.42)] inline-flex items-center justify-center hover:scale-105 active:scale-95 transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#25D366]"
      >
        <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7" />
      </a>
    </>
  );
}
