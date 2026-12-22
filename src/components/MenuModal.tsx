import { useEffect, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { MENU_GUIDE } from '../data/catalog';
import { TRANSLATIONS, type Locale } from '../data/i18n';
import { buildGeneralWhatsappUrl } from '../utils/whatsapp';

interface MenuModalProps {
  open: boolean;
  locale: Locale;
  onClose: () => void;
}

type TabKey = 'boxes' | 'kits' | 'extras';

export function MenuModal({ open, locale, onClose }: MenuModalProps) {
  const t = TRANSLATIONS[locale];
  const [tab, setTab] = useState<TabKey>('boxes');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const items = MENU_GUIDE[tab];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="menu-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div className="fixed inset-0 bg-[#0E0C0A]/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 flex max-h-[90vh] w-full max-w-[780px] flex-col overflow-hidden rounded-3xl border border-[#CFA658]/35 bg-[#FAF6F0] text-[#181411] shadow-2xl">
        <div className="flex items-start justify-between border-b border-[#181411]/10 bg-[#141210] px-6 py-6 text-[#FAF6F0] sm:px-8">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#DFBA71]">
              {t.menuModal.eyebrow}
            </p>
            <h3 id="menu-modal-title" className="mt-1 font-serif text-3xl font-medium">
              {t.menuModal.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.menuModal.close}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#CFA658]/40 text-[#FAF6F0] transition-colors hover:bg-[#CFA658] hover:text-[#0E0C0A] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex flex-wrap gap-2 border-b border-[#181411]/10 bg-white px-6 py-4 sm:px-8">
          {(['boxes', 'kits', 'extras'] as TabKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              aria-pressed={tab === key}
              className={`min-h-[42px] rounded-full border px-4 text-[11px] font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                tab === key
                  ? 'border-[#181411] bg-[#181411] text-[#DFBA71]'
                  : 'border-[#181411]/15 bg-[#FAF6F0] text-[#5A5149] hover:border-[#CFA658]'
              }`}
            >
              {t.menuModal.tabs[key]}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
          <div className="divide-y divide-[#181411]/10">
            {items.map((item) => (
              <div
                key={item.name.pt}
                className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center sm:gap-6"
              >
                <div>
                  <h4 className="font-serif text-[23px] font-semibold text-[#181411]">
                    {item.name[locale]}
                  </h4>
                  <p className="mt-1 text-[13.5px] leading-[1.6] text-[#5A5149]">
                    {item.desc[locale]}
                  </p>
                </div>
                <span className="shrink-0 whitespace-nowrap rounded-full bg-[#F3E9DF] px-4 py-1.5 text-[12px] font-bold text-[#6F4F17]">
                  {item.price[locale]}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-6 rounded-xl border border-[#CFA658]/30 bg-white px-4 py-3 text-[12.5px] leading-[1.6] text-[#5A5149]">
            {t.menuModal.note}
          </p>
        </div>

        <div className="border-t border-[#181411]/10 bg-white px-6 py-4 sm:px-8">
          <a
            href={buildGeneralWhatsappUrl(locale)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#181411] px-6 text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#DFBA71] transition-colors hover:bg-[#CFA658] hover:text-[#0E0C0A]"
          >
            <MessageCircle className="h-4 w-4" />
            {t.menuModal.whatsappCta}
          </a>
        </div>
      </div>
    </div>
  );
}
