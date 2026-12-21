import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SHOWROOM_LINKS, type Language } from '../data/showroomData';

interface HeaderProps {
  lang: Language;
}

export function Header({ lang }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: '#products', label: lang === 'bn' ? 'পণ্যসমূহ' : 'Products' },
    { href: '#installment', label: lang === 'bn' ? 'কিস্তি হিসাব' : 'Installment' },
    { href: '#showroom', label: lang === 'bn' ? 'আমাদের শোরুম' : 'Showroom' },
    { href: '#visit', label: lang === 'bn' ? 'ঠিকানা' : 'Location' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[var(--bg-header)] backdrop-blur-md border-b border-[var(--border-color)] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="text-base sm:text-xl font-bold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded"
        >
          {lang === 'bn' ? 'স্বাধীন বাংলা ইলেকট্রনিক্স' : 'Swadhin Bangla Electronics'}
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label={lang === 'bn' ? 'প্রধান মেনু' : 'Main navigation'}
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--text-secondary)]"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="hidden md:flex items-center shrink-0">
          <a
            href={SHOWROOM_LINKS.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-[var(--accent-contrast)] bg-[var(--accent)] rounded-lg hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--accent)]"
          >
            {lang === 'bn' ? 'ম্যাপে দেখুন' : 'View on Map'}
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={lang === 'bn' ? 'মেনু খুলুন' : 'Toggle menu'}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-studio)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <div className="md:hidden border-t border-[var(--border-color)] bg-[var(--bg-surface)] px-4 py-4 space-y-1 shadow-lg">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block py-2.5 text-base font-medium text-[var(--text-primary)] border-b border-[var(--border-color)] last:border-b-0"
            >
              {item.label}
            </a>
          ))}
          <a
            href={SHOWROOM_LINKS.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-3 flex items-center justify-center w-full py-3 px-4 text-sm font-semibold text-[var(--accent-contrast)] bg-[var(--accent)] rounded-lg hover:bg-[var(--accent-hover)] transition-colors"
          >
            {lang === 'bn' ? 'গুগল ম্যাপে দেখুন' : 'Open Google Maps'}
          </a>
        </div>
      )}
    </header>
  );
}
