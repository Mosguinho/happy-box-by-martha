import { useEffect } from 'react';
import { MessageCircle, ShoppingBag, Trash2, X } from 'lucide-react';
import { TRANSLATIONS, type Locale } from '../data/i18n';
import { buildWhatsappUrl, formatBagMessage, type BagItem } from '../utils/whatsapp';

interface OrderDrawerProps {
  open: boolean;
  locale: Locale;
  items: BagItem[];
  onClose: () => void;
  onRemoveItem: (uid: string) => void;
  onClear: () => void;
}

export function OrderDrawer({
  open,
  locale,
  items,
  onClose,
  onRemoveItem,
  onClear,
}: OrderDrawerProps) {
  const t = TRANSLATIONS[locale];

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

  const pricedTotal = items.reduce((sum, item) => sum + (item.price ?? 0), 0);
  const hasConsult = items.some((item) => item.price === null);
  const whatsappUrl = items.length ? buildWhatsappUrl(formatBagMessage(items, locale)) : '#';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="bag-drawer-title"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div className="fixed inset-0 bg-[#0E0C0A]/75 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 flex h-full w-full max-w-[440px] flex-col border-l border-[#CFA658]/30 bg-[#FAF6F0] text-[#181411] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#181411]/10 bg-[#141210] px-6 py-5 text-[#FAF6F0]">
          <div>
            <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#DFBA71]">
              {t.bagDrawer.eyebrow}
            </p>
            <h3 id="bag-drawer-title" className="font-serif text-3xl font-medium">
              {t.bagDrawer.title} ({items.length})
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.bagDrawer.close}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#CFA658]/40 text-[#FAF6F0] transition-colors hover:bg-[#CFA658] hover:text-[#0E0C0A] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center px-4 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#CFA658]/40 bg-white text-[#CFA658]">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <h4 className="mt-5 font-serif text-2xl font-semibold text-[#181411]">
                {t.bagDrawer.emptyTitle}
              </h4>
              <p className="mt-2 max-w-[290px] text-[14px] leading-[1.65] text-[#5A5149]">
                {t.bagDrawer.emptyBody}
              </p>
              <a
                href="#vitrine"
                onClick={onClose}
                className="mt-6 inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#181411] px-6 text-[11px] font-bold uppercase tracking-[0.15em] text-[#DFBA71]"
              >
                {t.bagDrawer.browseBtn}
              </a>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.uid}
                  className="flex gap-3.5 rounded-2xl border border-[#181411]/10 bg-white p-3.5 shadow-sm"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-serif text-[20px] font-semibold leading-tight text-[#181411]">
                        {item.name}
                      </h4>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.uid)}
                        aria-label={`${t.bagDrawer.remove} ${item.name}`}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#8B7F73] hover:bg-[#FDF1EE] hover:text-[#A8422E] cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="mt-1 text-[12px] text-[#5A5149]">{item.optionLabel}</p>
                    {item.theme && (
                      <p className="mt-0.5 text-[12px] text-[#5A5149]">
                        <strong>{locale === 'pt' ? 'Tema:' : 'Theme:'}</strong> {item.theme}
                      </p>
                    )}
                    {item.addons.length > 0 && (
                      <p className="mt-0.5 text-[11.5px] text-[#6F4F17]">
                        + {item.addons.join(' • ')}
                      </p>
                    )}
                    <p className="mt-1.5 text-[12.5px] font-bold text-[#A8422E]">
                      {item.price !== null
                        ? locale === 'pt'
                          ? `Ref.: a partir de $${item.price}`
                          : `Ref.: from $${item.price}`
                        : locale === 'pt'
                          ? 'Sob consulta'
                          : 'Quote on request'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[#181411]/10 bg-white px-6 py-5">
            <div className="flex items-baseline justify-between">
              <span className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#5A5149]">
                {t.bagDrawer.subtotalLabel}
              </span>
              <span className="font-serif text-[28px] font-semibold text-[#181411]">
                {pricedTotal > 0 ? `$${pricedTotal}` : locale === 'pt' ? 'Sob consulta' : 'Quote'}
              </span>
            </div>
            {hasConsult && pricedTotal > 0 && (
              <p className="mt-0.5 text-right text-[11.5px] text-[#A8422E]">
                {t.bagDrawer.consultIncluded}
              </p>
            )}

            <p className="mt-3 rounded-xl bg-[#FAF6F0] px-3.5 py-2.5 text-[12px] leading-[1.55] text-[#5A5149]">
              {t.bagDrawer.confirmationHint}
            </p>

            <div className="mt-4 flex flex-col gap-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#181411] px-6 text-[12px] font-bold uppercase tracking-[0.15em] text-[#DFBA71] transition-colors hover:bg-[#CFA658] hover:text-[#0E0C0A]"
              >
                <MessageCircle className="h-4 w-4" />
                {t.bagDrawer.finishBtn}
              </a>
              <button
                type="button"
                onClick={onClear}
                className="min-h-[40px] w-full rounded-full text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5A5149] hover:text-[#A8422E] cursor-pointer"
              >
                {t.bagDrawer.clear}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
