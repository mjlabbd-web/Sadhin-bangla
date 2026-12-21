import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CatalogSection } from './components/CatalogSection';
import { InstallmentCalculator } from './components/InstallmentCalculator';
import { ShowroomSection } from './components/ShowroomSection';
import { Footer } from './components/Footer';
import { FloatingControls } from './components/FloatingControls';
import type { Language, ShowroomProduct, ThemeId } from './data/showroomData';

const VALID_THEMES: ThemeId[] = ['pearl', 'midnight', 'emerald'];

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('sbe_lang');
      return saved === 'en' ? 'en' : 'bn';
    } catch {
      return 'bn';
    }
  });

  const [theme, setTheme] = useState<ThemeId>(() => {
    try {
      const saved = localStorage.getItem('sbe_theme') as ThemeId | null;
      return saved && VALID_THEMES.includes(saved) ? saved : 'pearl';
    } catch {
      return 'pearl';
    }
  });

  const [emiPrice, setEmiPrice] = useState(38500);
  const [emiDownPayment, setEmiDownPayment] = useState(1000);
  const [emiLabelPair, setEmiLabelPair] = useState<{ bn: string; en: string }>({
    bn: 'টেম্পার্ড গ্লাস ডোর ফ্রিজ',
    en: 'Tempered Glass Door Refrigerator',
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('sbe_lang', lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('sbe_theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const handleSelectForCalculator = (product: ShowroomProduct) => {
    setEmiPrice(product.price);
    setEmiDownPayment(product.minDownPayment);
    setEmiLabelPair({ bn: product.nameBn, en: product.nameEn });
    const el = document.getElementById('installment');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-200">
      <Header lang={lang} />
      <main className="flex-1">
        <HeroSection lang={lang} />
        <CatalogSection lang={lang} onSelectForCalculator={handleSelectForCalculator} />
        <InstallmentCalculator
          lang={lang}
          price={emiPrice}
          downPayment={emiDownPayment}
          productLabel={lang === 'bn' ? emiLabelPair.bn : emiLabelPair.en}
          onPriceChange={setEmiPrice}
          onDownPaymentChange={setEmiDownPayment}
          onProductLabelChange={setEmiLabelPair}
        />
        <ShowroomSection lang={lang} />
      </main>
      <Footer
        lang={lang}
        theme={theme}
        onLanguageChange={setLang}
        onThemeChange={setTheme}
      />
      <FloatingControls lang={lang} theme={theme} onThemeChange={setTheme} />
    </div>
  );
}
