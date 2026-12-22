import { useEffect, useState } from 'react';
import { PRODUCTS, type PortfolioItem, type ProductCategory, type ProductItem } from './data/catalog';
import { TRANSLATIONS, type Locale } from './data/i18n';
import type { BagItem } from './utils/whatsapp';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductShowcase } from './components/ProductShowcase';
import { EditorialBand } from './components/EditorialBand';
import { Differentials } from './components/Differentials';
import { PortfolioGallery } from './components/PortfolioGallery';
import { AboutMosaic } from './components/AboutMosaic';
import { SocialProof } from './components/SocialProof';
import { FaqSection } from './components/FaqSection';
import { OrderForm } from './components/OrderForm';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { MenuModal } from './components/MenuModal';
import { OrderDrawer } from './components/OrderDrawer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export function App() {
  const [locale, setLocale] = useState<Locale>('pt');
  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [bagItems, setBagItems] = useState<BagItem[]>([]);
  const [selectedReference, setSelectedReference] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('happyBox');

  // Keep document title, lang attribute, and meta description synced with locale switcher
  useEffect(() => {
    const t = TRANSLATIONS[locale];
    document.documentElement.lang = locale === 'pt' ? 'pt-BR' : 'en';
    document.title = t.meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t.meta.description);
  }, [locale]);

  const openProductById = (productId: string) => {
    const found = PRODUCTS.find((p) => p.id === productId);
    if (found) setActiveProduct(found);
  };

  const handleAddToBag = (item: BagItem) => {
    setBagItems((prev) => [...prev, item]);
    setBagOpen(true);
  };

  const handleRemoveItem = (uid: string) => {
    setBagItems((prev) => prev.filter((item) => item.uid !== uid));
  };

  const handleSendToForm = (referenceText: string, category?: ProductCategory) => {
    setSelectedReference(referenceText);
    if (category) setSelectedCategory(category);
    const el = document.getElementById('contato');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => {
      const refInput = document.getElementById('order-reference');
      if (refInput instanceof HTMLInputElement) {
        refInput.focus({ preventScroll: true });
      }
    }, 550);
  };

  const handleChoosePortfolioRef = (item: PortfolioItem) => {
    handleSendToForm(`${item.title[locale]} (${item.priceNote[locale]})`, item.category);
  };

  return (
    <div className="min-h-screen bg-[#0E0C0A] text-[#FAF6F0]">
      <a
        href="#vitrine"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#CFA658] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-[#0E0C0A]"
      >
        {locale === 'pt' ? 'Pular para o conteúdo' : 'Skip to content'}
      </a>

      <Header
        locale={locale}
        onLocaleChange={setLocale}
        bagCount={bagItems.length}
        onOpenBag={() => setBagOpen(true)}
        onOpenMenuModal={() => setMenuOpen(true)}
      />

      <main>
        <Hero locale={locale} onSelectProduct={openProductById} />

        <ProductShowcase
          locale={locale}
          onCustomizeProduct={setActiveProduct}
          onSendToForm={(ref, cat) => handleSendToForm(ref, cat)}
          onOpenMenuModal={() => setMenuOpen(true)}
        />

        <EditorialBand locale={locale} />

        <Differentials
          locale={locale}
          onInquire={(refText) => handleSendToForm(refText, 'happyBox')}
        />

        <PortfolioGallery locale={locale} onChooseReference={handleChoosePortfolioRef} />

        <AboutMosaic locale={locale} />

        <SocialProof locale={locale} />

        <FaqSection locale={locale} />

        <OrderForm
          locale={locale}
          selectedReference={selectedReference}
          selectedCategory={selectedCategory}
          onReferenceChange={setSelectedReference}
          onCategoryChange={setSelectedCategory}
        />
      </main>

      <Footer locale={locale} onLocaleChange={setLocale} />

      <FloatingWhatsApp locale={locale} />

      <ProductModal
        product={activeProduct}
        locale={locale}
        onClose={() => setActiveProduct(null)}
        onAddToBag={handleAddToBag}
      />

      <MenuModal open={menuOpen} locale={locale} onClose={() => setMenuOpen(false)} />

      <OrderDrawer
        open={bagOpen}
        locale={locale}
        items={bagItems}
        onClose={() => setBagOpen(false)}
        onRemoveItem={handleRemoveItem}
        onClear={() => setBagItems([])}
      />
    </div>
  );
}

export default App;
