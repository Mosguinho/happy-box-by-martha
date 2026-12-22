import { ArrowUp, Instagram, MapPin, MessageCircle } from 'lucide-react';
import { BRAND } from '../data/catalog';
import { TRANSLATIONS, type Locale } from '../data/i18n';
import { buildGeneralWhatsappUrl } from '../utils/whatsapp';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
}

export function Footer({ locale, onLocaleChange }: FooterProps) {
  const t = TRANSLATIONS[locale];

  const links = [
    { href: '#vitrine', label: t.nav.showcase },
    { href: '#diferenciais', label: t.nav.differentials },
    { href: '#portfolio', label: t.nav.portfolio },
    { href: '#sobre', label: t.nav.about },
    { href: '#faq', label: t.nav.faq },
    { href: '#contato', label: t.nav.order },
  ];

  return (
    <footer className="border-t border-[#CFA658]/20 bg-[#0E0C0A] pt-16 pb-10 text-[#FAF6F0]">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#inicio" className="inline-block">
              <BrandLogo />
            </a>
            <p className="mt-4 max-w-[380px] text-[14.5px] leading-[1.7] text-[#C7BEB4]">
              {t.footer.tagline}
            </p>
            <p className="mt-3 inline-flex items-center gap-2 text-[13px] text-[#DFBA71]">
              <MapPin className="h-4 w-4 shrink-0" />
              {t.footer.area}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#DFBA71]">
              {t.footer.navTitle}
            </p>
            <ul className="mt-4 space-y-2">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="inline-flex min-h-[36px] items-center text-[14px] text-[#C7BEB4] transition-colors hover:text-[#FAF6F0]"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#DFBA71]">
              {t.footer.contactTitle}
            </p>
            <div className="mt-4 space-y-3">
              <a
                href={buildGeneralWhatsappUrl(locale)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center gap-2.5 text-[14.5px] text-[#FAF6F0] transition-colors hover:text-[#DFBA71]"
              >
                <MessageCircle className="h-4 w-4 text-[#CFA658]" />
                {BRAND.whatsappDisplay}
              </a>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center gap-2.5 text-[14.5px] text-[#FAF6F0] transition-colors hover:text-[#DFBA71]"
              >
                <Instagram className="h-4 w-4 text-[#CFA658]" />
                {BRAND.handle}
              </a>
            </div>
            <p className="mt-4 inline-block rounded-full border border-[#CFA658]/30 bg-[#171411] px-3.5 py-1.5 text-[11.5px] text-[#DFBA71]">
              {t.footer.hoursNote}
            </p>

            <div className="mt-5 inline-flex items-center rounded-full border border-[#CFA658]/30 bg-[#171411] p-0.5 text-[11px] font-semibold tracking-[0.1em]">
              <button
                type="button"
                onClick={() => onLocaleChange('pt')}
                className={`min-h-[34px] rounded-full px-3 transition-colors cursor-pointer ${
                  locale === 'pt' ? 'bg-[#CFA658] text-[#0E0C0A]' : 'text-[#C7BEB4]'
                }`}
              >
                PT-BR
              </button>
              <button
                type="button"
                onClick={() => onLocaleChange('en')}
                className={`min-h-[34px] rounded-full px-3 transition-colors cursor-pointer ${
                  locale === 'en' ? 'bg-[#CFA658] text-[#0E0C0A]' : 'text-[#C7BEB4]'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-[#CFA658]/15 pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-[12.5px] text-[#A89E93]">{t.footer.rights}</p>
          <a
            href="#inicio"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#CFA658]/40 bg-[#171411] px-5 text-[11px] font-bold uppercase tracking-[0.15em] text-[#DFBA71] transition-colors hover:bg-[#CFA658] hover:text-[#0E0C0A]"
          >
            {t.footer.backToTop}
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
