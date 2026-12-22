import type { Locale } from './i18n';

export const BRAND = {
  name: 'Happy Box by Martha',
  handle: '@happybox_bymartha',
  instagramUrl: 'https://www.instagram.com/happybox_bymartha',
  whatsappNumber: '16097363641',
  whatsappDisplay: '+1 (609) 736-3641',
  locationShort: 'Northeast Philadelphia',
  serviceArea: 'Philadelphia & New Jersey',
  postsCount: '74+',
} as const;

export interface LocalizedText {
  pt: string;
  en: string;
}

export interface ProductOption {
  id: string;
  label: LocalizedText;
  price: number | null;
  priceLabel: LocalizedText;
}

export interface AddonItem {
  id: string;
  label: LocalizedText;
  shortDesc: LocalizedText;
}

export type ProductCategory = 'happyBox' | 'loveBox' | 'breakfast' | 'partyKit';

export interface ProductItem {
  id: string;
  category: ProductCategory;
  badge: LocalizedText;
  name: LocalizedText;
  shortDesc: LocalizedText;
  longDesc: LocalizedText;
  image: string;
  startingPrice: number | null;
  priceDisplay: LocalizedText;
  includes: { pt: string[]; en: string[] };
  options: ProductOption[];
  instagramRef: string;
}

export interface HeroSlide {
  id: string;
  productId: string;
  eyebrow: LocalizedText;
  title: LocalizedText;
  priceTag: LocalizedText;
  image: string;
  alt: LocalizedText;
}

export interface DifferentialItem {
  number: string;
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  bullets: { pt: string[]; en: string[] };
  image: string;
  referenceLabel: LocalizedText;
}

