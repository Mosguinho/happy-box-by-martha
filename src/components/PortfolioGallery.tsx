import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Instagram, Maximize2, X } from 'lucide-react';
import { BRAND, PORTFOLIO_ITEMS, type PortfolioItem, type ProductCategory } from '../data/catalog';
import { TRANSLATIONS, type Locale } from '../data/i18n';

interface PortfolioGalleryProps {
  locale: Locale;
  onChooseReference: (item: PortfolioItem) => void;
}

type FilterKey = 'all' | ProductCategory;

export function PortfolioGallery({ locale, onChooseReference }: PortfolioGalleryProps) {
  const t = TRANSLATIONS[locale];
  const [filter, setFilter] = useState<FilterKey>('all');
  const [selected, setSelected] = useState<PortfolioItem | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const filters: { key: FilterKey; label: string }[] = [
    { key: 'all', label: t.portfolio.filters.all },
    { key: 'happyBox', label: t.portfolio.filters.happyBox },
    { key: 'loveBox', label: t.portfolio.filters.loveBox },
    { key: 'breakfast', label: t.portfolio.filters.breakfast },
    { key: 'partyKit', label: t.portfolio.filters.partyKit },
  ];

  const visibleItems =
    filter === 'all' ? PORTFOLIO_ITEMS : PORTFOLIO_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelected(null);
        triggerRef.current?.focus();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selected]);

  const closeLightbox = () => {
    setSelected(null);
    triggerRef.current?.focus();
  };

  return (
    <section id="portfolio" className="bg-[#FAF6F0] py-20 text-[#181411] sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[740px] text-center">
          <p className="text-[11.5px] font-bold uppercase tracking-[0.22em] text-[#A8422E]">
            {t.portfolio.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2.25rem,4.4vw,3.75rem)] font-medium leading-[1.06] text-[#181411]">
            {t.portfolio.title}
          </h2>
          <p className="mt-4 text-[15px] leading-[1.7] text-[#5A5149]">{t.portfolio.subtitle}</p>
        </div>

        {/* Category filters */}
        <div
          role="tablist"
          aria-label="Filtros do portfólio"
          className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
        >
          {filters.map((f) => {
            const active = filter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f.key)}
                className={`min-h-[44px] rounded-full border px-5 text-[11.5px] font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                  active
                    ? 'border-[#181411] bg-[#181411] text-[#DFBA71]'
                    : 'border-[#181411]/15 bg-white text-[#5A5149] hover:border-[#CFA658] hover:text-[#181411]'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Editorial responsive grid */}
        <div className="mt-11 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#181411]/10 bg-white shadow-[0_12px_30px_rgba(24,20,17,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#CFA658]/60"
            >
              <button
                type="button"
                onClick={(e) => {
                  triggerRef.current = e.currentTarget;
                  setSelected(item);
                }}
                className="relative aspect-[4/3.6] w-full overflow-hidden bg-[#F3E9DF] text-left cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.title[locale]}
                  loading="lazy"
                  width={640}
                  height={576}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="sr-only">
                  {t.portfolio.viewDetails}: {item.title[locale]}
                </span>
                <span className="absolute left-3.5 top-3.5 rounded-full bg-[#0E0C0A]/78 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-[#DFBA71] backdrop-blur-sm">
                  {item.tag[locale]}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute bottom-3.5 right-3.5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF6F0]/90 text-[#181411] opacity-90 transition-transform duration-300 group-hover:scale-105"
                >
                  <Maximize2 className="h-4 w-4" />
                </span>
              </button>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-serif text-[23px] font-semibold leading-[1.15] text-[#181411]">
                    {item.title[locale]}
                  </h3>
                  <span className="shrink-0 whitespace-nowrap rounded-full bg-[#F3E9DF] px-2.5 py-1 text-[10.5px] font-semibold text-[#6F4F17]">
                    {item.priceNote[locale]}
                  </span>
                </div>
                <p className="mt-2.5 flex-1 text-[13.5px] leading-[1.6] text-[#5A5149]">
                  {item.description[locale]}
                </p>

                <div className="mt-5 flex items-center gap-2 border-t border-[#181411]/10 pt-4">
                  <button
                    type="button"
                    onClick={() => onChooseReference(item)}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-full bg-[#181411] px-4 text-[11px] font-bold uppercase tracking-[0.14em] text-[#FAF6F0] transition-colors hover:bg-[#CFA658] hover:text-[#0E0C0A] cursor-pointer"
                  >
                    {t.portfolio.chooseRef}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                  <a
                    href={item.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t.portfolio.openInstagram}: ${item.title[locale]}`}
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#181411]/15 text-[#181411] transition-colors hover:border-[#CFA658] hover:bg-[#F3E9DF]"
                  >
                    <Instagram className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <div className="fixed inset-0 bg-[#0E0C0A]/82 backdrop-blur-sm" onClick={closeLightbox} />
          <div className="relative z-10 grid max-h-[92vh] w-full max-w-[920px] overflow-y-auto rounded-3xl border border-[#CFA658]/30 bg-[#141210] text-[#FAF6F0] shadow-2xl md:grid-cols-2">
            <button
              type="button"
              onClick={closeLightbox}
              aria-label={t.portfolio.closeLightbox}
              className="absolute right-4 top-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#CFA658]/40 bg-[#0E0C0A]/85 text-[#FAF6F0] transition-colors hover:bg-[#CFA658] hover:text-[#0E0C0A] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="bg-[#0E0C0A]">
              <img
                src={selected.image}
                alt={selected.title[locale]}
                className="h-full max-h-[420px] w-full object-cover md:max-h-full"
              />
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-8">
              <span className="inline-flex w-fit rounded-full border border-[#CFA658]/40 bg-[#CFA658]/10 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#DFBA71]">
                {selected.tag[locale]} · {selected.priceNote[locale]}
              </span>
              <h3 id="lightbox-title" className="mt-4 font-serif text-3xl font-medium text-[#FAF6F0]">
                {selected.title[locale]}
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.7] text-[#C7BEB4]">
                {selected.description[locale]}
              </p>
              <p className="mt-4 text-[12px] text-[#A89E93]">
                {t.portfolio.creditNote}{' '}
                <a
                  href={selected.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#DFBA71] underline underline-offset-4 hover:text-[#FAF6F0]"
                >
                  {BRAND.handle}
                </a>
                .
              </p>

              <div className="mt-7 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onChooseReference(selected);
                    setSelected(null);
                  }}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#CFA658] px-6 text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#0E0C0A] transition-colors hover:bg-[#DFBA71] cursor-pointer"
                >
                  {t.portfolio.chooseRef}
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <a
                  href={selected.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#CFA658]/40 px-6 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#FAF6F0] transition-colors hover:bg-[#CFA658]/10"
                >
                  <Instagram className="h-4 w-4" />
                  {t.portfolio.openInstagram}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
