export type Locale = 'pt' | 'en';

export interface Translations {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    showcase: string;
    differentials: string;
    portfolio: string;
    about: string;
    faq: string;
    order: string;
    menu: string;
    bag: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleItalic: string;
    subtitle: string;
    locationBadge: string;
    limitedBadge: string;
    primaryCta: string;
    secondaryCta: string;
    prev: string;
    next: string;
    ringText: string;
    inspectHint: string;
  };
  showcase: {
    eyebrow: string;
    title: string;
    subtitle: string;
    pause: string;
    play: string;
    scrollPrev: string;
    scrollNext: string;
    customizeBtn: string;
    formBtn: string;
    fullMenuBtn: string;
    priceFrom: string;
    priceConsult: string;
  };
  editorial: {
    eyebrow: string;
    title: string;
    body: string;
    marquee: string;
    cta: string;
  };
  differentials: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cta: string;
  };
  portfolio: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filters: {
      all: string;
      happyBox: string;
      loveBox: string;
      breakfast: string;
      partyKit: string;
    };
    viewDetails: string;
    chooseRef: string;
    openInstagram: string;
    creditNote: string;
    closeLightbox: string;
  };
  about: {
    eyebrow: string;
    quote: string;
    body: string;
    signature: string;
    location: string;
    instagramLabel: string;
    whatsappLabel: string;
  };
  socialProof: {
    eyebrow: string;
    title: string;
    subtitle: string;
    stat1Label: string;
    stat2Label: string;
    stat3Label: string;
    highlightTag: string;
    highlightTitle: string;
    highlightBody: string;
    highlightSource: string;
    themesTitle: string;
    instagramCta: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  orderForm: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ringLeft: string;
    ringRight: string;
    nameLabel: string;
    namePlaceholder: string;
    referenceLabel: string;
    referencePlaceholder: string;
    referenceHint: string;
    categoryLabel: string;
    addonsLabel: string;
    dateLabel: string;
    regionLabel: string;
    regionOptions: {
      northeast: string;
      philly: string;
      nj: string;
      other: string;
    };
    detailsLabel: string;
    detailsPlaceholder: string;
    confirmationNote: string;
    submitBtn: string;
    copyBtn: string;
    copiedMsg: string;
    validationError: string;
    readyNotice: string;
    openAgainBtn: string;
  };
  productModal: {
    close: string;
    optionLabel: string;
    themeLabel: string;
    themePlaceholder: string;
    addonsLabel: string;
    estimatedLabel: string;
    consultNote: string;
    addToBagBtn: string;
    directWhatsappBtn: string;
    addedFeedback: string;
  };
  menuModal: {
    eyebrow: string;
    title: string;
    close: string;
    tabs: {
      boxes: string;
      kits: string;
      extras: string;
    };
    note: string;
    whatsappCta: string;
  };
  bagDrawer: {
    eyebrow: string;
    title: string;
    close: string;
    emptyTitle: string;
    emptyBody: string;
    browseBtn: string;
    remove: string;
    clear: string;
    subtotalLabel: string;
    consultIncluded: string;
    confirmationHint: string;
    finishBtn: string;
  };
  footer: {
    tagline: string;
    area: string;
    navTitle: string;
    contactTitle: string;
    hoursNote: string;
    backToTop: string;
    rights: string;
  };
  floatingWhatsapp: {
    label: string;
    tooltip: string;
  };
}