export interface PortfolioItem {
  id: string;
  productId: string;
  category: ProductCategory;
  tag: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  image: string;
  priceNote: LocalizedText;
  instagramUrl: string;
}

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export const ADDONS: AddonItem[] = [
  {
    id: 'qr-song',
    label: {
      pt: 'Música personalizada + Placa QR Code',
      en: 'Custom song + QR Code plaque',
    },
    shortDesc: {
      pt: 'Letra feita sob medida (“Dê play na nossa música ♥”).',
      en: 'Custom-written lyrics (“Press play on our song ♥”).',
    },
  },
  {
    id: 'polaroid-lights',
    label: {
      pt: 'Varal de fotos Polaroid + luzes de fada',
      en: 'Polaroid photo string + LED fairy lights',
    },
    shortDesc: {
      pt: 'Miniprendedores e iluminação quente dentro da caixa.',
      en: 'Mini clothespins and warm fairy lights inside the lid.',
    },
  },
  {
    id: 'fresh-flowers',
    label: {
      pt: 'Flores naturais frescas',
      en: 'Fresh natural flowers',
    },
    shortDesc: {
      pt: 'Arranjo delicado para completar o presente.',
      en: 'Fresh floral touch curated for the box.',
    },
  },
  {
    id: 'balloon-arch',
    label: {
      pt: 'Arco de balões na paleta do tema',
      en: 'Matching mini balloon arch',
    },
    shortDesc: {
      pt: 'Combinação de cores conforme o painel.',
      en: 'Balloon colors matched to your custom theme.',
    },
  },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-happy-box',
    productId: 'happy-box-classica',
    eyebrow: { pt: 'Carro-chefe · A partir de $60', en: 'Signature · Starting at $60' },
    title: { pt: 'Happy Box Clássica', en: 'Classic Happy Box' },
    priceTag: { pt: 'A partir de $60', en: 'From $60' },
    image: '/images/hero-happy-box.jpg',
    alt: {
      pt: 'Happy Box preto fosco aberta com laço dourado, bolo branco de rosetas, brigadeiros e salgadinhos',
      en: 'Open matte black Happy Box with gold ribbon, white rosette cake, brigadeiros and golden savory bites',
    },
  },
  {
    id: 'slide-forever-love',
    productId: 'forever-love-box',
    eyebrow: { pt: 'Com QR Code musical', en: 'With QR Code Song' },
    title: { pt: 'Forever Love Box', en: 'Forever Love Box' },
    priceTag: { pt: 'Sob consulta', en: 'Custom quote' },
    image: '/images/hero-forever-love.jpg',
    alt: {
      pt: 'Forever Love Box iluminada com luzes de fada, varal de fotos Polaroid, placa QR Code e bolo com laço',
      en: 'Forever Love Box lit with warm fairy lights, Polaroid string, QR code plaque and glazed cake',
    },
  },
  {
    id: 'slide-kit-festa',
    productId: 'kit-festa',
    eyebrow: { pt: 'Valor divulgado · $150', en: 'Published price · $150' },
    title: { pt: 'Kit Festa Completo', en: 'Complete Party Kit' },
    priceTag: { pt: '$150 completo', en: '$150 complete' },
    image: '/images/hero-kit-festa.jpg',
    alt: {
      pt: 'Kit Festa com bolo branco de 1 kg, brigadeiros artesanais e salgadinhos dourados',
      en: 'Party Kit featuring a 1 kg white cake, gourmet brigadeiros and golden Brazilian savory bites',
    },
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'happy-box-classica',
    category: 'happyBox',
    badge: { pt: 'Mais pedida', en: 'Most requested' },
    name: { pt: 'Happy Box Clássica', en: 'Classic Happy Box' },
    shortDesc: {
      pt: 'Festa na caixa com painel temático, bolo com topper dourado, docinhos e salgadinhos.',
      en: 'Party in a box with themed backdrop, topped cake, brigadeiros and savory bites.',
    },
    longDesc: {
      pt: 'Nossa Festa na Caixa em embalagem dividida (preta, creme ou rosada), com painel redondo personalizado, bolo confeitado com topper dourado, bandeja de brigadeiros e beijinhos, salgadinhos brasileiros e acabamento com laço de cetim.',
      en: 'Our signature divided Party in a Box (black, ivory, or blush-trimmed) featuring a custom round backdrop panel, frosted cake with gold topper, brigadeiros & beijinhos, golden Brazilian savory bites, and satin ribbon wrap.',
    },
    image: '/images/hero-happy-box.jpg',
    startingPrice: 60,
    priceDisplay: { pt: '$60', en: '$60' },
    includes: {
      pt: [
        'Bolo confeitado com topper dourado',
        'Docinhos (brigadeiro, beijinho/ninho e bicho de pé)',
        'Salgadinhos dourados (coxinhas e bolinhas)',
        'Painel temático redondo e laço de cetim',
      ],
      en: [
        'Frosted cake with gold topper',
        'Brazilian sweets (brigadeiro, beijinho, bicho de pé)',
        'Golden savory bites (coxinhas & cheese balls)',
        'Custom round theme panel and satin bow',
      ],
    },
    options: [
      {
        id: 'classic-60',
        label: { pt: 'Versão Inicial (a partir de $60)', en: 'Starter Box (from $60)' },
        price: 60,
        priceLabel: { pt: 'A partir de $60', en: 'From $60' },
      },
      {
        id: 'classic-75',
        label: { pt: 'Personalizada Intermediária (a partir de $75)', en: 'Custom Mid Box (from $75)' },
        price: 75,
        priceLabel: { pt: 'A partir de $75', en: 'From $75' },
      },
    ],
    instagramRef: BRAND.instagramUrl,
  },
  {
    id: 'forever-love-box',
    category: 'loveBox',
    badge: { pt: 'Assinatura', en: 'Signature' },
    name: { pt: 'Forever Love Box', en: 'Forever Love Box' },
    shortDesc: {
      pt: 'Caixa preta com luzes de fada, varal de fotos Polaroid e placa QR Code da música.',
      en: 'Matte black box with LED fairy lights, Polaroid string, and QR Code song plaque.',
    },
    longDesc: {
      pt: 'Criada para datas românticas, aniversários de casamento e homenagens inesquecíveis. Reúne fotos no estilo Polaroid presas no varal com luzes quentes, placa exclusiva de QR Code (“Dê play na nossa música ♥”), bolo especial, docinhos e salgadinhos.',
      en: 'Designed for anniversaries and heartfelt surprises. Features Polaroid-style photos hanging with warm LED fairy lights, an exclusive QR Code song plaque (“Press play on our song ♥”), special cake, brigadeiros, and savory bites.',
    },
    image: '/images/hero-forever-love.jpg',
    startingPrice: null,
    priceDisplay: { pt: 'Sob consulta', en: 'On request' },
    includes: {
      pt: [
        'Caixa preto fosco com luzes de fada quentes',
        'Varal com fotos Polaroid em miniprendedores',
        'Placa QR Code (“Dê play na nossa música ♥”)',
        'Bolo especial com laço, docinhos e salgadinhos',
      ],
      en: [
        'Matte black keepsake box with warm fairy lights',
        'Polaroid photo string with mini clothespins',
        'QR Code plaque (“Press play on our song ♥”)',
        'Ribbon-tied cake, sweets, and savory bites',
      ],
    },
    options: [
      {
        id: 'love-classic',
        label: { pt: 'Forever Love Box completa (sob consulta)', en: 'Full Forever Love Box (quote)' },
        price: null,
        priceLabel: { pt: 'Sob consulta', en: 'On request' },
      },
      {
        id: 'love-song',
        label: { pt: 'Com música escrita sob medida (sob consulta)', en: 'With custom-written song (quote)' },
        price: null,
        priceLabel: { pt: 'Sob consulta', en: 'On request' },
      },
    ],
    instagramRef: BRAND.instagramUrl,
  },
  {
    id: 'happy-box-grande',
    category: 'happyBox',
    badge: { pt: 'Destaque', en: 'Featured' },
    name: { pt: 'Happy Box Grande Temática', en: 'Grand Themed Happy Box' },
    shortDesc: {
      pt: 'Versão completa com arco de balões, painel redondo, bolo alto e bandeja farta.',
      en: 'Full celebration size with balloon arch, custom panel, tall cake and generous trays.',
    },
    longDesc: {
      pt: 'Ideal para comemorações marcantes em família ou com amigos. Apresentada em formato amplo com arco de balões no tema escolhido (Boteco, times, floral, religioso ou aniversário), bolo alto decorado, farta bandeja de docinhos e compartimento completo de salgadinhos.',
      en: 'Made for milestone celebrations. Generous gift-box layout framed by a matching mini balloon arch and custom round panel (Boteco, sports, floral, religious, or birthday), tall cake, abundant brigadeiros, and full savory compartment.',
    },
    image: '/images/product-themed-box.jpg',
    startingPrice: 160,
    priceDisplay: { pt: '$160', en: '$160' },
    includes: {
      pt: [
        'Arco de mini balões e painel redondo no tema',
        'Bolo alto confeitado com topper dourado',
        'Bandeja ampliada de brigadeiros e beijinhos',
        'Porção generosa de salgadinhos e embrulho celofane',
      ],
      en: [
        'Matching mini balloon arch & round theme panel',
        'Tall frosted cake with gold topper',
        'Large tray of brigadeiros & beijinhos',
        'Generous savory tray & clear cellophane wrap',
      ],
    },
    options: [
      {
        id: 'grand-160',
        label: { pt: 'Happy Box Grande (a partir de $160)', en: 'Grand Happy Box (from $160)' },
        price: 160,
        priceLabel: { pt: 'A partir de $160', en: 'From $160' },
      },
    ],
    instagramRef: BRAND.instagramUrl,
  },
  {
    id: 'kit-festa',
    category: 'partyKit',
    badge: { pt: '100+50+1kg', en: '100+50+1kg' },
    name: { pt: 'Kit Festa Completo', en: 'Complete Party Kit' },
    shortDesc: {
      pt: '100 salgados + 50 brigadeiros + bolo de 1 kg prontos para celebrar.',
      en: '100 savory bites + 50 brigadeiros + 1 kg cake ready to celebrate.',
    },
    longDesc: {
      pt: 'O combo mais prático e farto para aniversários e encontros em casa em Philadelphia. Inclui 100 salgados brasileiros dourados, 50 brigadeiros artesanais e bolo confeitado de 1 kg. Vagas semanais limitadas — reserve com antecedência.',
      en: 'The easiest way to host a Brazilian birthday or gathering in Philadelphia. Includes 100 golden savory bites, 50 artisan brigadeiros, and a 1 kg decorated cake. Limited weekly availability — book early.',
    },
    image: '/images/hero-kit-festa.jpg',
    startingPrice: 150,
    priceDisplay: { pt: '$150', en: '$150' },
    includes: {
      pt: [
        '100 salgadinhos brasileiros variados',
        '50 brigadeiros artesanais',
        '1 bolo de festa de 1 kg decorado',
        'Retirada/entrega combinada para fim de semana',
      ],
      en: [
        '100 assorted Brazilian savory bites',
        '50 handcrafted brigadeiros',
        '1 kg decorated celebration cake',
        'Coordinated weekend pickup/delivery',
      ],
    },
    options: [
      {
        id: 'kit-150',
        label: { pt: 'Kit Festa Completo — $150', en: 'Complete Party Kit — $150' },
        price: 150,
        priceLabel: { pt: '$150', en: '$150' },
      },
    ],
    instagramRef: BRAND.instagramUrl,
  },
  {
    id: 'cesta-cafe',
    category: 'breakfast',
    badge: { pt: 'Manhã & Afeto', en: 'Morning Gift' },
    name: { pt: 'Café da Manhã & Box da Roça', en: 'Breakfast & Farm Box' },
    shortDesc: {
      pt: 'Versões Good Morning e Box da Roça com bolos, pães, sucos, canecas e mimos.',
      en: 'Good Morning & rustic Box da Roça editions with cakes, breads, juices, and mugs.',
    },
    longDesc: {
      pt: 'Surpresas quentes para começar o dia com sorriso. Escolha entre a Cesta Good Morning (sucos, canecas, chocolates, pão de queijo/salgadinhos, rosca trançada, bolo fatiado e geleia) ou a Box da Roça (bolos de milho/broas, empadas, girassol e sucos tropicais).',
      en: 'Warm morning surprises designed to delight. Choose between Good Morning (juices, mugs, chocolates, pão de queijo, braided sweet bread, sliced cake & jam) or rustic Box da Roça (cornmeal cakes, savory empadas, sunflowers & tropical juices).',
    },
    image: '/images/product-breakfast-box.jpg',
    startingPrice: null,
    priceDisplay: { pt: 'Sob consulta', en: 'On request' },
    includes: {
      pt: [
        'Painel temático Good Morning ou Box da Roça',
        'Sucos em garrafa e seleção de doces/salgados',
        'Bolos caseiros, roscas ou broas fresquinhas',
        'Canecas ou toque floral (conforme versão)',
      ],
      en: [
        'Good Morning or Box da Roça themed backdrop',
        'Bottled juices and sweet/savory selections',
        'Freshly baked breads, cakes or cornmeal loaves',
        'Mugs or fresh flower accents (per edition)',
      ],
    },
    options: [
      {
        id: 'good-morning',
        label: { pt: 'Cesta Good Morning (sob consulta)', en: 'Good Morning Box (quote)' },
        price: null,
        priceLabel: { pt: 'Sob consulta', en: 'On request' },
      },
      {
        id: 'box-roca',
        label: { pt: 'Box da Roça rústica (sob consulta)', en: 'Rustic Box da Roça (quote)' },
        price: null,
        priceLabel: { pt: 'Sob consulta', en: 'On request' },
      },
    ],
    instagramRef: BRAND.instagramUrl,
  },
  {
    id: 'bolos-presenteaveis',
    category: 'partyKit',
    badge: { pt: 'Presentes', en: 'Gifting' },
    name: { pt: 'Bolos Presenteáveis & Tortas', en: 'Giftable Cakes & Pies' },
    shortDesc: {
      pt: 'Bolos com laço de cetim de poá, bolos de aniversário, tortas e empadas.',
      en: 'Ribbon-wrapped giftable cakes, birthday cakes, pies, and savory empadas.',
    },
    longDesc: {
      pt: 'Quando você quer presentear com charme em uma embalagem pronta para entrega. Trabalhamos com bolos presenteáveis de calda brilhante amarrados com laço de poá, bolos personalizados de aniversário, tortas doces (abacaxi e chocolate), tortas salgadas e empadas sob encomenda.',
      en: 'Gift-ready indulgence wrapped for instant smiles. Available as glossy glazed gift cakes with polka-dot satin bows, custom birthday cakes, sweet pies (pineapple & chocolate), savory pies, and empadas made to order.',
    },
    image: '/images/product-gift-cake.jpg',
    startingPrice: null,
    priceDisplay: { pt: 'Sob consulta', en: 'On request' },
    includes: {
      pt: [
        'Embalagem presenteável com tampa transparente',
        'Laço de cetim artesanal (ex.: poá rosa ou dourado)',
        'Cobertura e sabor definidos na consulta',
        'Opções ocasionais à pronta entrega no Instagram',
      ],
      en: [
        'Gift-ready container with crystal-clear dome lid',
        'Artisan satin ribbon bow (polka-dot or gold)',
        'Flavors and frosting confirmed during inquiry',
        'Occasional ready-to-go drops on Instagram',
      ],
    },
    options: [
      {
        id: 'gift-cake',
        label: { pt: 'Bolo Presenteável com laço (sob consulta)', en: 'Giftable Cake with bow (quote)' },
        price: null,
        priceLabel: { pt: 'Sob consulta', en: 'On request' },
      },
      {
        id: 'pies-savory',
        label: { pt: 'Tortas doces, salgadas ou empadas (sob consulta)', en: 'Sweet/savory pies or empadas (quote)' },
        price: null,
        priceLabel: { pt: 'Sob consulta', en: 'On request' },
      },
    ],
    instagramRef: BRAND.instagramUrl,
  },
];

