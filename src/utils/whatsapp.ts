import { BRAND } from '../data/catalog';
import type { Locale } from '../data/i18n';

export interface BagItem {
  uid: string;
  productId: string;
  name: string;
  optionLabel: string;
  price: number | null;
  theme: string;
  addons: string[];
  image: string;
  instagramRef: string;
}

export interface OrderFormPayload {
  name: string;
  reference: string;
  category: string;
  addons: string[];
  date: string;
  region: string;
  details: string;
}

export function buildWhatsappUrl(message: string): string {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function formatBagMessage(items: BagItem[], locale: Locale): string {
  const isPt = locale === 'pt';
  const header = isPt
    ? `Olá Martha! Montei minha seleção no site da *Happy Box by Martha*:`
    : `Hello Martha! I built my selection on the *Happy Box by Martha* website:`;

  const lines = items.map((item, idx) => {
    const priceText =
      item.price !== null
        ? isPt
          ? `Ref.: a partir de $${item.price}`
          : `Ref.: from $${item.price}`
        : isPt
          ? 'Sob consulta'
          : 'Quote on request';
    const extras = [
      item.optionLabel,
      item.theme ? (isPt ? `Tema: ${item.theme}` : `Theme: ${item.theme}`) : '',
      item.addons.length
        ? isPt
          ? `Adicionais: ${item.addons.join(', ')}`
          : `Add-ons: ${item.addons.join(', ')}`
        : '',
    ]
      .filter(Boolean)
      .join(' | ');
    return `${idx + 1}. *${item.name}* (${extras}) — ${priceText}`;
  });

  const pricedTotal = items.reduce((sum, item) => sum + (item.price ?? 0), 0);
  const hasConsult = items.some((item) => item.price === null);
  const summaryLine =
    pricedTotal > 0
      ? isPt
        ? `*Estimativa (itens tabelados):* $${pricedTotal}${hasConsult ? ' + itens sob consulta' : ''}`
        : `*Published-item estimate:* $${pricedTotal}${hasConsult ? ' + quoted items' : ''}`
      : isPt
        ? '*Valores:* Sob consulta'
        : '*Pricing:* Quote on request';

  const footer = isPt
    ? `Referência: ${BRAND.instagramUrl}\nGostaria de confirmar a disponibilidade da data e o valor final!`
    : `Reference: ${BRAND.instagramUrl}\nI would love to confirm date availability and final pricing!`;

  return [header, '', ...lines, '', summaryLine, footer].join('\n');
}

export function formatSingleProductMessage(item: BagItem, locale: Locale): string {
  return formatBagMessage([item], locale);
}

export function formatFormMessage(payload: OrderFormPayload, locale: Locale): string {
  const isPt = locale === 'pt';
  const lines = isPt
    ? [
        `Olá Martha! Vim pelo site da *Happy Box by Martha* e gostaria de consultar uma encomenda:`,
        '',
        `*Nome:* ${payload.name.trim()}`,
        `*Referência escolhida:* ${payload.reference.trim()}`,
        payload.category ? `*Categoria:* ${payload.category}` : '',
        payload.addons.length ? `*Adicionais:* ${payload.addons.join(', ')}` : '',
        payload.date ? `*Data desejada:* ${payload.date}` : '',
        payload.region ? `*Região:* ${payload.region}` : '',
        payload.details.trim() ? `*Detalhes/Tema:* ${payload.details.trim()}` : '',
        '',
        `Origem / Portfólio: ${BRAND.instagramUrl}`,
        `Poderia confirmar disponibilidade e valor final?`,
      ]
    : [
        `Hello Martha! I visited the *Happy Box by Martha* website and would like to inquire about an order:`,
        '',
        `*Name:* ${payload.name.trim()}`,
        `*Selected reference:* ${payload.reference.trim()}`,
        payload.category ? `*Category:* ${payload.category}` : '',
        payload.addons.length ? `*Add-ons:* ${payload.addons.join(', ')}` : '',
        payload.date ? `*Preferred date:* ${payload.date}` : '',
        payload.region ? `*Area:* ${payload.region}` : '',
        payload.details.trim() ? `*Theme/Details:* ${payload.details.trim()}` : '',
        '',
        `Source / Portfolio: ${BRAND.instagramUrl}`,
        `Could you please confirm date availability and final pricing?`,
      ];

  return lines.filter((line, idx, arr) => {
    if (line !== '') return true;
    return arr[idx - 1] !== '';
  }).join('\n');
}

export function buildGeneralWhatsappUrl(locale: Locale): string {
  const message =
    locale === 'pt'
      ? `Olá Martha! Vim pelo site da *Happy Box by Martha* e gostaria de verificar disponibilidade para uma encomenda.`
      : `Hello Martha! I visited the *Happy Box by Martha* website and would like to check availability for an order.`;
  return buildWhatsappUrl(message);
}
