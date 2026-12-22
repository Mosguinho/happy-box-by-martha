import { ArrowUpRight, Check } from 'lucide-react';
import { DIFFERENTIALS } from '../data/catalog';
import { TRANSLATIONS, type Locale } from '../data/i18n';

interface DifferentialsProps {
  locale: Locale;
  onInquire: (referenceText: string) => void;
}

export function Differentials({ locale, onInquire }: DifferentialsProps) {
  const t = TRANSLATIONS[locale];

  return (
    <section
      id="diferenciais"
      className="relative border-y border-[#CFA658]/15 bg-[#141210] py-20 text-[#FAF6F0] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[700px] text-center">
          <p className="text-[11.5px] font-bold uppercase tracking-[0.22em] text-[#DFBA71]">
            {t.differentials.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2.2rem,4.2vw,3.55rem)] font-medium leading-[1.08] text-[#FAF6F0]">
            {t.differentials.title}
          </h2>
          <p className="mt-4 text-[15px] leading-[1.7] text-[#C7BEB4]">
            {t.differentials.subtitle}
          </p>
        </div>

        {/* 3 framed numbered editorial cards inspired directly by Reference 2 */}
        <div className="mt-14 grid gap-7 md:grid-cols-3 lg:gap-8">
          {DIFFERENTIALS.map((item) => (
            <article
              key={item.id}
              className="group relative flex flex-col rounded-2xl border border-[#CFA658]/25 bg-[#1B1714] p-5 pt-11 transition-all duration-300 hover:border-[#CFA658]/60 hover:bg-[#1F1A16]"
            >
              {/* Circular gold emblem number overlapping top border */}
              <div className="absolute -top-6 left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border border-[#CFA658] bg-[#141210] font-serif text-xl font-semibold text-[#DFBA71] shadow-[0_8px_22px_rgba(0,0,0,0.45)]">
                {item.number}
              </div>

              <div className="overflow-hidden rounded-xl border border-[#CFA658]/15 bg-[#0E0C0A]">
                <img
                  src={item.image}
                  alt={item.title[locale]}
                  loading="lazy"
                  width={640}
                  height={440}
                  className="aspect-[16/11] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <h3 className="mt-6 text-balance text-center font-serif text-[27px] font-medium leading-[1.15] text-[#FAF6F0]">
                {item.title[locale]}
              </h3>

              <p className="mt-3 text-center text-[14px] leading-[1.68] text-[#C7BEB4]">
                {item.description[locale]}
              </p>

              <ul className="mt-5 flex-1 space-y-2.5 border-t border-[#CFA658]/15 pt-5 text-[13.5px] text-[#E6DDD2]">
                {item.bullets[locale].map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#CFA658]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => onInquire(item.referenceLabel[locale])}
                className="mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-[#CFA658]/45 px-5 text-[11px] font-bold uppercase tracking-[0.15em] text-[#DFBA71] transition-colors hover:bg-[#CFA658] hover:text-[#0E0C0A] cursor-pointer"
              >
                {t.differentials.cta}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
