import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ChevronLeft, ChevronRight, MapPin, Sparkles, Clock } from 'lucide-react';
import { HERO_SLIDES } from '../data/catalog';
import { TRANSLATIONS, type Locale } from '../data/i18n';
import { GoldBokehCanvas } from './GoldBokehCanvas';

interface HeroProps {
  locale: Locale;
  onSelectProduct: (productId: string) => void;
}

export function Hero({ locale, onSelectProduct }: HeroProps) {
  const t = TRANSLATIONS[locale];
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  const slide = HERO_SLIDES[activeIndex];
  const total = HERO_SLIDES.length;

  const goPrev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const goNext = () => setActiveIndex((i) => (i + 1) % total);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const handleMove = (e: PointerEvent) => {
      if (!ringRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 12;
      const y = (e.clientY / window.innerHeight - 0.5) * 9;
      ringRef.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 42) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-x-clip bg-[#0E0C0A] pt-24 pb-24 sm:pt-28 lg:pb-28"
    >
      <GoldBokehCanvas />

      <div className="relative z-10 mx-auto grid w-full max-w-[1360px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-10">
        {/* Left editorial pitch */}
        <div className="order-2 flex flex-col items-start text-left lg:order-1 lg:col-span-6">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#CFA658]/35 bg-[#171411]/80 px-3.5 py-1.5 text-[11px] font-medium uppercase leading-snug tracking-[0.14em] text-[#DFBA71] backdrop-blur-sm">
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{t.hero.eyebrow}</span>
          </div>

          <h1 className="text-balance font-serif text-[clamp(2.55rem,5vw,4.95rem)] font-medium leading-[1.03] tracking-[-0.015em] text-[#FAF6F0]">
            {t.hero.titleLine1}{' '}
            <span className="block italic text-[#DFBA71]">{t.hero.titleItalic}</span>
          </h1>

          <p className="mt-6 max-w-[540px] text-[15px] leading-[1.7] text-[#C7BEB4] sm:text-[16.5px]">
            {t.hero.subtitle}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-[12px] text-[#E6DDD2]">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FAF6F0]/15 bg-[#171411]/75 px-3.5 py-1.5">
              <Sparkles className="h-3.5 w-3.5 text-[#CFA658]" aria-hidden="true" />
              {t.hero.locationBadge}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C85A42]/45 bg-[#2A1914]/75 px-3.5 py-1.5 text-[#F6DFD8]">
              <Clock className="h-3.5 w-3.5 text-[#E58E79]" aria-hidden="true" />
              {t.hero.limitedBadge}
            </span>
          </div>

          <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => onSelectProduct(slide.productId)}
              className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#CFA658] px-7 text-[12px] font-bold uppercase tracking-[0.16em] text-[#0E0C0A] shadow-[0_14px_32px_rgba(207,166,88,0.24)] transition-all hover:-translate-y-0.5 hover:bg-[#DFBA71] cursor-pointer"
            >
              <span>{t.hero.primaryCta}</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <a
              href="#vitrine"
              className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-[#CFA658]/45 px-7 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#FAF6F0] transition-colors hover:border-[#DFBA71] hover:bg-[#CFA658]/10"
            >
              {t.hero.secondaryCta}
            </a>
          </div>
        </div>

        {/* Right circular protagonist medallion with curved SVG typography */}
        <div className="order-1 flex flex-col items-center lg:order-2 lg:col-span-6">
          <div
            ref={ringRef}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative flex aspect-square w-full max-w-[290px] items-center justify-center transition-transform duration-300 ease-out sm:max-w-[400px] lg:max-w-[480px]"
          >
            {/* Outer warm aura ring */}
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-full border border-[#CFA658]/25 bg-gradient-to-br from-[#CFA658]/10 via-transparent to-[#C85A42]/10"
            />

            {/* Rotating curved typography evenly distributed along the full 2πr ≈ 1357px circle */}
            <svg
              viewBox="0 0 500 500"
              aria-hidden="true"
              className="animate-slow-spin pointer-events-none absolute inset-0 h-full w-full"
            >
              <defs>
                <path
                  id="heroCirclePath"
                  d="M 250, 250 m -216, 0 a 216,216 0 1,1 432,0 a 216,216 0 1,1 -432,0"
                />
              </defs>
              <text
                fill="#DFBA71"
                fillOpacity="0.85"
                fontSize="14.5"
                fontWeight="600"
                letterSpacing="5.2"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                <textPath href="#heroCirclePath" textLength="1352" lengthAdjust="spacing">
                  {locale === 'pt'
                    ? 'HAPPY BOX BY MARTHA • FESTA NA CAIXA • PHILADELPHIA • '
                    : 'HAPPY BOX BY MARTHA • PARTY IN A BOX • PHILADELPHIA • '}
                  {locale === 'pt'
                    ? 'HAPPY BOX BY MARTHA • FESTA NA CAIXA • PHILADELPHIA • '
                    : 'HAPPY BOX BY MARTHA • PARTY IN A BOX • PHILADELPHIA • '}
                </textPath>
              </text>
            </svg>

            {/* Floating ornament 1: top-left outside rim */}
            <div
              aria-hidden="true"
              className="hidden sm:flex absolute left-0 top-[14%] z-20 h-12 w-12 items-center justify-center rounded-full border border-[#CFA658]/50 bg-[#171411]/95 text-[#DFBA71] shadow-[0_12px_30px_rgba(0,0,0,0.55)]"
            >
              <Sparkles className="h-5 w-5" />
            </div>

            {/* Floating reference pill: positioned at top-right outside photo rim so it NEVER collides with caption */}
            <div className="hidden sm:flex absolute -right-2 top-[11%] z-20 flex-col items-center rounded-2xl border border-[#CFA658]/45 bg-[#171411]/95 px-4 py-2 text-center shadow-[0_16px_36px_rgba(0,0,0,0.6)] backdrop-blur-md">
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C7BEB4]">
                {locale === 'pt' ? 'Referência' : 'Reference'}
              </span>
              <span className="font-serif text-xl font-semibold leading-tight text-[#DFBA71]">
                {slide.priceTag[locale]}
              </span>
            </div>

            {/* Clean circular photo with zero inner clipped caption */}
            <button
              type="button"
              onClick={() => onSelectProduct(slide.productId)}
              className="group relative h-[76%] w-[76%] overflow-hidden rounded-full border-2 border-[#CFA658]/60 bg-[#171411] shadow-[0_26px_70px_rgba(0,0,0,0.72)] focus-visible:outline-2 focus-visible:outline-[#CFA658] cursor-pointer"
            >
              <img
                src={slide.image}
                alt={slide.alt[locale]}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                loading="eager"
                fetchPriority="high"
                width={640}
                height={640}
              />
              <span className="sr-only">
                {slide.title[locale]} — {t.hero.inspectHint}
              </span>
            </button>
          </div>

          {/* Caption card sits cleanly BELOW the circular ring — zero overlap on 320, 375, 768 or 1440 */}
          <button
            type="button"
            onClick={() => onSelectProduct(slide.productId)}
            className="mt-3 flex flex-col items-center rounded-2xl px-4 py-2 text-center transition-colors hover:bg-[#FAF6F0]/5 cursor-pointer"
          >
            <span className="font-serif text-[26px] font-medium leading-tight text-[#FAF6F0] sm:text-[28px]">
              {slide.title[locale]}
            </span>
            <span className="mt-1 flex flex-col items-center gap-0.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#DFBA71] sm:flex-row sm:gap-2">
              <span className="sm:hidden text-[#FAF6F0]/80">{slide.priceTag[locale]}</span>
              <span className="whitespace-nowrap">{t.hero.inspectHint}</span>
            </span>
          </button>

          {/* Carousel controls with >= 24px (44px) accessible touch targets */}
          <div className="mt-3 flex w-full max-w-[340px] items-center justify-between gap-2 rounded-full border border-[#CFA658]/25 bg-[#171411]/85 px-2.5 py-1.5 backdrop-blur-sm">
            <button
              type="button"
              onClick={goPrev}
              aria-label={t.hero.prev}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#CFA658]/30 text-[#FAF6F0] transition-colors hover:border-[#CFA658] hover:bg-[#CFA658]/15 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex flex-col items-center">
              <span className="text-[11px] font-semibold tracking-[0.2em] text-[#DFBA71]">
                0{activeIndex + 1} / 0{total}
              </span>
              <div className="mt-0.5 flex items-center gap-0.5">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`${idx + 1}: ${s.title[locale]}`}
                    aria-current={idx === activeIndex ? 'true' : undefined}
                    className="inline-flex h-7 min-w-[28px] items-center justify-center cursor-pointer"
                  >
                    <span
                      className={`block h-2 rounded-full transition-all ${
                        idx === activeIndex
                          ? 'w-7 bg-[#CFA658]'
                          : 'w-2 bg-[#FAF6F0]/35 hover:bg-[#FAF6F0]/65'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label={t.hero.next}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#CFA658]/30 text-[#FAF6F0] transition-colors hover:border-[#CFA658] hover:bg-[#CFA658]/15 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Organic editorial brush divider transitioning smoothly into the Warm Ivory showcase */}
      <div
        aria-hidden="true"
        className="edge-torn-top pointer-events-none absolute -bottom-px left-0 right-0 h-14 bg-[#FAF6F0] sm:h-16"
      />
    </section>
  );
}