export const DIFFERENTIALS: DifferentialItem[] = [
  {
    number: '01',
    id: 'qr-song',
    title: {
      pt: 'Música personalizada em QR Code',
      en: 'Custom song with QR Code plaque',
    },
    description: {
      pt: 'Muito além de um cartão comum: a homenagem ganha letra exclusiva e uma placa em pé dentro da caixa (“Dê play na nossa música ♥”).',
      en: 'Beyond a greeting card: your surprise comes with custom-written lyrics and a standing plaque right inside the box (“Press play on our song ♥”).',
    },
    bullets: {
      pt: ['Letra feita para a história do presenteado', 'Placa preta e dourada pronta para escanear', 'Ideal para aniversários, casais e datas especiais'],
      en: ['Lyrics crafted around your personal story', 'Black-and-gold plaque ready to scan', 'Ideal for birthdays, couples, and milestones'],
    },
    image: '/images/hero-forever-love.jpg',
    referenceLabel: {
      pt: 'Quero saber sobre Música Personalizada + QR Code',
      en: 'I want to inquire about Custom Song + QR Code',
    },
  },
  {
    number: '02',
    id: 'custom-theme',
    title: {
      pt: 'Tema sob medida, Polaroids & flores',
      en: 'Bespoke themes, Polaroids & flowers',
    },
    description: {
      pt: 'Cada caixa nasce da personalidade de quem vai receber: painel redondo, arco de balões, varal de fotos com luzes quentes e opção de flores naturais.',
      en: 'Every box mirrors the honoree: custom round panel, balloon arch, warm fairy-light Polaroid string, and optional fresh natural flowers.',
    },
    bullets: {
      pt: ['Temas Boteco, times, floral, religioso, café e mais', 'Varal de fotos com miniprendedores e LED quente', 'Toque especial opcional com flores naturais'],
      en: ['Boteco, sports, floral, religious, breakfast & more', 'Mini clothespin photo string with warm LEDs', 'Optional fresh natural flower arrangement'],
    },
    image: '/images/portfolio-floral-box.jpg',
    referenceLabel: {
      pt: 'Quero personalizar tema, fotos ou flores naturais',
      en: 'I want to customize theme, Polaroids or fresh flowers',
    },
  },
  {
    number: '03',
    id: 'limited-artisan',
    title: {
      pt: 'Produção artesanal com vagas limitadas',
      en: 'Small-batch craft & limited slots',
    },
    description: {
      pt: 'Cada encomenda é feita pessoalmente pela Martha em Northeast Philadelphia — atendendo também New Jersey com agendamento prévio.',
      en: 'Each order is handcrafted personally by Martha in Northeast Philadelphia — serving New Jersey too with advance booking.',
    },
    bullets: {
      pt: ['Atendimento próximo direto pelo WhatsApp', 'Agenda limitada por semana para manter o padrão', 'Datas festivas encerram cedo — reserve antes'],
      en: ['Direct personal attention via WhatsApp', 'Limited weekly capacity to protect quality', 'Holiday calendars fill quickly — book early'],
    },
    image: '/images/product-themed-box.jpg',
    referenceLabel: {
      pt: 'Quero verificar disponibilidade de data na agenda',
      en: 'I want to check date availability',
    },
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'port-classic-gold',
    productId: 'happy-box-classica',
    category: 'happyBox',
    tag: { pt: 'Festa na Caixa', en: 'Party Box' },
    title: { pt: 'Happy Box Preto & Dourado', en: 'Black & Gold Happy Box' },
    description: {
      pt: 'Caixa preto fosco com laço de cetim dourado, bolo branco com rosetas, brigadeiros, beijinhos e salgadinhos.',
      en: 'Matte black box with gold satin bow, white rosette cake, brigadeiros, beijinhos, and savory bites.',
    },
    image: '/images/hero-happy-box.jpg',
    priceNote: { pt: 'A partir de $60', en: 'From $60' },
    instagramUrl: BRAND.instagramUrl,
  },
  {
    id: 'port-forever-love',
    productId: 'forever-love-box',
    category: 'loveBox',
    tag: { pt: 'Box Love', en: 'Love Box' },
    title: { pt: 'Forever Love Box · QR Code', en: 'Forever Love Box · QR Code' },
    description: {
      pt: 'Luzes de fada, varal de fotos Polaroid, placa QR Code musical e bolo com calda brilhante e laço.',
      en: 'Warm fairy lights, Polaroid string, musical QR Code plaque, and glossy ribbon-wrapped cake.',
    },
    image: '/images/hero-forever-love.jpg',
    priceNote: { pt: 'Sob consulta', en: 'On request' },
    instagramUrl: BRAND.instagramUrl,
  },
  {
    id: 'port-boteco',
    productId: 'happy-box-grande',
    category: 'happyBox',
    tag: { pt: 'Tema Boteco', en: 'Boteco Theme' },
    title: { pt: 'Happy Box Celebração & Boteco', en: 'Boteco Celebration Happy Box' },
    description: {
      pt: 'Arco de balões em cobre, preto e dourado, bolo alto com topper, docinhos e salgadinhos.',
      en: 'Copper, black, and gold mini balloon arch, tall topped cake, sweets, and savory bites.',
    },
    image: '/images/portfolio-boteco-box.jpg',
    priceNote: { pt: 'Grande a partir de $160', en: 'Grand from $160' },
    instagramUrl: BRAND.instagramUrl,
  },
  {
    id: 'port-floral',
    productId: 'happy-box-classica',
    category: 'happyBox',
    tag: { pt: 'Flores Naturais', en: 'Fresh Flowers' },
    title: { pt: 'Happy Box Floral com Rosas', en: 'Floral Happy Box with Roses' },
    description: {
      pt: 'Composição delicada com flores naturais frescas, bolo branco com pérolas e laço de cetim.',
      en: 'Delicate styling featuring fresh natural roses, pearled white cake, and satin ribbon.',
    },
    image: '/images/portfolio-floral-box.jpg',
    priceNote: { pt: 'Sob consulta', en: 'On request' },
    instagramUrl: BRAND.instagramUrl,
  },
  {
    id: 'port-kit-festa',
    productId: 'kit-festa',
    category: 'partyKit',
    tag: { pt: 'Kit Festa', en: 'Party Kit' },
    title: { pt: 'Kit 100 Salgados + 50 Doces + Bolo', en: '100 Savory + 50 Sweets + Cake' },
    description: {
      pt: 'Combo completo com bolo de 1 kg para comemorar em casa sem preocupação.',
      en: 'Complete combo with a 1 kg cake for effortless celebrations at home.',
    },
    image: '/images/hero-kit-festa.jpg',
    priceNote: { pt: '$150 divulgado', en: '$150 published' },
    instagramUrl: BRAND.instagramUrl,
  },
  {
    id: 'port-breakfast',
    productId: 'cesta-cafe',
    category: 'breakfast',
    tag: { pt: 'Good Morning', en: 'Good Morning' },
    title: { pt: 'Cesta de Café da Manhã', en: 'Good Morning Breakfast Box' },
    description: {
      pt: 'Rosca trançada, pão de queijo, bolo fatiado, canecas, sucos em garrafa, geleia e chocolates.',
      en: 'Braided sweet bread, pão de queijo, sliced cake, mugs, bottled juices, jam, and chocolate.',
    },
    image: '/images/product-breakfast-box.jpg',
    priceNote: { pt: 'Sob consulta', en: 'On request' },
    instagramUrl: BRAND.instagramUrl,
  },
  {
    id: 'port-roca',
    productId: 'cesta-cafe',
    category: 'breakfast',
    tag: { pt: 'Box da Roça', en: 'Farm Box' },
    title: { pt: 'Box da Roça Brasileira', en: 'Rustic Brazilian Farm Box' },
    description: {
      pt: 'Girassol, broas e bolos caseiros, empadas douradas e sucos tropicais com toque rústico.',
      en: 'Sunflowers, traditional cornmeal cake, savory empadas, and tropical juices.',
    },
    image: '/images/product-box-roca.jpg',
    priceNote: { pt: 'Sob consulta', en: 'On request' },
    instagramUrl: BRAND.instagramUrl,
  },
  {
    id: 'port-gift-cake',
    productId: 'bolos-presenteaveis',
    category: 'partyKit',
    tag: { pt: 'Presenteável', en: 'Gift Cake' },
    title: { pt: 'Bolo Presenteável com Laço', en: 'Ribbon Giftable Cake' },
    description: {
      pt: 'Cobertura brilhante de chocolate e frutas vermelhas finalizado com laço de cetim de poá.',
      en: 'Mirror-glazed chocolate and berry cake finished with a blush polka-dot satin bow.',
    },
    image: '/images/product-gift-cake.jpg',
    priceNote: { pt: 'Sob consulta', en: 'On request' },
    instagramUrl: BRAND.instagramUrl,
  },
  {
    id: 'port-grand-gold',
    productId: 'happy-box-grande',
    category: 'happyBox',
    tag: { pt: 'Edição Grande', en: 'Grand Edition' },
    title: { pt: 'Happy Box Arco de Balões', en: 'Balloon Arch Happy Box' },
    description: {
      pt: 'Montagem ampla com arco orgânico preto, dourado e marfim, ideal para grandes surpresas.',
      en: 'Spacious celebration layout with black, gold, and ivory organic mini balloons.',
    },
    image: '/images/product-themed-box.jpg',
    priceNote: { pt: 'A partir de $160', en: 'From $160' },
    instagramUrl: BRAND.instagramUrl,
  },
];

