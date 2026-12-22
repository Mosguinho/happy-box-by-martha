import { ArrowUpRight, Instagram, Music, ShieldCheck } from 'lucide-react';
import { BRAND, REAL_THEMES } from '../data/catalog';
import { TRANSLATIONS, type Locale } from '../data/i18n';

interface SocialProofProps {
  locale: Locale;
}

export function SocialProof({ locale }: SocialProofProps) {
  const t = TRANSLATIONS[locale];
  const themes = REAL_THEMES[locale];

  return (
    <section
      id="provas"
      className="border-y border-[#CFA658]/15 bg-[#0E0C0A] py-20 text-[#FAF6F0] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[740px] text-center">
          <p className="inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.22em] text-[#DFBA71]">
            <ShieldCheck className="h-4 w-4" />
            {t.socialProof.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2.15rem,4.2vw,3.55rem)] font-medium leading-[1.08] text-[#FAF6F0]">
            {t.socialProof.title}
          </h2>
          <p className="mt-4 text-[15px] leading-[1.7] text-[#C7BEB4]">{t.socialProof.subtitle}</p>
        </div>

        {/* Real verifiable counters */}
        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#CFA658]/25 bg-[#171411] px-6 py-7 text-center">
            <p className="font-serif text-[clamp(2.6rem,4vw,3.5rem)] font-semibold leading-none text-[#DFBA71]">
              {BRAND.postsCount}
            </p>
            <p className="mt-2.5 text-[13px] font-medium uppercase tracking-[0.12em] text-[#C7BEB4]">
              {t.socialProof.stat1Label}
            </p>
          </div>

          <div className="rounded-2xl border border-[#CFA658]/25 bg-[#171411] px-6 py-7 text-center">
            <p className="font-serif text-[clamp(2.2rem,3.4vw,3rem)] font-semibold leading-none text-[#DFBA71]">
              PA &amp; NJ
            </p>
            <p className="mt-2.5 text-[13px] font-medium uppercase tracking-[0.12em] text-[#C7BEB4]">
              {t.socialProof.stat2Label}
            </p>
          </div>

          <div className="rounded-2xl border border-[#CFA658]/25 bg-[#171411] px-6 py-7 text-center">
            <p className="font-serif text-[clamp(2.2rem,3.4vw,3rem)] font-semibold leading-none text-[#DFBA71]">
              {locale === 'pt' ? 'Esgotado' : 'Sold Out'}
            </p>
            <p className="mt-2.5 text-[13px] font-medium uppercase tracking-[0.12em] text-[#C7BEB4]">
              {t.socialProof.stat3Label}
            </p>
          </div>
        </div>

        {/* Verifiable Instagram Story / Record Card (zero fabricated testimonials) */}
        <div className="mt-10 grid items-center gap-8 rounded-3xl border border-[#CFA658]/25 bg-gradient-to-br from-[#1A1613] to-[#120F0D] p-6 sm:p-9 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#CFA658]/40 bg-[#CFA658]/10 px-3.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#DFBA71]">
              <Music className="h-3.5 w-3.5" />
              {t.socialProof.highlightTag}
            </span>
            <h3 className="mt-4 font-serif text-[clamp(1.75rem,3vw,2.45rem)] font-medium leading-[1.15] text-[#FAF6F0]">
              {t.socialProof.highlightTitle}
            </h3>
            <p className="mt-4 text-[15px] leading-[1.75] text-[#C7BEB4]">
              {t.socialProof.highlightBody}
            </p>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#CFA658] px-6 text-[11.5px] font-bold uppercase tracking-[0.15em] text-[#0E0C0A] transition-colors hover:bg-[#DFBA71]"
            >
              <Instagram className="h-4 w-4" />
              {t.socialProof.instagramCta}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="rounded-2xl border border-[#CFA658]/20 bg-[#0E0C0A]/75 p-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#DFBA71]">
              {t.socialProof.themesTitle}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {themes.map((theme) => (
                <span
                  key={theme}
                  className="rounded-full border border-[#FAF6F0]/15 bg-[#171411] px-3.5 py-1.5 text-[12.5px] text-[#E6DDD2]"
                >
                  {theme}
                </span>
              ))}
            </div>
            <p className="mt-5 text-[12px] text-[#A89E93]">
              {t.socialProof.highlightSource}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
