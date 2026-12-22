import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { TRANSLATIONS, type Locale } from '../data/i18n';
import { buildGeneralWhatsappUrl } from '../utils/whatsapp';

gsap.registerPlugin(ScrollTrigger);

interface EditorialBandProps {
  locale: Locale;
}

export function EditorialBand({ locale }: EditorialBandProps) {
  const t = TRANSLATIONS[locale];
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current || !bgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgRef.current,
        { yPercent: -8, scale: 1.08 },
        {
          yPercent: 8,
          scale: 1.02,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="editorial"
      ref={sectionRef}
      className="relative flex min-h-[500px] items-center overflow-hidden bg-[#0E0C0A] py-20 sm:min-h-[560px] lg:py-28"
    >
      <img
        ref={bgRef}
        src="/images/editorial-macro.jpg"
        alt={
          locale === 'pt'
            ? 'Detalhe macro de brigadeiros artesanais, chantininho com folha de ouro e fita de cetim dourado'
            : 'Macro detail of artisan brigadeiros, white buttercream with gold leaf, and champagne gold satin ribbon'
        }
        loading="lazy"
        width={1600}
        height={900}
        className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
      />

      {/* Strong editorial scrim for crisp contrast on every device */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0E0C0A]/92 via-[#0E0C0A]/72 to-[#0E0C0A]/38"
      />

      {/* Translucent kinetic editorial typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-8 overflow-hidden opacity-20 select-none"
      >
        <div className="animate-marquee-slow whitespace-nowrap font-serif text-[clamp(2.8rem,6vw,5.4rem)] italic tracking-[0.06em] text-[#FAF6F0]">
          <span>{t.editorial.marquee}</span>
          <span>{t.editorial.marquee}</span>
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-[600px]">
          <p className="text-[11.5px] font-bold uppercase tracking-[0.22em] text-[#DFBA71]">
            {t.editorial.eyebrow}
          </p>
          <h2 className="mt-4 font-serif text-[clamp(2.15rem,4vw,3.45rem)] font-medium leading-[1.08] text-[#FAF6F0]">
            {t.editorial.title}
          </h2>
          <p className="mt-5 text-[15.5px] leading-[1.75] text-[#DFD7CE]">
            {t.editorial.body}
          </p>
          <a
            href={buildGeneralWhatsappUrl(locale)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-[50px] items-center gap-2 rounded-full bg-[#CFA658] px-7 text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#0E0C0A] transition-colors hover:bg-[#DFBA71]"
          >
            {t.editorial.cta}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