export const REAL_THEMES = {
  pt: [
    'Forever Love',
    'Boteco',
    'Mengão / Flamengo',
    'Nossa Senhora das Graças',
    'Good Morning',
    'Box da Roça',
    'Gratidão / Thanksgiving',
    'Princesa',
    'Floral com Rosas',
    'Casca de Bala',
  ],
  en: [
    'Forever Love',
    'Boteco Party',
    'Flamengo Soccer',
    'Our Lady of Grace',
    'Good Morning',
    'Rustic Farm Box',
    'Thanksgiving',
    'Princess',
    'Fresh Roses Floral',
    'Custom Themes',
  ],
} as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-area',
    question: {
      pt: 'Quais regiões a Happy Box by Martha atende?',
      en: 'Which areas does Happy Box by Martha serve?',
    },
    answer: {
      pt: 'A base fica em Northeast Philadelphia, com encomendas e entregas combinadas diretamente para Philadelphia e New Jersey pelo WhatsApp +1 (609) 736-3641.',
      en: 'We are based in Northeast Philadelphia and coordinate orders and deliveries across Philadelphia and New Jersey via WhatsApp +1 (609) 736-3641.',
    },
  },
  {
    id: 'faq-lead-time',
    question: {
      pt: 'Preciso encomendar com antecedência?',
      en: 'Do I need to book in advance?',
    },
    answer: {
      pt: 'Sim. Como Martha também tem outro trabalho, as vagas semanais são limitadas e períodos como dezembro encerram a agenda com antecedência. Recomendamos reservar sua data assim que definir a surpresa.',
      en: 'Yes. Because Martha also works another job, weekly slots are limited and busy seasons like December sell out early. We recommend booking your date as soon as you decide.',
    },
  },
  {
    id: 'faq-prices',
    question: {
      pt: 'Quais são os valores iniciais divulgados?',
      en: 'What starting prices have been published?',
    },
    answer: {
      pt: 'Nas publicações oficiais do Instagram: Happy Box a partir de $60 (versões personalizadas a partir de $75), Happy Box Grande temática a partir de $160 e Kit Festa (100 salgados + 50 brigadeiros + bolo de 1 kg) por $150. Forever Love Box, cestas de café da manhã e bolos presenteáveis são cotados sob consulta.',
      en: 'From official Instagram posts: Happy Box starting at $60 (custom editions from $75), Grand Themed Happy Box from $160, and Party Kit (100 savory bites + 50 brigadeiros + 1 kg cake) for $150. Forever Love Box, breakfast boxes, and giftable cakes are quoted on request.',
    },
  },
  {
    id: 'faq-song',
    question: {
      pt: 'Como funciona a música personalizada com QR Code?',
      en: 'How does the custom QR Code song work?',
    },
    answer: {
      pt: 'Você conta a história e os detalhes de quem vai receber. Uma música com letra personalizada é preparada e acompanha a caixa em uma placa com QR Code (“Dê play na nossa música ♥”) para emocionar na hora de abrir.',
      en: 'You share the story and special memories behind the gift. A custom-written song is prepared and placed inside the box on a standing QR Code plaque (“Press play on our song ♥”) for an unforgettable reveal.',
    },
  },
  {
    id: 'faq-customize',
    question: {
      pt: 'Posso personalizar o tema, incluir fotos Polaroid ou flores naturais?',
      en: 'Can I customize the theme or add Polaroid photos and fresh flowers?',
    },
    answer: {
      pt: 'Sim! As caixas podem receber painel redondo em qualquer tema, arco de balões combinando, varal com fotos Polaroid e luzes de fada LED quentes, além da opção de flores naturais frescas.',
      en: 'Yes! Boxes can feature any custom round backdrop theme, matching mini balloons, a Polaroid photo string with warm LED fairy lights, and optional fresh natural flowers.',
    },
  },
  {
    id: 'faq-confirm',
    question: {
      pt: 'Como confirmo meu pedido pelo site?',
      en: 'How do I confirm my order from the website?',
    },
    answer: {
      pt: 'Ao finalizar sua seleção na sacola “Sua Box” ou no formulário, abrimos o WhatsApp com sua mensagem pronta. O pedido só é confirmado depois que Martha valida a disponibilidade da data, o valor final e os detalhes de entrega/retirada.',
      en: 'When you finish your selection in “Your Box” or the order form, WhatsApp opens with a pre-filled message. Your order is only confirmed once Martha verifies date availability, final pricing, and delivery/pickup details.',
    },
  },
];