export const TRANSLATIONS: Record<Locale, Translations> = {
  pt: {
    meta: {
      title: 'Happy Box by Martha — Festa na Caixa, Bolos & Presentes em Northeast Philadelphia & NJ',
      description:
        'Festa na Caixa, Happy Box personalizada, Forever Love Box com música em QR Code, Kit Festa, café da manhã e bolos artesanais em Northeast Philadelphia e New Jersey.',
    },
    nav: {
      showcase: 'Vitrine',
      differentials: 'Diferenciais',
      portfolio: 'Portfólio',
      about: 'Sobre',
      faq: 'Dúvidas',
      order: 'Encomendar',
      menu: 'Cardápio',
      bag: 'Sua Box',
      openMenu: 'Abrir menu de navegação',
      closeMenu: 'Fechar menu de navegação',
    },
    hero: {
      eyebrow: 'Northeast Philadelphia · Philadelphia & New Jersey',
      titleLine1: 'Caixas criadas para',
      titleItalic: 'emocionar quem você ama',
      subtitle:
        'Festa na Caixa, bolos artesanais, docinhos, salgadinhos, cestas de café da manhã e presentes afetivos com música personalizada em QR Code.',
      locationBadge: 'Entrega em Philadelphia & NJ',
      limitedBadge: 'Vagas limitadas por semana',
      primaryCta: 'Montar minha Happy Box',
      secondaryCta: 'Ver vitrine',
      prev: 'Anterior',
      next: 'Próximo',
      ringText: 'HAPPY BOX BY MARTHA • FESTA NA CAIXA • PRESENTES • ',
      inspectHint: 'Clique para personalizar',
    },
    showcase: {
      eyebrow: 'Coleção artesanal',
      title: 'Vitrine Happy Box',
      subtitle:
        'Escolha uma criação para personalizar tema, tamanho e adicionais — ou leve sua referência direto para o formulário de encomenda.',
      pause: 'Pausar esteira',
      play: 'Ativar esteira',
      scrollPrev: 'Ver item anterior',
      scrollNext: 'Ver próximo item',
      customizeBtn: 'Personalizar',
      formBtn: 'Levar ao formulário',
      fullMenuBtn: 'Ver cardápio & valores divulgados',
      priceFrom: 'A partir de',
      priceConsult: 'Sob consulta',
    },
    editorial: {
      eyebrow: 'Experiência afetiva sob medida',
      title: 'Mais do que bolo e doces: uma surpresa pensada em cada detalhe.',
      body: 'Cada Happy Box reúne sabor brasileiro feito com carinho, paleta e painel no tema do homenageado, laço de cetim e — se você quiser emocionar ainda mais — varal de fotos Polaroid, flores naturais e música exclusiva em QR Code.',
      marquee:
        'HAPPY BOX BY MARTHA · MÚSICA PERSONALIZADA EM QR CODE · FESTA NA CAIXA · NORTHEAST PHILADELPHIA & NJ · ',
      cta: 'Solicitar orçamento no WhatsApp',
    },
    differentials: {
      eyebrow: 'Por que escolher a Martha',
      title: 'Três assinaturas que tornam o presente inesquecível',
      subtitle:
        'Diferenciais reais presentes nas encomendas publicadas em @happybox_bymartha.',
      cta: 'Consultar esta opção',
    },
    portfolio: {
      eyebrow: 'Trabalhos & temas reais',
      title: 'Portfólio de criações',
      subtitle:
        'Inspire-se nos estilos que já entregamos em Philadelphia e New Jersey. Todas as imagens deste site foram recriadas em estúdio com base nas produções reais do Instagram.',
      filters: {
        all: 'Todos',
        happyBox: 'Festa na Caixa',
        loveBox: 'Box Love',
        breakfast: 'Café & Roça',
        partyKit: 'Kit Festa & Bolos',
      },
      viewDetails: 'Ampliar referência',
      chooseRef: 'Escolher esta referência',
      openInstagram: 'Ver no @happybox_bymartha',
      creditNote: 'Inspiração recriada a partir do portfólio real em',
      closeLightbox: 'Fechar visualização',
    },
    about: {
      eyebrow: 'Quem faz cada caixa',
      quote:
        '“Preparada para emocionar quem você ama — com carinho, sabor brasileiro e detalhes pensados para a sua história.”',
      body: 'À frente da Happy Box by Martha em Northeast Philadelphia, Martha prepara cada pedido de forma próxima e artesanal, conciliando a produção com outro trabalho. Por isso, a agenda semanal tem vagas limitadas e datas comemorativas costumam encerrar cedo.',
      signature: 'Martha · Happy Box by Martha',
      location: 'Northeast Philadelphia · Atendendo Philadelphia & New Jersey',
      instagramLabel: 'Instagram',
      whatsappLabel: 'WhatsApp',
    },
    socialProof: {
      eyebrow: 'Provas verificáveis',
      title: 'Trabalho real, público fiel e agenda concorrida',
      subtitle:
        'Sem depoimentos inventados: compartilhamos apenas fatos, publicações e registros reais visíveis em @happybox_bymartha.',
      stat1Label: 'Publicações reais no Instagram',
      stat2Label: 'Regiões atendidas nos EUA',
      stat3Label: 'Agenda de dezembro encerrada',
      highlightTag: 'Registro real · Post no Instagram',
      highlightTitle: 'Música personalizada que emociona antes mesmo da surpresa',
      highlightBody:
        'No perfil oficial, Martha compartilha um pedido real de cliente solicitando a música personalizada com antecedência para ensaiar a surpresa — além da letra escrita especialmente para a homenageada e entregue junto com a Happy Box.',
      highlightSource: 'Ver publicações reais em @happybox_bymartha',
      themesTitle: 'Temas reais já entregues',
      instagramCta: 'Abrir perfil no Instagram',
    },
    faq: {
      eyebrow: 'Perguntas frequentes',
      title: 'Tudo antes de fazer sua encomenda',
      subtitle:
        'Respostas diretas baseadas nas condições divulgadas pela Happy Box by Martha.',
    },
    orderForm: {
      eyebrow: 'Encomendas & disponibilidade',
      title: 'Monte seu pedido no WhatsApp',
      subtitle:
        'Preencha apenas o essencial. A mensagem já vai formatada para o WhatsApp da Martha (+1 609 736-3641) para confirmar data, tema e entrega.',
      ringLeft: 'HAPPY BOX BY MARTHA • RESERVE SUA DATA • ',
      ringRight: 'PHILADELPHIA & NJ • FEITO COM AMOR • ',
      nameLabel: 'Seu nome *',
      namePlaceholder: 'Ex.: Camila Souza',
      referenceLabel: 'Modelo ou referência escolhida (editável)',
      referencePlaceholder: 'Ex.: Forever Love Box com QR Code',
      referenceHint: 'Ao escolher um item na vitrine ou portfólio, este campo é preenchido automaticamente.',
      categoryLabel: 'Categoria principal',
      addonsLabel: 'Adicionais desejados (opcional)',
      dateLabel: 'Data desejada',
      regionLabel: 'Cidade / região',
      regionOptions: {
        northeast: 'Northeast Philadelphia',
        philly: 'Outras áreas de Philadelphia',
        nj: 'New Jersey',
        other: 'Outra região (consultar)',
      },
      detailsLabel: 'Tema, cores, dedicatória ou detalhes',
      detailsPlaceholder:
        'Conte o tema desejado, se haverá nome no painel, sabores preferidos ou observações da surpresa...',
      confirmationNote:
        'Como funciona: ao clicar no botão abaixo, abrimos seu WhatsApp com o pedido pronto. A disponibilidade da data e o valor final são confirmados diretamente pela Martha.',
      submitBtn: 'Enviar pedido pelo WhatsApp',
      copyBtn: 'Copiar mensagem',
      copiedMsg: 'Mensagem copiada!',
      validationError: 'Informe seu nome e o modelo/referência desejada para montar a mensagem.',
      readyNotice: 'Mensagem pronta para o WhatsApp da Martha.',
      openAgainBtn: 'Abrir WhatsApp novamente',
    },
    productModal: {
      close: 'Fechar personalização',
      optionLabel: 'Escolha a versão / opção',
      themeLabel: 'Tema ou nome para o painel (opcional)',
      themePlaceholder: 'Ex.: Boteco da Ana, Dourado & Preto, Flores...',
      addonsLabel: 'Adicionais especiais',
      estimatedLabel: 'Referência de valor',
      consultNote: 'Valor confirmado com a Martha conforme tema, tamanho e entrega.',
      addToBagBtn: 'Adicionar à Sua Box',
      directWhatsappBtn: 'Pedir direto no WhatsApp',
      addedFeedback: 'Adicionado à Sua Box!',
    },
    menuModal: {
      eyebrow: 'Tabela de referência',
      title: 'Cardápio & Valores Divulgados',
      close: 'Fechar cardápio',
      tabs: {
        boxes: 'Happy Boxes',
        kits: 'Kit Festa & Bolos',
        extras: 'Adicionais',
      },
      note: 'Valores listados com base nas publicações oficiais em @happybox_bymartha. Itens sem valor fixo são cotados sob consulta de acordo com tema, tamanho e região de entrega.',
      whatsappCta: 'Consultar data no WhatsApp',
    },
    bagDrawer: {
      eyebrow: 'Seu pedido personalizado',
      title: 'Sua Box',
      close: 'Fechar Sua Box',
      emptyTitle: 'Sua box ainda está vazia',
      emptyBody: 'Explore a vitrine ou o portfólio para adicionar uma criação e enviar tudo junto pelo WhatsApp.',
      browseBtn: 'Explorar vitrine',
      remove: 'Remover',
      clear: 'Limpar seleção',
      subtotalLabel: 'Estimativa itens tabelados',
      consultIncluded: '+ itens sob consulta a confirmar',
      confirmationHint:
        'A reserva só é confirmada após validação de data, disponibilidade e valor final diretamente com a Martha no WhatsApp (+1 609 736-3641).',
      finishBtn: 'Finalizar no WhatsApp',
    },
    footer: {
      tagline: 'Bolos, doces, kits de festa, Festa na Caixa e presentes para emocionar.',
      area: 'Northeast Philadelphia · Entregas em Philadelphia & New Jersey',
      navTitle: 'Navegação',
      contactTitle: 'Contato direto',
      hoursNote: 'Encomendas limitadas · Reserve com antecedência',
      backToTop: 'Voltar ao topo',
      rights: '© 2026 Happy Box by Martha. Todos os direitos reservados.',
    },
    floatingWhatsapp: {
      label: 'Chamar Happy Box by Martha no WhatsApp',
      tooltip: 'Encomendar no WhatsApp',
    },
  },
  en: {
    meta: {
      title: 'Happy Box by Martha — Party in a Box, Cakes & Gifts in Northeast Philadelphia & NJ',
      description:
        'Custom Brazilian Party in a Box (Festa na Caixa), Forever Love Box with QR Code song, Party Kits, breakfast gift boxes, and artisan cakes in Northeast Philadelphia & New Jersey.',
    },
    nav: {
      showcase: 'Showcase',
      differentials: 'Highlights',
      portfolio: 'Portfolio',
      about: 'About',
      faq: 'FAQ',
      order: 'Order',
      menu: 'Menu',
      bag: 'Your Box',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      eyebrow: 'Northeast Philadelphia · Philadelphia & New Jersey',
      titleLine1: 'Gift boxes crafted to',
      titleItalic: 'move the ones you love',
      subtitle:
        'Brazilian Party in a Box, custom cakes, brigadeiros, savory bites, breakfast gift boxes, and keepsake gifts featuring custom QR Code songs.',
      locationBadge: 'Serving Philadelphia & NJ',
      limitedBadge: 'Limited weekly spots',
      primaryCta: 'Build my Happy Box',
      secondaryCta: 'Explore showcase',
      prev: 'Previous',
      next: 'Next',
      ringText: 'HAPPY BOX BY MARTHA • PARTY IN A BOX • GIFTS • ',
      inspectHint: 'Click to customize',
    },
    showcase: {
      eyebrow: 'Artisan collection',
      title: 'Happy Box Showcase',
      subtitle:
        'Select any creation to customize theme, size, and add-ons — or send your favorite reference straight to the order form.',
      pause: 'Pause carousel',
      play: 'Play carousel',
      scrollPrev: 'View previous item',
      scrollNext: 'View next item',
      customizeBtn: 'Customize',
      formBtn: 'Send to form',
      fullMenuBtn: 'View menu & published pricing',
      priceFrom: 'Starting at',
      priceConsult: 'Quote on request',
    },
    editorial: {
      eyebrow: 'Heartfelt bespoke gifting',
      title: 'More than cake and sweets: a surprise crafted in every detail.',
      body: 'Every Happy Box blends homemade Brazilian flavor, custom colors and backdrop panels, satin ribbon finishing, and optional upgrades like Polaroid photo strings, fresh natural flowers, and a custom QR Code song.',
      marquee:
        'HAPPY BOX BY MARTHA · CUSTOM QR CODE SONGS · PARTY IN A BOX · NORTHEAST PHILADELPHIA & NJ · ',
      cta: 'Request a quote on WhatsApp',
    },
    differentials: {
      eyebrow: 'Why choose Martha',
      title: 'Three signatures that make every gift unforgettable',
      subtitle:
        'Verified differentiators featured across orders shared on @happybox_bymartha.',
      cta: 'Inquire about this option',
    },
    portfolio: {
      eyebrow: 'Real themes & inspiration',
      title: 'Portfolio of creations',
      subtitle:
        'Browse styles previously delivered across Philadelphia and New Jersey. Website photography was studio-recreated from real Instagram work.',
      filters: {
        all: 'All',
        happyBox: 'Party Box',
        loveBox: 'Love Box',
        breakfast: 'Breakfast & Farm',
        partyKit: 'Party Kit & Cakes',
      },
      viewDetails: 'Expand reference',
      chooseRef: 'Choose this reference',
      openInstagram: 'See on @happybox_bymartha',
      creditNote: 'Studio recreation inspired by real work on',
      closeLightbox: 'Close preview',
    },
    about: {
      eyebrow: 'The maker behind every box',
      quote:
        '“Created to touch the hearts of those you love — with homemade Brazilian flavor and details shaped around your story.”',
      body: 'From Northeast Philadelphia, Martha crafts each order personally while balancing another job. That is why weekly slots are limited and holiday calendars fill up quickly.',
      signature: 'Martha · Happy Box by Martha',
      location: 'Northeast Philadelphia · Serving Philadelphia & New Jersey',
      instagramLabel: 'Instagram',
      whatsappLabel: 'WhatsApp',
    },
    socialProof: {
      eyebrow: 'Verifiable facts',
      title: 'Real work, loyal community, limited calendar',
      subtitle:
        'No invented testimonials: we highlight only real stats, posts, and moments publicly visible on @happybox_bymartha.',
      stat1Label: 'Real Instagram posts',
      stat2Label: 'Service areas in the US',
      stat3Label: 'December calendar booked out',
      highlightTag: 'Real post · Instagram record',
      highlightTitle: 'Custom songs that bring tears before the box even opens',
      highlightBody:
        'On her official profile, Martha shares a real client requesting the custom song ahead of time so they could rehearse the surprise — paired with custom lyrics written exclusively for the honoree.',
      highlightSource: 'See real posts on @happybox_bymartha',
      themesTitle: 'Real themes already delivered',
      instagramCta: 'Open Instagram profile',
    },
    faq: {
      eyebrow: 'Frequently asked questions',
      title: 'Everything before placing your order',
      subtitle:
        'Straightforward answers based on the real conditions shared by Happy Box by Martha.',
    },
    orderForm: {
      eyebrow: 'Orders & availability',
      title: 'Build your order on WhatsApp',
      subtitle:
        'Fill in only what matters. Your message opens pre-formatted on Martha’s WhatsApp (+1 609 736-3641) to confirm date, theme, and delivery.',
      ringLeft: 'HAPPY BOX BY MARTHA • BOOK YOUR DATE • ',
      ringRight: 'PHILADELPHIA & NJ • MADE WITH LOVE • ',
      nameLabel: 'Your name *',
      namePlaceholder: 'e.g., Sarah Miller',
      referenceLabel: 'Selected model or reference (editable)',
      referencePlaceholder: 'e.g., Forever Love Box with QR Code',
      referenceHint: 'Picking a product or portfolio item automatically updates this field.',
      categoryLabel: 'Main category',
      addonsLabel: 'Desired add-ons (optional)',
      dateLabel: 'Preferred date',
      regionLabel: 'City / area',
      regionOptions: {
        northeast: 'Northeast Philadelphia',
        philly: 'Other Philadelphia areas',
        nj: 'New Jersey',
        other: 'Other area (inquire)',
      },
      detailsLabel: 'Theme, colors, dedication or notes',
      detailsPlaceholder:
        'Share your theme idea, name for the backdrop panel, preferred flavors, or surprise instructions...',
      confirmationNote:
        'How it works: clicking below opens WhatsApp with your ready-made request. Date availability and final pricing are confirmed directly with Martha.',
      submitBtn: 'Send order via WhatsApp',
      copyBtn: 'Copy message',
      copiedMsg: 'Message copied!',
      validationError: 'Please enter your name and selected model/reference to prepare your message.',
      readyNotice: 'Your WhatsApp message for Martha is ready.',
      openAgainBtn: 'Open WhatsApp again',
    },
    productModal: {
      close: 'Close customization',
      optionLabel: 'Select version / option',
      themeLabel: 'Theme or name for backdrop (optional)',
      themePlaceholder: 'e.g., Black & Gold, Floral, Birthday name...',
      addonsLabel: 'Signature add-ons',
      estimatedLabel: 'Price reference',
      consultNote: 'Final quote confirmed with Martha based on theme, size, and delivery.',
      addToBagBtn: 'Add to Your Box',
      directWhatsappBtn: 'Order directly on WhatsApp',
      addedFeedback: 'Added to Your Box!',
    },
    menuModal: {
      eyebrow: 'Reference guide',
      title: 'Menu & Published Pricing',
      close: 'Close menu',
      tabs: {
        boxes: 'Happy Boxes',
        kits: 'Party Kit & Cakes',
        extras: 'Add-ons',
      },
      note: 'Prices shown come directly from @happybox_bymartha posts. Items without a posted price are quoted on request based on theme, size, and delivery location.',
      whatsappCta: 'Check date on WhatsApp',
    },
    bagDrawer: {
      eyebrow: 'Your custom selection',
      title: 'Your Box',
      close: 'Close Your Box',
      emptyTitle: 'Your box is currently empty',
      emptyBody: 'Explore the showcase or portfolio to add items and send your complete request on WhatsApp.',
      browseBtn: 'Browse showcase',
      remove: 'Remove',
      clear: 'Clear selection',
      subtotalLabel: 'Published-item estimate',
      consultIncluded: '+ quoted items to confirm',
      confirmationHint:
        'Orders are confirmed only after Martha verifies date availability and final pricing directly on WhatsApp (+1 609 736-3641).',
      finishBtn: 'Checkout via WhatsApp',
    },
    footer: {
      tagline: 'Cakes, Brazilian sweets, party kits, Party in a Box, and heartfelt gifts.',
      area: 'Northeast Philadelphia · Serving Philadelphia & New Jersey',
      navTitle: 'Navigation',
      contactTitle: 'Direct contact',
      hoursNote: 'Limited weekly spots · Book in advance',
      backToTop: 'Back to top',
      rights: '© 2026 Happy Box by Martha. All rights reserved.',
    },
    floatingWhatsapp: {
      label: 'Message Happy Box by Martha on WhatsApp',
      tooltip: 'Order on WhatsApp',
    },
  },
};
