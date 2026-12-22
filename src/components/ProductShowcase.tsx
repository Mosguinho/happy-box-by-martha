import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play, Sparkles } from 'lucide-react';
import { PRODUCTS, type ProductItem } from '../data/catalog';
import { TRANSLATIONS, type Locale } from '../data/i18n';

interface ProductShowcaseProps {
  locale: Locale;
  onCustomizeProduct: (product: ProductItem) => void;
  onSendToForm: (referenceText: string, category: ProductItem['category']) => void;
  onOpenMenuModal: () => void;
}

export function ProductShowcase({
  locale,
  onCustomizeProduct,
  onSendToForm,
  onOpenMenuModal,
}: ProductShowcaseProps) {
  const t = TRANSLATIONS[locale];
  const scrollRef = useRef<HTMLDivElement>(null);
  const [autoPlaying, setAutoPlaying] = useState(false);

  useEffect(() => {
    if (!autoPlaying) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setAutoPlaying(false);
      return;
    }

    const timer = window.setInterval(() => {
      const el = scrollRef.current;
      if (!el) return;
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (el.scrollLeft >= maxScroll - 8) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        el.scrollBy({ left: 320, behavior: 'smooth' });
      }
    }, 3600);

    return () => window.clearInterval(timer);
  }, [autoPlaying]);

  const scrollByCard = (dir: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <section id="vitrine" className="relative bg-[#FAF6F0] py-20 text-[#181411] sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        {/* Centered section header echoing Celia Cakes */}
        <div className="mx-auto max-w-[700px] text-center">
          <p className="inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.22em] text-[#A8422E]">
            <Sparkles className="h-3.5 w-3.5 text-[#C85A42]" />
            {t.showcase.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2.35rem,4.5vw,3.9rem)] font-medium leading-[1.06] text-[#181411]">
            {t.showcase.title}
          </h2>
          <div className="mx-auto mt-3 h-[2px] w-20 rounded-full bg-gradient-to-r from-transparent via-[#CFA658] to-transparent" />
          <p className="mt-4 text-[15px] leading-[1.7] text-[#5A5149] sm:text-[16px]">
            {t.showcase.subtitle}
          </p>
        </div>

        {/* Manual & explicit motion controls */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setAutoPlaying((v) => !v)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#181411]/20 bg-white px-4 text-[11px] font-bold uppercase tracking-[0.15em] text-[#181411] transition-colors hover:border-[#CFA658] hover:bg-[#F3E9DF] cursor-pointer"
          >
            {autoPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {autoPlaying ? t.showcase.pause : t.showcase.play}
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label={t.showcase.scrollPrev}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#181411]/20 bg-white text-[#181411] transition-colors hover:border-[#CFA658] hover:bg-[#F3E9DF] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label={t.showcase.scrollNext}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#181411]/20 bg-white text-[#181411] transition-colors hover:border-[#CFA658] hover:bg-[#F3E9DF] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Vertical arch/capsule conveyor strip with mobile snap showing 1 card + peek of next and subtle right fade cue on desktop */}
        <div className="relative mt-8">
          <div
            ref={scrollRef}
            className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-6 pt-2 sm:mx-0 sm:px-0 sm:pr-10 lg:gap-6"
          >
            {PRODUCTS.map((product) => (
              <article
                key={product.id}
                className="group flex w-[84vw] max-w-[320px] shrink-0 snap-start flex-col overflow-hidden rounded-t-[160px] rounded-b-[28px] border border-[#181411]/10 bg-white p-3.5 shadow-[0_14px_38px_rgba(24,20,17,0.07)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#CFA658]/60 hover:shadow-[0_22px_48px_rgba(24,20,17,0.12)] sm:w-[300px] lg:w-[320px]"
              >
                <button
                  type="button"
                  onClick={() => onCustomizeProduct(product)}
                  className="relative aspect-[4/4.3] w-full overflow-hidden rounded-t-[146px] rounded-b-[20px] bg-[#F3E9DF] text-left cursor-pointer"
                >
                  <img
                    src={product.image}
                    alt={product.name[locale]}
                    loading="lazy"
                    width={640}
                    height={688}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span className="absolute left-1/2 top-4 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#FAF6F0]/45 bg-[#0E0C0A]/78 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#DFBA71] backdrop-blur-sm">
                    {product.badge[locale]}
                  </span>
                </button>

                <div className="flex flex-1 flex-col px-2.5 pb-2 pt-5 text-center">
                  <h3 className="font-serif text-[25px] font-semibold leading-[1.12] text-[#181411]">
                    {product.name[locale]}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[13.5px] leading-[1.6] text-[#5A5149]">
                    {product.shortDesc[locale]}
                  </p>

                  <div className="mt-4 border-t border-[#181411]/10 pt-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A8422E]">
                      {product.startingPrice !== null
                        ? product.id === 'kit-festa'
                          ? locale === 'pt'
                            ? 'Valor divulgado'
                            : 'Published price'
                          : t.showcase.priceFrom
                        : t.showcase.priceConsult}
                    </p>
                    <p className="font-serif text-[28px] font-semibold leading-tight text-[#181411]">
                      {product.priceDisplay[locale]}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => onCustomizeProduct(product)}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full bg-[#181411] px-4 text-[11px] font-bold uppercase tracking-[0.15em] text-[#FAF6F0] transition-colors hover:bg-[#CFA658] hover:text-[#0E0C0A] cursor-pointer"
                    >
                      <span>{t.showcase.customizeBtn}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onSendToForm(
                          `${product.name[locale]} (${product.priceDisplay[locale]})`,
                          product.category
                        )
                      }
                      className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-[#181411]/15 px-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5A5149] transition-colors hover:border-[#CFA658] hover:text-[#181411] cursor-pointer"
                    >
                      {t.showcase.formBtn}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          {/* Soft right-edge fade indicating horizontal scroll continuation on larger screens */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#FAF6F0] via-[#FAF6F0]/70 to-transparent"
          />
        </div>

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={onOpenMenuModal}
            className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-[#181411]/25 bg-[#F3E9DF] px-7 text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#181411] transition-colors hover:border-[#CFA658] hover:bg-[#CFA658] cursor-pointer"
          >
            {t.showcase.fullMenuBtn}
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
