import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { TRANSLATIONS, type Locale } from '../data/i18n';
import { buildGeneralWhatsappUrl } from '../utils/whatsapp';

interface FloatingWhatsAppProps {
  locale: Locale;
}

export function FloatingWhatsApp({ locale }: FloatingWhatsAppProps) {
  const t = TRANSLATIONS[locale];
  const [hiddenNearFooter, setHiddenNearFooter] = useState(false);

  useEffect(() => {
    const footer = document.querySelector('footer');
    if (!footer) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setHiddenNearFooter(entries[0]?.isIntersecting ?? false);
      },
      { threshold: 0.1 }
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={buildGeneralWhatsappUrl(locale)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.floatingWhatsapp.label}
      className={`group fixed bottom-5 right-5 z-30 inline-flex min-h-[52px] items-center gap-2.5 rounded-full border border-[#CFA658]/60 bg-[#181411]/95 px-4 text-[#DFBA71] shadow-[0_14px_34px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#CFA658] hover:text-[#0E0C0A] sm:bottom-6 sm:right-6 ${
        hiddenNearFooter ? 'pointer-events-none translate-y-4 opacity-0' : 'opacity-100'
      }`}
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden text-[11.5px] font-bold uppercase tracking-[0.14em] sm:inline">
        {t.floatingWhatsapp.tooltip}
      </span>
    </a>
  );
}
