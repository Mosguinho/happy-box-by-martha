import { useEffect, useState } from 'react';
import { Check, MessageCircle, ShoppingBag, X } from 'lucide-react';
import { ADDONS, type ProductItem } from '../data/catalog';
import { TRANSLATIONS, type Locale } from '../data/i18n';
import { buildWhatsappUrl, formatSingleProductMessage, type BagItem } from '../utils/whatsapp';

interface ProductModalProps {
  product: ProductItem | null;
  locale: Locale;
  onClose: () => void;
  onAddToBag: (item: BagItem) => void;
}

export function ProductModal({ product, locale, onClose, onAddToBag }: ProductModalProps) {
  const t = TRANSLATIONS[locale];
  const [selectedOptionId, setSelectedOptionId] = useState('');
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [theme, setTheme] = useState('');

  useEffect(() => {
    if (!product) return;
    setSelectedOptionId(product.options[0]?.id ?? '');
    setSelectedAddons([]);
    setTheme('');
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const activeOption =
    product.options.find((opt) => opt.id === selectedOptionId) ?? product.options[0];

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const buildItem = (): BagItem => ({
    uid: `${product.id}-${Date.now()}`,
    productId: product.id,
    name: product.name[locale],
    optionLabel: activeOption.label[locale],
    price: activeOption.price,
    theme: theme.trim(),
    addons: selectedAddons
      .map((id) => ADDONS.find((a) => a.id === id)?.label[locale] ?? '')
      .filter(Boolean),
    image: product.image,
    instagramRef: product.instagramRef,
  });

  const directUrl = buildWhatsappUrl(formatSingleProductMessage(buildItem(), locale));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
    >
      <div className="fixed inset-0 bg-[#0E0C0A]/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 grid max-h-[92vh] w-full max-w-[960px] overflow-y-auto rounded-3xl border border-[#CFA658]/35 bg-[#FAF6F0] text-[#181411] shadow-2xl md:grid-cols-[1fr_1.15fr]">
        <button
          type="button"
          onClick={onClose}
          aria-label={t.productModal.close}
          className="absolute right-3.5 top-3.5 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#181411]/15 bg-white/95 text-[#181411] shadow-sm transition-colors hover:bg-[#181411] hover:text-[#DFBA71] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left visual preview */}
        <div className="flex flex-col bg-[#F3E9DF]">
          <div className="relative aspect-[4/3.5] w-full overflow-hidden md:aspect-auto md:flex-1">
            <img
              src={product.image}
              alt={product.name[locale]}
              className="h-full w-full object-cover"
            />
            <span className="absolute left-4 top-4 rounded-full bg-[#0E0C0A]/80 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#DFBA71] backdrop-blur-sm">
              {product.badge[locale]}
            </span>
          </div>
          <div className="p-5 sm:p-6">
            <p className="text-[13.5px] leading-[1.65] text-[#5A5149]">
              {product.longDesc[locale]}
            </p>
            <ul className="mt-4 space-y-1.5 text-[13px] text-[#181411]">
              {product.includes[locale].map((line) => (
                <li key={line} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#A8422E]" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right interactive configurator */}
        <div className="flex flex-col p-6 sm:p-8">
          <h3
            id="product-modal-title"
            className="pr-10 font-serif text-[32px] font-semibold leading-[1.08] text-[#181411]"
          >
            {product.name[locale]}
          </h3>

          {/* Version/Size selector */}
          <div className="mt-6">
            <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#5A5149]">
              {t.productModal.optionLabel}
            </p>
            <div className="mt-2.5 space-y-2">
              {product.options.map((opt) => {
                const active = opt.id === activeOption.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedOptionId(opt.id)}
                    aria-pressed={active}
                    className={`flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-left text-[13.5px] transition-colors cursor-pointer ${
                      active
                        ? 'border-[#181411] bg-[#181411] text-[#FAF6F0]'
                        : 'border-[#181411]/15 bg-white text-[#181411] hover:border-[#CFA658]'
                    }`}
                  >
                    <span className="font-medium">{opt.label[locale]}</span>
                    <span
                      className={`shrink-0 text-[12px] font-bold ${
                        active ? 'text-[#DFBA71]' : 'text-[#A8422E]'
                      }`}
                    >
                      {opt.priceLabel[locale]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Theme input */}
          <div className="mt-5">
            <label
              htmlFor="modal-theme"
              className="block text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#5A5149]"
            >
              {t.productModal.themeLabel}
            </label>
            <input
              id="modal-theme"
              type="text"
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              placeholder={t.productModal.themePlaceholder}
              className="mt-2 min-h-[46px] w-full rounded-xl border border-[#181411]/15 bg-white px-4 text-[14px] text-[#181411] placeholder:text-[#8B7F73] focus:border-[#CFA658] focus:outline-none"
            />
          </div>

          {/* Signature Add-ons */}
          <div className="mt-5">
            <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#5A5149]">
              {t.productModal.addonsLabel}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {ADDONS.map((addon) => {
                const active = selectedAddons.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddon(addon.id)}
                    aria-pressed={active}
                    className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-3.5 text-[12px] font-medium transition-colors cursor-pointer ${
                      active
                        ? 'border-[#181411] bg-[#181411] text-[#DFBA71]'
                        : 'border-[#181411]/15 bg-white text-[#5A5149] hover:border-[#CFA658]'
                    }`}
                  >
                    {active && <Check className="h-3.5 w-3.5" />}
                    {addon.label[locale]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Reference price summary */}
          <div className="mt-6 rounded-2xl border border-[#CFA658]/35 bg-white px-4 py-3.5">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#5A5149]">
                {t.productModal.estimatedLabel}
              </span>
              <span className="font-serif text-[28px] font-semibold text-[#181411]">
                {activeOption.priceLabel[locale]}
              </span>
            </div>
            <p className="mt-1 text-[12px] text-[#5A5149]">{t.productModal.consultNote}</p>
          </div>

          {/* Action buttons */}
          <div className="mt-6 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => {
                onAddToBag(buildItem());
                onClose();
              }}
              className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#181411] px-6 text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#DFBA71] transition-colors hover:bg-[#CFA658] hover:text-[#0E0C0A] cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              {t.productModal.addToBagBtn}
            </button>
            <a
              href={directUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#181411]/20 bg-white px-6 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#181411] transition-colors hover:border-[#CFA658] hover:bg-[#F3E9DF]"
            >
              <MessageCircle className="h-4 w-4 text-[#2C6B43]" />
              {t.productModal.directWhatsappBtn}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