export const MENU_GUIDE = {
  boxes: [
    {
      name: { pt: 'Happy Box Clássica (Inicial)', en: 'Classic Happy Box (Starter)' },
      desc: {
        pt: 'Bolo decorado, brigadeiros/beijinhos, salgadinhos dourados, painel temático e laço.',
        en: 'Decorated cake, brigadeiros/beijinhos, savory bites, themed panel & bow.',
      },
      price: { pt: 'A partir de $60', en: 'From $60' },
    },
    {
      name: { pt: 'Happy Box Personalizada', en: 'Custom Happy Box' },
      desc: {
        pt: 'Painel exclusivo, topper dourado e paleta sob medida.',
        en: 'Custom panel, gold topper, and tailored color palette.',
      },
      price: { pt: 'A partir de $75', en: 'From $75' },
    },
    {
      name: { pt: 'Happy Box Grande Temática', en: 'Grand Themed Happy Box' },
      desc: {
        pt: 'Caixa ampla com arco de balões, painel redondo, bolo alto e bandejas fartas.',
        en: 'Large box with balloon arch, round panel, tall cake & generous trays.',
      },
      price: { pt: 'A partir de $160', en: 'From $160' },
    },
    {
      name: { pt: 'Forever Love Box (Box Love)', en: 'Forever Love Box' },
      desc: {
        pt: 'Caixa preto fosco com luzes de fada, varal de Polaroids e placa QR Code musical.',
        en: 'Matte black box with fairy lights, Polaroid string & QR Code song plaque.',
      },
      price: { pt: 'Sob consulta', en: 'On request' },
    },
    {
      name: { pt: 'Cesta Good Morning / Box da Roça', en: 'Good Morning / Box da Roça' },
      desc: {
        pt: 'Café da manhã ou café rústico com bolos caseiros, pães, sucos, empadas e mimos.',
        en: 'Morning or rustic Brazilian box with cakes, breads, juices, empadas & treats.',
      },
      price: { pt: 'Sob consulta', en: 'On request' },
    },
  ],
  kits: [
    {
      name: { pt: 'Kit Festa Completo', en: 'Complete Party Kit' },
      desc: {
        pt: '100 salgados + 50 brigadeiros + bolo de festa de 1 kg.',
        en: '100 savory bites + 50 brigadeiros + 1 kg party cake.',
      },
      price: { pt: '$150', en: '$150' },
    },
    {
      name: { pt: 'Bolos Presenteáveis', en: 'Giftable Cakes' },
      desc: {
        pt: 'Bolo com cobertura brilhante, embalagem com tampa transparente e laço de poá.',
        en: 'Glazed cake in clear-lid gift container wrapped in polka-dot satin bow.',
      },
      price: { pt: 'Sob consulta', en: 'On request' },
    },
    {
      name: { pt: 'Tortas & Empadas', en: 'Sweet/Savory Pies & Empadas' },
      desc: {
        pt: 'Opções como torta de abacaxi, chocolate, torta salgada e empadas sob encomenda.',
        en: 'Options such as pineapple pie, chocolate pie, savory pie, and empadas.',
      },
      price: { pt: 'Sob consulta', en: 'On request' },
    },
  ],
  extras: [
    {
      name: { pt: 'Música Personalizada + Placa QR Code', en: 'Custom Song + QR Code Plaque' },
      desc: {
        pt: 'Letra feita especialmente para a pessoa homenageada com placa para escaneamento.',
        en: 'Bespoke lyrics for your honoree with a standing scannable plaque.',
      },
      price: { pt: 'Sob consulta', en: 'On request' },
    },
    {
      name: { pt: 'Varal de Fotos Polaroid + Luzes de Fada', en: 'Polaroid String + Fairy Lights' },
      desc: {
        pt: 'Fotos presas na tampa com miniprendedores e cordão LED quente.',
        en: 'Instant-style photos clipped inside the lid with warm LED lights.',
      },
      price: { pt: 'Sob consulta', en: 'On request' },
    },
    {
      name: { pt: 'Flores Naturais Frescas', en: 'Fresh Natural Flowers' },
      desc: {
        pt: 'Complemento floral delicado para presentear junto à Happy Box.',
        en: 'Delicate natural blooms paired with your Happy Box.',
      },
      price: { pt: 'Sob consulta', en: 'On request' },
    },
    {
      name: { pt: 'Arco de Balões Personalizado', en: 'Custom Mini Balloon Arch' },
      desc: {
        pt: 'Cores coordenadas com o painel e identidade do presente.',
        en: 'Colors matched to your backdrop panel and gift mood.',
      },
      price: { pt: 'Sob consulta', en: 'On request' },
    },
  ],
} as const;

export function getCategoryLabel(category: ProductCategory, locale: Locale): string {
  const labels: Record<ProductCategory, LocalizedText> = {
    happyBox: { pt: 'Festa na Caixa / Happy Box', en: 'Party in a Box / Happy Box' },
    loveBox: { pt: 'Forever Love Box', en: 'Forever Love Box' },
    breakfast: { pt: 'Café da Manhã & Box da Roça', en: 'Breakfast & Farm Box' },
    partyKit: { pt: 'Kit Festa & Bolos', en: 'Party Kit & Cakes' },
  };
  return labels[category][locale];
}
