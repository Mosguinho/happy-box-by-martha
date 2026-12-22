import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle } from 'lucide-react';
import { ADDONS, getCategoryLabel, type ProductCategory } from '../data/catalog';
import { TRANSLATIONS, type Locale } from '../data/i18n';
import { buildWhatsappUrl, formatFormMessage } from '../utils/whatsapp';

interface OrderFormProps {
  locale: Locale;
  selectedReference: string;
  selectedCategory: ProductCategory;
  onReferenceChange: (val: string) => void;
  onCategoryChange: (cat: ProductCategory) => void;
}

export function OrderForm({
  locale,
  selectedReference,
  selectedCategory,
  onReferenceChange,
  onCategoryChange,
}: OrderFormProps) {
  const t = TRANSLATIONS[locale];
  const [name, setName] = useState('');
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [date, setDate] = useState('');
  const [regionKey, setRegionKey] = useState<keyof typeof t.orderForm.regionOptions>('northeast');
  const [details, setDetails] = useState('');
  const [error, setError] = useState('');
  const [lastUrl, setLastUrl] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [locale, selectedReference, name, details]);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const getMessage = () =>
    formatFormMessage(
      {
        name,
        reference: selectedReference,
        category: getCategoryLabel(selectedCategory, locale),
        addons: selectedAddons
          .map((id) => ADDONS.find((a) => a.id === id)?.label[locale] ?? '')
          .filter(Boolean),
        date,
        region: t.orderForm.regionOptions[regionKey],
        details,
      },
      locale
    );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !selectedReference.trim()) {
      setError(t.orderForm.validationError);
      return;
    }
    setError('');
    const url = buildWhatsappUrl(getMessage());
    setLastUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopy = async () => {
    if (!name.trim() || !selectedReference.trim()) {
      setError(t.orderForm.validationError);
      return;
    }
    setError('');
    const msg = getMessage();
    try {
      await navigator.clipboard.writeText(msg);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setLastUrl(buildWhatsappUrl(msg));
    }
  };

  return (
    <section
      id="contato"
      className="relative overflow-hidden bg-[#F4ECE4] py-20 text-[#181411] sm:py-24 lg:py-28"
    >
      {/* Subtle circular watermark typography inspired by Celia Cakes */}
      <svg
        viewBox="0 0 360 360"
        aria-hidden="true"
        className="animate-slow-spin pointer-events-none absolute -left-40 top-16 hidden h-[340px] w-[340px] opacity-[0.09] lg:block"
      >
        <defs>
          <path
            id="formRingLeft"
            d="M 180, 180 m -145, 0 a 145,145 0 1,1 290,0 a 145,145 0 1,1 -290,0"
          />
        </defs>
        <text fill="#181411" fontSize="16" fontWeight="700" letterSpacing="6">
          <textPath href="#formRingLeft">{t.orderForm.ringLeft.repeat(2)}</textPath>
        </text>
      </svg>

      <svg
        viewBox="0 0 360 360"
        aria-hidden="true"
        className="animate-slow-spin-reverse pointer-events-none absolute -right-40 bottom-12 hidden h-[340px] w-[340px] opacity-[0.09] lg:block"
      >
        <defs>
          <path
            id="formRingRight"
            d="M 180, 180 m -145, 0 a 145,145 0 1,1 290,0 a 145,145 0 1,1 -290,0"
          />
        </defs>
        <text fill="#181411" fontSize="16" fontWeight="700" letterSpacing="6">
          <textPath href="#formRingRight">{t.orderForm.ringRight.repeat(2)}</textPath>
        </text>
      </svg>

      <div className="relative z-10 mx-auto max-w-[740px] px-4 sm:px-6 lg:px-10">
        <div className="text-center">
          <p className="text-[11.5px] font-bold uppercase tracking-[0.22em] text-[#A8422E]">
            {t.orderForm.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2.25rem,4.2vw,3.6rem)] font-medium leading-[1.06] text-[#181411]">
            {t.orderForm.title}
          </h2>
          <p className="mx-auto mt-3.5 max-w-[580px] text-[15px] leading-[1.7] text-[#5A5149]">
            {t.orderForm.subtitle}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-11 space-y-5 rounded-3xl border border-[#CFA658]/30 bg-white p-6 shadow-[0_20px_50px_rgba(24,20,17,0.08)] sm:p-9"
        >
          <div>
            <label
              htmlFor="order-name"
              className="block text-[12px] font-bold uppercase tracking-[0.14em] text-[#181411]"
            >
              {t.orderForm.nameLabel}
            </label>
            <input
              id="order-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t.orderForm.namePlaceholder}
              className="mt-2 min-h-[48px] w-full rounded-xl border border-[#181411]/15 bg-[#FAF6F0]/70 px-4 text-[15px] text-[#181411] placeholder:text-[#8B7F73] focus:border-[#CFA658] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="order-reference"
              className="block text-[12px] font-bold uppercase tracking-[0.14em] text-[#181411]"
            >
              {t.orderForm.referenceLabel}
            </label>
            <input
              id="order-reference"
              type="text"
              required
              value={selectedReference}
              onChange={(e) => onReferenceChange(e.target.value)}
              placeholder={t.orderForm.referencePlaceholder}
              className="mt-2 min-h-[48px] w-full rounded-xl border border-[#CFA658]/55 bg-[#FFFBF4] px-4 text-[15px] font-medium text-[#181411] placeholder:text-[#8B7F73] focus:border-[#CFA658] focus:bg-white focus:outline-none"
            />
            <p className="mt-1.5 text-[12.5px] text-[#5A5149]">{t.orderForm.referenceHint}</p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="order-category"
                className="block text-[12px] font-bold uppercase tracking-[0.14em] text-[#181411]"
              >
                {t.orderForm.categoryLabel}
              </label>
              <select
                id="order-category"
                value={selectedCategory}
                onChange={(e) => onCategoryChange(e.target.value as ProductCategory)}
                className="mt-2 min-h-[48px] w-full rounded-xl border border-[#181411]/15 bg-[#FAF6F0]/70 px-4 text-[15px] text-[#181411] focus:border-[#CFA658] focus:bg-white focus:outline-none"
              >
                {(['happyBox', 'loveBox', 'breakfast', 'partyKit'] as ProductCategory[]).map(
                  (cat) => (
                    <option key={cat} value={cat}>
                      {getCategoryLabel(cat, locale)}
                    </option>
                  )
                )}
              </select>
            </div>

            <div>
              <label
                htmlFor="order-date"
                className="block text-[12px] font-bold uppercase tracking-[0.14em] text-[#181411]"
              >
                {t.orderForm.dateLabel}
              </label>
              <input
                id="order-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-2 min-h-[48px] w-full rounded-xl border border-[#181411]/15 bg-[#FAF6F0]/70 px-4 text-[15px] text-[#181411] focus:border-[#CFA658] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <span className="block text-[12px] font-bold uppercase tracking-[0.14em] text-[#181411]">
              {t.orderForm.addonsLabel}
            </span>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {ADDONS.map((addon) => {
                const active = selectedAddons.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddon(addon.id)}
                    aria-pressed={active}
                    className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-4 text-[12.5px] font-medium transition-colors cursor-pointer ${
                      active
                        ? 'border-[#181411] bg-[#181411] text-[#DFBA71]'
                        : 'border-[#181411]/15 bg-[#FAF6F0] text-[#5A5149] hover:border-[#CFA658] hover:text-[#181411]'
                    }`}
                  >
                    {active && <Check className="h-3.5 w-3.5" />}
                    {addon.label[locale]}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="order-region"
              className="block text-[12px] font-bold uppercase tracking-[0.14em] text-[#181411]"
            >
              {t.orderForm.regionLabel}
            </label>
            <select
              id="order-region"
              value={regionKey}
              onChange={(e) =>
                setRegionKey(e.target.value as keyof typeof t.orderForm.regionOptions)
              }
              className="mt-2 min-h-[48px] w-full rounded-xl border border-[#181411]/15 bg-[#FAF6F0]/70 px-4 text-[15px] text-[#181411] focus:border-[#CFA658] focus:bg-white focus:outline-none"
            >
              {(
                Object.keys(t.orderForm.regionOptions) as Array<
                  keyof typeof t.orderForm.regionOptions
                >
              ).map((key) => (
                <option key={key} value={key}>
                  {t.orderForm.regionOptions[key]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="order-details"
              className="block text-[12px] font-bold uppercase tracking-[0.14em] text-[#181411]"
            >
              {t.orderForm.detailsLabel}
            </label>
            <textarea
              id="order-details"
              rows={3}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder={t.orderForm.detailsPlaceholder}
              className="mt-2 w-full rounded-xl border border-[#181411]/15 bg-[#FAF6F0]/70 px-4 py-3 text-[15px] text-[#181411] placeholder:text-[#8B7F73] focus:border-[#CFA658] focus:bg-white focus:outline-none"
            />
          </div>

          <p className="rounded-xl border border-[#CFA658]/30 bg-[#FAF6F0] px-4 py-3 text-[13px] leading-[1.6] text-[#5A5149]">
            {t.orderForm.confirmationNote}
          </p>

          {error && (
            <p
              role="alert"
              className="rounded-xl border border-[#A8422E]/40 bg-[#FDF1EE] px-4 py-3 text-[13.5px] font-medium text-[#A8422E]"
            >
              {error}
            </p>
          )}

          {lastUrl && !error && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#2C6B43]/30 bg-[#EFF7F2] px-4 py-3 text-[13px] text-[#1F4F30]">
              <span>{t.orderForm.readyNotice}</span>
              <a
                href={lastUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-bold underline underline-offset-4"
              >
                {t.orderForm.openAgainBtn}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          )}

          <div className="flex flex-col gap-3 pt-1 sm:flex-row">
            <button
              type="submit"
              className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-full bg-[#181411] px-6 text-[12px] font-bold uppercase tracking-[0.15em] text-[#DFBA71] transition-colors hover:bg-[#CFA658] hover:text-[#0E0C0A] cursor-pointer"
            >
              <MessageCircle className="h-4 w-4" />
              {t.orderForm.submitBtn}
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-[#181411]/20 bg-[#FAF6F0] px-6 text-[12px] font-bold uppercase tracking-[0.14em] text-[#181411] transition-colors hover:border-[#CFA658] cursor-pointer"
            >
              {copied ? <Check className="h-4 w-4 text-[#2C6B43]" /> : <Copy className="h-4 w-4" />}
              {copied ? t.orderForm.copiedMsg : t.orderForm.copyBtn}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
