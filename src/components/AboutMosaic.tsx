import { Instagram, MessageCircle } from 'lucide-react';
import { BRAND } from '../data/catalog';
import { TRANSLATIONS, type Locale } from '../data/i18n';
import { buildGeneralWhatsappUrl } from '../utils/whatsapp';

interface AboutMosaicProps {
  locale: Locale;
}

const TOP_CIRCLES = [
  {
    src: '/images/hero-happy-box.jpg',
    altPt: 'Happy Box preto fosco com laço dourado',
    altEn: 'Matte black Happy Box with gold bow',
  },
  {
    src: '/images/product-breakfast-box.jpg',
    altPt: 'Cesta de café da manhã Good Morning',
    altEn: 'Good Morning breakfast gift box',
  },
  {
    src: '/images/portfolio-floral-box.jpg',
    altPt: 'Happy Box com flores naturais frescas',
    altEn: 'Floral Happy Box with fresh roses',
  },
];

const BOTTOM_CIRCLES = [
  {
    src: '/images/product-gift-cake.jpg',
    altPt: 'Bolo presenteável com laço de poá',
    altEn: 'Giftable cake with polka-dot bow',
  },
  {
    src: '/images/product-box-roca.jpg',
    altPt: 'Box da Roça com girassol e broa',
    altEn: 'Rustic Box da Roça with sunflowers',
  },
];

export function AboutMosaic({ locale }: AboutMosaicProps) {
  const t = TRANSLATIONS[locale];

  return (
    <section id="sobre" className="bg-white py-16 text-[#181411] sm:py-20 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        {/* Top group: 2 columns on mobile, 3 columns on desktop */}
        <div className="grid grid-cols-2 items-center gap-4 sm:gap-8 lg:grid-cols-3 lg:gap-10">
          {TOP_CIRCLES.map((photo, idx) => (
            <div
              key={photo.src}
              className={`mx-auto aspect-square w-full max-w-[260px] overflow-hidden rounded-full border-4 border-[#F3E9DF] shadow-[0_18px_40px_rgba(24,20,17,0.1)] ${
                idx === 2 ? 'hidden lg:block' : ''
              }`}
            >
              <img
                src={photo.src}
                alt={locale === 'pt' ? photo.altPt : photo.altEn}
                loading="lazy"
                width={520}
                height={520}
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          ))}
        </div>

        {/* Center row: on mobile contact sits cleanly BETWEEN the two 2-column circular groups (estrutura-portfolio rule) */}
        <div className="my-9 grid items-center gap-8 lg:my-10 lg:grid-cols-[1fr_minmax(0,520px)_1fr] lg:gap-10">
          <div className="mx-auto hidden aspect-square w-full max-w-[250px] overflow-hidden rounded-full border-4 border-[#F3E9DF] shadow-[0_18px_40px_rgba(24,20,17,0.1)] lg:block">
            <img
              src={BOTTOM_CIRCLES[0].src}
              alt={locale === 'pt' ? BOTTOM_CIRCLES[0].altPt : BOTTOM_CIRCLES[0].altEn}
              loading="lazy"
              width={500}
              height={500}
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>

          <div className="mx-auto max-w-[540px] rounded-3xl border border-[#CFA658]/30 bg-[#FAF6F0] px-6 py-9 text-center shadow-[0_14px_36px_rgba(24,20,17,0.06)] sm:px-9">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#A8422E]">
              {t.about.eyebrow}
            </p>
            <blockquote className="mt-4 font-serif text-[clamp(1.45rem,2.6vw,2rem)] italic leading-[1.35] text-[#181411]">
              {t.about.quote}
            </blockquote>
            <p className="mt-4 text-[14.5px] leading-[1.7] text-[#5A5149]">{t.about.body}</p>

            <div className="mx-auto my-6 h-px w-20 bg-[#CFA658]/55" />

            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#181411]">
              {t.about.signature}
            </p>
            <p className="mt-1 text-[12.5px] text-[#5A5149]">{t.about.location}</p>

            <div className="mt-6 flex flex-col items-stretch justify-center gap-2.5 sm:flex-row sm:items-center">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#181411]/20 bg-white px-5 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#181411] transition-colors hover:border-[#CFA658] hover:bg-[#F3E9DF]"
              >
                <Instagram className="h-4 w-4 text-[#A8422E]" />
                {BRAND.handle}
              </a>
              <a
                href={buildGeneralWhatsappUrl(locale)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#181411] px-5 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#DFBA71] transition-colors hover:bg-[#CFA658] hover:text-[#0E0C0A]"
              >
                <MessageCircle className="h-4 w-4" />
                {BRAND.whatsappDisplay}
              </a>
            </div>
          </div>

          <div className="mx-auto hidden aspect-square w-full max-w-[250px] overflow-hidden rounded-full border-4 border-[#F3E9DF] shadow-[0_18px_40px_rgba(24,20,17,0.1)] lg:block">
            <img
              src={BOTTOM_CIRCLES[1].src}
              alt={locale === 'pt' ? BOTTOM_CIRCLES[1].altPt : BOTTOM_CIRCLES[1].altEn}
              loading="lazy"
              width={500}
              height={500}
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
        </div>

        {/* Bottom 2-column circular pair strictly for mobile & tablet */}
        <div className="grid grid-cols-2 items-center gap-4 sm:gap-8 lg:hidden">
          {BOTTOM_CIRCLES.map((photo) => (
            <div
              key={photo.src}
              className="mx-auto aspect-square w-full max-w-[220px] overflow-hidden rounded-full border-4 border-[#F3E9DF] shadow-[0_16px_34px_rgba(24,20,17,0.1)]"
            >
              <img
                src={photo.src}
                alt={locale === 'pt' ? photo.altPt : photo.altEn}
                loading="lazy"
                width={440}
                height={440}
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
