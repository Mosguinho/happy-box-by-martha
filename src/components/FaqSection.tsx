import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/catalog';
import { TRANSLATIONS, type Locale } from '../data/i18n';

interface FaqSectionProps {
  locale: Locale;
}

export function FaqSection({ locale }: FaqSectionProps) {
  const t = TRANSLATIONS[locale];
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section id="faq" className="bg-[#FAF6F0] py-20 text-[#181411] sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-10">
        <div className="text-center">
          <p className="text-[11.5px] font-bold uppercase tracking-[0.22em] text-[#A8422E]">
            {t.faq.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2.2rem,4vw,3.4rem)] font-medium leading-[1.08] text-[#181411]">
            {t.faq.title}
          </h2>
          <p className="mx-auto mt-3 max-w-[580px] text-[15px] leading-[1.7] text-[#5A5149]">
            {t.faq.subtitle}
          </p>
        </div>

        <div className="mt-12 space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`overflow-hidden rounded-2xl border transition-colors ${
                  isOpen
                    ? 'border-[#CFA658]/60 bg-white shadow-[0_10px_28px_rgba(24,20,17,0.06)]'
                    : 'border-[#181411]/10 bg-white/80 hover:border-[#CFA658]/35'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="flex min-h-[64px] w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 cursor-pointer"
                >
                  <span className="font-serif text-[21px] font-semibold leading-snug text-[#181411] sm:text-[23px]">
                    {item.question[locale]}
                  </span>
                  <span
                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-transform duration-300 ${
                      isOpen
                        ? 'rotate-180 border-[#CFA658] bg-[#CFA658]/15 text-[#181411]'
                        : 'border-[#181411]/15 text-[#5A5149]'
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="border-t border-[#181411]/8 px-5 pb-5 pt-3.5 text-[14.5px] leading-[1.72] text-[#5A5149] sm:px-6"
                  >
                    {item.answer[locale]}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
