import { useEffect, useRef, useState } from 'react';
import { Instagram, Menu, ShoppingBag, X } from 'lucide-react';
import { BRAND } from '../data/catalog';
import { TRANSLATIONS, type Locale } from '../data/i18n';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  bagCount: number;
  onOpenBag: () => void;
  onOpenMenuModal: () => void;
}

const SECTION_IDS = ['inicio', 'vitrine', 'diferenciais', 'portfolio', 'sobre', 'faq', 'contato'];

export function Header({
  locale,
  onLocaleChange,
  bagCount,
  onOpenBag,
  onOpenMenuModal,
}: HeaderProps) {
  const t = TRANSLATIONS[locale];
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Deterministic scrollspy independent of section height (handles tall grids like #portfolio)
  useEffect(() => {
    const updateActive = () => {
      const marker = window.innerHeight * 0.36;
      let current = 'inicio';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= marker) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const navItems = [
    { id: 'vitrine', href: '#vitrine', label: t.nav.showcase },
    { id: 'diferenciais', href: '#diferenciais', label: t.nav.differentials },
    { id: 'portfolio', href: '#portfolio', label: t.nav.portfolio },
    { id: 'sobre', href: '#sobre', label: t.nav.about },
    { id: 'faq', href: '#faq', label: t.nav.faq },
    { id: 'contato', href: '#contato', label: t.nav.order },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-[#CFA658]/20 bg-[#0E0C0A]/92 py-3 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.45)]'
            : 'border-b border-transparent bg-gradient-to-b from-[#0E0C0A]/85 via-[#0E0C0A]/45 to-transparent py-4'
        }`}
      >
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-10">
          <a
            href="#inicio"
            className="shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-[#CFA658]"
          >
            <BrandLogo compact={scrolled} />
            <span className="sr-only">
              {locale === 'pt' ? ' — Voltar ao início' : ' — Back to top'}
            </span>
          </a>

          <nav
            aria-label={locale === 'pt' ? 'Navegação principal' : 'Primary navigation'}
            className="hidden items-center gap-6 xl:flex"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative text-[12px] font-medium uppercase tracking-[0.16em] transition-colors duration-200 ${
                    isActive ? 'text-[#DFBA71]' : 'text-[#E6DDD2] hover:text-[#DFBA71]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-1.5 left-0 right-0 h-[1.5px] rounded-full bg-[#CFA658]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* PT | EN language switcher */}
            <div
              role="group"
              aria-label={locale === 'pt' ? 'Selecionar idioma' : 'Select language'}
              className="hidden sm:inline-flex items-center rounded-full border border-[#CFA658]/30 bg-[#171411]/80 p-0.5 text-[11px] font-semibold tracking-[0.1em]"
            >
              <button
                type="button"
                onClick={() => onLocaleChange('pt')}
                aria-pressed={locale === 'pt'}
                className={`min-h-[32px] rounded-full px-2.5 transition-colors cursor-pointer ${
                  locale === 'pt'
                    ? 'bg-[#CFA658] text-[#0E0C0A]'
                    : 'text-[#C7BEB4] hover:text-[#FAF6F0]'
                }`}
              >
                PT
              </button>
              <button
                type="button"
                onClick={() => onLocaleChange('en')}
                aria-pressed={locale === 'en'}
                className={`min-h-[32px] rounded-full px-2.5 transition-colors cursor-pointer ${
                  locale === 'en'
                    ? 'bg-[#CFA658] text-[#0E0C0A]'
                    : 'text-[#C7BEB4] hover:text-[#FAF6F0]'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenMenuModal}
              className="hidden md:inline-flex min-h-[40px] items-center rounded-full border border-[#CFA658]/45 px-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FAF6F0] transition-colors hover:border-[#DFBA71] hover:bg-[#CFA658]/10 cursor-pointer"
            >
              {t.nav.menu}
            </button>

            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${BRAND.handle}`}
              className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#CFA658]/30 bg-[#171411]/80 text-[#E6DDD2] transition-colors hover:border-[#CFA658] hover:text-[#DFBA71]"
            >
              <Instagram className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={onOpenBag}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#CFA658] px-3.5 sm:px-4 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0E0C0A] transition-colors hover:bg-[#DFBA71] cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="sr-only sm:not-sr-only">{t.nav.bag}</span>
              <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#0E0C0A] px-1.5 text-[10px] font-bold text-[#DFBA71]">
                {bagCount}
              </span>
            </button>

            <button
              ref={toggleBtnRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={t.nav.openMenu}
              className="inline-flex xl:hidden h-11 w-11 items-center justify-center rounded-full border border-[#CFA658]/35 bg-[#171411]/90 text-[#FAF6F0] transition-colors hover:border-[#CFA658] cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Accessible Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-50 flex justify-end xl:hidden"
        >
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => {
              setMobileOpen(false);
              toggleBtnRef.current?.focus();
            }}
          />
          <div className="relative z-10 flex h-full w-full max-w-[330px] flex-col border-l border-[#CFA658]/25 bg-[#110E0C] px-6 py-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#CFA658]/15 pb-5">
              <BrandLogo compact />
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  toggleBtnRef.current?.focus();
                }}
                aria-label={t.nav.closeMenu}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#CFA658]/35 text-[#FAF6F0] hover:bg-[#CFA658]/10 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 flex items-center gap-2">
              <button
                type="button"
                onClick={() => onLocaleChange('pt')}
                className={`min-h-[44px] flex-1 rounded-full border text-xs font-semibold tracking-[0.12em] cursor-pointer ${
                  locale === 'pt'
                    ? 'border-[#CFA658] bg-[#CFA658] text-[#0E0C0A]'
                    : 'border-[#CFA658]/30 text-[#C7BEB4]'
                }`}
              >
                Português (BR)
              </button>
              <button
                type="button"
                onClick={() => onLocaleChange('en')}
                className={`min-h-[44px] flex-1 rounded-full border text-xs font-semibold tracking-[0.12em] cursor-pointer ${
                  locale === 'en'
                    ? 'border-[#CFA658] bg-[#CFA658] text-[#0E0C0A]'
                    : 'border-[#CFA658]/30 text-[#C7BEB4]'
                }`}
              >
                English (EN)
              </button>
            </div>

            <nav
              className="mt-6 flex flex-col gap-1"
              aria-label={locale === 'pt' ? 'Links mobile' : 'Mobile links'}
            >
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[48px] items-center justify-between border-b border-[#CFA658]/10 font-serif text-2xl text-[#FAF6F0] transition-colors hover:text-[#DFBA71]"
                >
                  {item.label}
                  <span className="text-sm text-[#CFA658]">→</span>
                </a>
              ))}
            </nav>

            <div className="mt-auto space-y-3 pt-6">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenMenuModal();
                }}
                className="flex min-h-[48px] w-full items-center justify-center rounded-full border border-[#CFA658]/50 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF6F0] cursor-pointer"
              >
                {t.nav.menu}
              </button>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#1D1916] text-xs font-semibold uppercase tracking-[0.14em] text-[#DFBA71]"
              >
                <Instagram className="h-4 w-4" />
                {BRAND.handle}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
