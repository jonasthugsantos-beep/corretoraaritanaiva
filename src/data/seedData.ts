import type {
  Development,
  LandingPage,
  Lead,
  Property,
  SiteCategory,
  SiteSettings,
  Testimonial,
} from '../types.ts';

export const LOCAL_BROKER_EDITORIAL_IMAGE = '/images/aritana_iva_oficial.webp';

export const BRAND_IMAGES = {
  hero: '/images/hero_architecture_sinos_1794521105207.webp',
  broker: LOCAL_BROKER_EDITORIAL_IMAGE,
  brokerPortrait: LOCAL_BROKER_EDITORIAL_IMAGE,
  brokerSecondary: '/images/aritana_iva_retrato_2.webp',
  assistant: '/images/sofia_atendente_humanizada.webp',
  devReserva: '/images/dev_reserva_bosque_1794521106578.webp',
  devVista: '/images/dev_vista_universitaria_1794521106898.webp',
  interiorLiving: '/images/prop_interior_living_1794521107024.webp',
  leisureAmenities: '/images/prop_leisure_amenities_1794521107705.webp',
};

const LOCAL_ASSET_MAP: Record<string, string> = {
  hero_architecture_sinos_1794521105207: BRAND_IMAGES.hero,
  aritana_escritorio_digital_1798040823523: LOCAL_BROKER_EDITORIAL_IMAGE,
  aritana_iva_oficial: LOCAL_BROKER_EDITORIAL_IMAGE,
  aritana_iva_retrato_1: LOCAL_BROKER_EDITORIAL_IMAGE,
  aritana_iva_retrato_2: BRAND_IMAGES.brokerSecondary,
  assistant_avatar_sofia_1794569265266: BRAND_IMAGES.assistant,
  sofia_atendente_humanizada: BRAND_IMAGES.assistant,
  dev_reserva_bosque_1794521106578: BRAND_IMAGES.devReserva,
  dev_vista_universitaria_1794521106898: BRAND_IMAGES.devVista,
  prop_interior_living_1794521107024: BRAND_IMAGES.interiorLiving,
  prop_leisure_amenities_1794521107705: BRAND_IMAGES.leisureAmenities,
};

function resolveKnownLocalWebp(url: string): string | null {
  for (const [key, localPath] of Object.entries(LOCAL_ASSET_MAP)) {
    if (url.includes(key)) {
      return localPath;
    }
  }
  return null;
}

export function normalizeAssetImageUrl(url?: string): string {
  if (!url) return '';
  const trimmed = url.trim();
  if (!trimmed) return '';

  const mapped = resolveKnownLocalWebp(trimmed);
  if (mapped) {
    return mapped;
  }

  if (
    trimmed === 'https://i.postimg.cc/J7Nj4FY9/Retrato-corporativo-de-mulher-sorridente.png' ||
    trimmed === 'https://i.postimg.cc/kX3LpCsv/3524.jpg' ||
    trimmed.includes('luciana_domingos_broker') ||
    trimmed.includes('luciana_domingos_retrato')
  ) {
    return LOCAL_BROKER_EDITORIAL_IMAGE;
  }

  if (trimmed.includes('.blob.vercel-storage.com/site-assets/')) {
    return BRAND_IMAGES.hero;
  }

  if (trimmed.startsWith('/src/assets/images/')) {
    const file = trimmed.replace('/src/assets/images/', '').replace(/\.(jpg|jpeg|png)$/i, '.webp');
    return `/images/${file}`;
  }

  return trimmed;
}

export function getLocalFallbackImageUrl(url?: string): string | null {
  if (!url) return BRAND_IMAGES.hero;
  const mapped = resolveKnownLocalWebp(url);
  if (mapped) return mapped;
  if (url.includes('.blob.vercel-storage.com/site-assets/')) {
    return BRAND_IMAGES.hero;
  }
  return BRAND_IMAGES.devReserva;
}

const NOW = '2026-12-23T12:00:00.000Z';

export const DEFAULT_CATEGORIES: SiteCategory[] = [
  {
    id: 'cat_apartamento',
    name: 'Apartamento',
    slug: 'apartamento',
    kicker: 'Conforto & Localização',
    description: 'Plantas funcionais em bairros estratégicos de Petrolina e região com lazer completo.',
    image: BRAND_IMAGES.interiorLiving,
    showInMenu: true,
    showOnHome: true,
  },
  {
    id: 'cat_casa',
    name: 'Casa',
    slug: 'casa',
    kicker: 'Espaço & Privacidade',
    description: 'Residências térreas e em condomínio fechado com segurança e conforto familiar.',
    image: BRAND_IMAGES.hero,
    showInMenu: true,
    showOnHome: true,
  },
  {
    id: 'cat_sobrado',
    name: 'Sobrado',
    slug: 'sobrado',
    kicker: 'Amplitude & Design',
    description: 'Projetos modernos em dois pavimentos pensados para a luminosidade do Vale do São Francisco.',
    image: BRAND_IMAGES.devReserva,
    showInMenu: true,
    showOnHome: true,
  },
  {
    id: 'cat_cobertura',
    name: 'Cobertura',
    slug: 'cobertura',
    kicker: 'Exclusividade & Vista',
    description: 'Terraços privativos e vista privilegiada para o Rio São Francisco e a Orla de Petrolina.',
    image: BRAND_IMAGES.leisureAmenities,
    showInMenu: true,
    showOnHome: true,
  },
  {
    id: 'cat_studio',
    name: 'Studio',
    slug: 'studio',
    kicker: 'Praticidade Urbana',
    description: 'Unidades compactas e inteligentes perto do Centro, UNIVASF, FACAPE e serviços essenciais.',
    image: BRAND_IMAGES.devVista,
    showInMenu: true,
    showOnHome: true,
  },
  {
    id: 'cat_terreno',
    name: 'Terreno',
    slug: 'terreno',
    kicker: 'Construa do Seu Jeito',
    description: 'Lotes urbanos planos e terrenos em condomínio fechado para morar ou investir em Petrolina.',
    image: BRAND_IMAGES.devReserva,
    showInMenu: true,
    showOnHome: true,
  },
  {
    id: 'cat_comercial',
    name: 'Comercial',
    slug: 'comercial',
    kicker: 'Negócios & Investimento',
    description: 'Salas e pontos comerciais nos principais eixos de crescimento de Petrolina e Juazeiro.',
    image: BRAND_IMAGES.devVista,
    showInMenu: true,
    showOnHome: false,
  },
];

export const SEED_SETTINGS: SiteSettings = {
  id: 'main',
  brokerName: 'Aritana Iva',
  creci: 'CRECI 10.330',
  slogan: 'Ela administra aluguel, cuida do inquilino, evita inadimplência e resolve tudo sem dor de cabeça.',
  heroHeadline: 'Administração de imóveis, locações e negócios com segurança.',
  heroSubheadline:
    'Atuação em mais de 30 condomínios em Petrolina - PE. Gestão completa de aluguel, contratos jurídicos, garantia locatícia, regularização, financiamento, compra e venda.',
  whatsappNumber: '5587988252933',
  instagramHandle: '',
  facebookUrl: 'https://www.facebook.com/share/1FaiWNPgDd/',
  attendanceHours: 'Somente com hora marcada',
  contactEmail: 'contato@aritanaiva.com.br',
  officeAddress: 'Escritório Digital · Mais de 30 condomínios · Petrolina - PE',
  aboutTitle: 'Aritana Iva',
  aboutSubtitle: 'Administração de Imóveis e Locações · CRECI 10.330',
  aboutBio1:
    'Atuo em mais de 30 condomínios da cidade, com imóveis residenciais e comerciais, clientes satisfeitos e uma carteira fiel de administração.',
  aboutBio2:
    'Experiência em locações e prestação de serviço terceirizado para manutenções, contratos jurídicos, garantia locatícia e captação de imóveis bem cuidados. Cuido de toda a parte financeira, cobranças, repasses e ficha de cadastro do inquilino organizada — orientando o cliente locador para um contrato tranquilo e seguro para ambas as partes, da captação até a entrega das chaves.',
  aboutPhoto: LOCAL_BROKER_EDITORIAL_IMAGE,
  categories: DEFAULT_CATEGORIES,
  updatedAt: NOW,
};

export const SEED_PROPERTIES: Property[] = [
  {
    id: 'prop_orla_petrolina_3q',
    title: 'Apartamento Amplo na Orla de Petrolina com Varanda Gourmet',
    slug: 'apartamento-orla-petrolina-varanda-gourmet',
    description:
      'Residência contemporânea a poucos passos da Orla de Petrolina e do Rio São Francisco. Planta ventilada com varanda gourmet integrada, acabamento de alto padrão e lazer completo para a família.',
    propertyType: 'Apartamento',
    purpose: 'Venda',
    status: 'Disponível',
    price: 690000,
    condoFee: 520,
    iptu: 1380,
    areaSqm: 114,
    bedrooms: 3,
    suites: 2,
    bathrooms: 3,
    parkingSpaces: 2,
    city: 'Petrolina',
    neighborhood: 'Orla de Petrolina',
    address: 'Av. Cardoso de Sá · Orla de Petrolina, PE',
    nearUniversity: false,
    universityDistance: '8 min da UNIVASF Campus Centro',
    occupancyType: 'Exclusivo',
    idealForPeople: '3 a 4 pessoas (família)',
    lifestyleTags: [
      'Vista para o rio',
      'Condomínio com lazer completo',
      'Família',
      'Varanda gourmet',
    ],
    features: [
      'Varanda gourmet com vista privilegiada',
      'Porcelanato retificado nas áreas sociais',
      'Pré-instalação para ar-condicionado split em todos os ambientes',
      '2 vagas cobertas',
      'Piscina, academia e salão de festas climatizado',
    ],
    images: [
      BRAND_IMAGES.interiorLiving,
      BRAND_IMAGES.devReserva,
      BRAND_IMAGES.leisureAmenities,
    ],
    featured: true,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'prop_centro_univasf_2q',
    title: 'Apartamento 2 Quartos no Centro · Próximo à UNIVASF e FACAPE',
    slug: 'apartamento-2-quartos-centro-petrolina-univasf',
    description:
      'Localização estratégica no Centro de Petrolina, com rápido acesso à UNIVASF, FACAPE, bancos, clínicas e comércio. Planta versátil ideal para casal, família pequena ou investimento com alta liquidez de aluguel.',
    propertyType: 'Apartamento',
    purpose: 'Venda',
    status: 'Disponível',
    price: 385000,
    condoFee: 330,
    iptu: 820,
    areaSqm: 67,
    bedrooms: 2,
    suites: 1,
    bathrooms: 2,
    parkingSpaces: 1,
    city: 'Petrolina',
    neighborhood: 'Centro',
    address: 'Av. Guararapes · Centro, Petrolina - PE',
    nearUniversity: true,
    universityDistance: '5 min da UNIVASF e FACAPE',
    occupancyType: 'Ambos',
    idealForPeople: '2 pessoas',
    lifestyleTags: [
      'Próximo de faculdade',
      'Praticidade urbana',
      'Financiamento facilitado',
      'Alta liquidez de locação',
    ],
    features: [
      '2 banheiros completos (ideal para dividir ou casal)',
      'Documentação 100% regularizada para financiamento',
      'Portaria com controle de acesso 24h',
      'Salão de festas e espaço de estudos',
      '1 vaga privativa de garagem',
    ],
    images: [
      BRAND_IMAGES.devVista,
      BRAND_IMAGES.interiorLiving,
      BRAND_IMAGES.leisureAmenities,
    ],
    featured: true,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'prop_casa_valle_mangueiras',
    title: 'Casa Contemporânea em Condomínio Fechado no Valle das Mangueiras',
    slug: 'casa-contemporanea-valle-das-mangueiras-petrolina',
    description:
      'Casa térrea de alto padrão com arquitetura contemporânea, pé-direito duplo, área gourmet integrada à piscina privativa e acabamento impecável em um dos endereços mais valorizados de Petrolina.',
    propertyType: 'Casa',
    purpose: 'Venda',
    status: 'Disponível',
    price: 1290000,
    condoFee: 450,
    iptu: 2600,
    areaSqm: 248,
    bedrooms: 4,
    suites: 3,
    bathrooms: 5,
    parkingSpaces: 3,
    city: 'Petrolina',
    neighborhood: 'Valle das Mangueiras',
    address: 'Condomínio Valle das Mangueiras · Petrolina - PE',
    nearUniversity: false,
    universityDistance: '12 min do Centro de Petrolina',
    occupancyType: 'Exclusivo',
    idealForPeople: '4 ou mais pessoas (família)',
    lifestyleTags: [
      'Casa com piscina privativa',
      'Condomínio fechado',
      'Alto padrão',
      'Segurança 24h',
    ],
    features: [
      'Piscina privativa com área gourmet completa',
      'Energia solar instalada',
      'Esquadrias de alumínio linha premium',
      'Escritório para home office',
      'Documentação pronta para financiamento bancário',
    ],
    images: [
      BRAND_IMAGES.hero,
      BRAND_IMAGES.interiorLiving,
      BRAND_IMAGES.leisureAmenities,
    ],
    featured: true,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'prop_studio_vila_moco',
    title: 'Studio Mobiliado na Vila Mocó · Gestão de Locação Facilitada',
    slug: 'studio-mobiliado-vila-moco-petrolina',
    description:
      'Praticidade total para quem estuda, trabalha ou investe em Petrolina. Studio mobiliado sob medida na Vila Mocó, a poucos minutos da FACAPE, hospitais e supermercados.',
    propertyType: 'Studio',
    purpose: 'Locação',
    status: 'Disponível',
    price: 2100,
    condoFee: 250,
    iptu: 95,
    areaSqm: 40,
    bedrooms: 1,
    suites: 1,
    bathrooms: 1,
    parkingSpaces: 1,
    city: 'Petrolina',
    neighborhood: 'Vila Mocó',
    address: 'Rua da Vila Mocó · Petrolina - PE',
    nearUniversity: true,
    universityDistance: '4 min da FACAPE · 7 min da UNIVASF',
    occupancyType: 'Exclusivo',
    idealForPeople: '1 pessoa',
    lifestyleTags: [
      'Próximo de faculdade',
      'Praticidade urbana',
      'Exclusivo',
      'Mobiliado',
    ],
    features: [
      'Móveis planejados e ar-condicionado inverter',
      'Gestão de aluguel transparente e contrato digital',
      'Portaria eletrônica e segurança',
      'Vaga de garagem privativa',
    ],
    images: [
      BRAND_IMAGES.interiorLiving,
      BRAND_IMAGES.devVista,
    ],
    featured: false,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'prop_cobertura_areia_branca',
    title: 'Cobertura Exclusiva em Areia Branca com Terraço Gourmet',
    slug: 'cobertura-exclusiva-areia-branca-petrolina',
    description:
      'Cobertura ampla em localização nobre de Areia Branca, com terraço privativo ao ar livre, sala integrada para dois ambientes e acesso rápido às principais avenidas de Petrolina.',
    propertyType: 'Cobertura',
    purpose: 'Venda',
    status: 'Disponível',
    price: 980000,
    condoFee: 620,
    iptu: 1900,
    areaSqm: 186,
    bedrooms: 3,
    suites: 3,
    bathrooms: 4,
    parkingSpaces: 2,
    city: 'Petrolina',
    neighborhood: 'Areia Branca',
    address: 'Av. Sete de Setembro · Areia Branca, Petrolina - PE',
    nearUniversity: false,
    universityDistance: '9 min da UNIVASF',
    occupancyType: 'Exclusivo',
    idealForPeople: '2 a 4 pessoas',
    lifestyleTags: [
      'Condomínio com lazer completo',
      'Alto padrão',
      'Exclusivo',
      'Terraço gourmet',
    ],
    features: [
      '3 suítes amplas bem ventiladas',
      'Terraço privativo com churrasqueira e espaço lounge',
      'Elevador social e de serviço',
      '2 vagas de garagem cobertas',
    ],
    images: [
      BRAND_IMAGES.leisureAmenities,
      BRAND_IMAGES.devReserva,
      BRAND_IMAGES.interiorLiving,
    ],
    featured: true,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'prop_apto_juazeiro_centro',
    title: 'Apartamento 2 Quartos em Juazeiro · A 5 Minutos da Ponte Presidente Dutra',
    slug: 'apartamento-2-quartos-juazeiro-ponte',
    description:
      'Excelente oportunidade no lado baiano do Vale do São Francisco. Apartamento bem distribuído no Centro de Juazeiro, próximo ao campus da UNIVASF Juazeiro e com acesso ágil a Petrolina.',
    propertyType: 'Apartamento',
    purpose: 'Venda',
    status: 'Disponível',
    price: 320000,
    condoFee: 290,
    iptu: 680,
    areaSqm: 62,
    bedrooms: 2,
    suites: 1,
    bathrooms: 2,
    parkingSpaces: 1,
    city: 'Juazeiro',
    neighborhood: 'Centro',
    address: 'Próximo à Orla II · Centro, Juazeiro - BA',
    nearUniversity: true,
    universityDistance: '5 min da UNIVASF Campus Juazeiro',
    occupancyType: 'Ambos',
    idealForPeople: '2 pessoas',
    lifestyleTags: [
      'Próximo de faculdade',
      'Praticidade urbana',
      'Financiamento facilitado',
      'Investimento com alta liquidez',
    ],
    features: [
      'Fácil travessia para Petrolina',
      'Varanda voltada para ventilação nascente',
      'Piscina e salão de festas',
      'Imóvel regularizado com escritura',
    ],
    images: [
      BRAND_IMAGES.devVista,
      BRAND_IMAGES.interiorLiving,
    ],
    featured: false,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'prop_terreno_valle_sao_francisco',
    title: 'Terreno Plano de Esquina em Condomínio · Valle São Francisco',
    slug: 'terreno-plano-valle-sao-francisco-petrolina',
    description:
      'Lote plano diferenciado com 360 m² (12m x 30m) em condomínio fechado com portaria 24h e lazer completo em Petrolina. Posição nascente, pronto para construir e com documentação totalmente regularizada.',
    propertyType: 'Terreno',
    purpose: 'Venda',
    status: 'Disponível',
    price: 350000,
    condoFee: 310,
    iptu: 790,
    areaSqm: 360,
    bedrooms: 0,
    suites: 0,
    bathrooms: 0,
    parkingSpaces: 0,
    city: 'Petrolina',
    neighborhood: 'Valle São Francisco',
    address: 'Condomínio Valle São Francisco · Petrolina - PE',
    nearUniversity: false,
    universityDistance: '10 min do Centro de Petrolina',
    occupancyType: 'Exclusivo',
    idealForPeople: 'Projeto residencial ou investimento',
    lifestyleTags: [
      'Posição nascente',
      'Construção personalizada',
      'Condomínio fechado',
      'Documentação regularizada',
    ],
    features: [
      'Terreno 100% plano pronto para construir',
      'Matrícula individualizada e escritura imediata',
      'Posição solar nascente mais fresca',
      'Portaria 24h, quadras, piscina e salão de festas',
    ],
    images: [
      BRAND_IMAGES.devReserva,
      BRAND_IMAGES.hero,
    ],
    featured: true,
    createdAt: NOW,
    updatedAt: NOW,
  },
];

export const SEED_DEVELOPMENTS: Development[] = [
  {
    id: 'dev_valle_das_aguas',
    name: 'Residencial Valle das Águas',
    slug: 'residencial-valle-das-aguas',
    developer: 'Incorporadora Vale do São Francisco',
    tagline: 'Arquitetura contemporânea e lazer de clube em um dos eixos que mais valorizam em Petrolina.',
    description:
      'Empreendimento pensado para unir segurança, ventilação natural nascente e infraestrutura completa de convivência em Petrolina - PE. Ideal tanto para morar com conforto quanto para investir com solidez.',
    stage: 'Em Obras',
    deliveryDate: 'Dezembro de 2027',
    city: 'Petrolina',
    neighborhood: 'Orla / Areia Branca',
    address: 'Av. Cardoso de Sá · Petrolina - PE',
    startingPrice: 480000,
    heroImage: BRAND_IMAGES.devReserva,
    galleryImages: [
      BRAND_IMAGES.devReserva,
      BRAND_IMAGES.interiorLiving,
      BRAND_IMAGES.leisureAmenities,
      BRAND_IMAGES.hero,
    ],
    floorPlanImages: [BRAND_IMAGES.interiorLiving],
    typologies: [
      {
        name: 'Apartamento Tipo · 2 Quartos (1 Suíte)',
        areaSqm: '74 m² privativos',
        bedrooms: '2 Quartos',
        parking: '1 vaga coberta',
        priceFrom: 480000,
      },
      {
        name: 'Apartamento Amplo · 3 Suítes + Varanda Gourmet',
        areaSqm: '112 m² privativos',
        bedrooms: '3 Suítes',
        parking: '2 vagas cobertas',
        priceFrom: 690000,
      },
      {
        name: 'Cobertura Penthouse · 3 Suítes',
        areaSqm: '188 m² privativos',
        bedrooms: '3 Suítes',
        parking: '3 vagas cobertas',
        priceFrom: 1120000,
      },
    ],
    amenities: [
      'Piscina adulto e infantil com deck molhado',
      'Espaço gourmet climatizado integrado ao jardim',
      'Academia equipada e quadra recreativa',
      'Coworking privativo com internet fibra',
      'Espaço Kids e Pet Place cercado',
      'Portaria com controle de acesso 24h',
    ],
    differentials: [
      'Plantas com excelente ventilação nascente',
      'Assessoria completa para financiamento bancário',
      'Documentação e registro verificados com segurança jurídica',
      'Forte potencial de valorização no eixo Orla – Areia Branca',
    ],
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'dev_valle_flor_algodao',
    name: 'Condomínio Valle Flor de Algodão',
    slug: 'condominio-valle-flor-de-algodao',
    developer: 'Grupo São Francisco Loteamentos',
    tagline: 'Lotes amplos e casas contemporâneas em condomínio fechado em Petrolina.',
    description:
      'Desenvolvido para famílias que desejam construir ou morar com tranquilidade, segurança 24h e lazer completo em Petrolina - PE. Condições facilitadas e orientação de financiamento.',
    stage: 'Lançamento',
    deliveryDate: 'Agosto de 2028',
    city: 'Petrolina',
    neighborhood: 'José e Maria / Eixo Norte',
    address: 'Av. dos Tropeiros · Petrolina - PE',
    startingPrice: 245000,
    heroImage: BRAND_IMAGES.devVista,
    galleryImages: [
      BRAND_IMAGES.devVista,
      BRAND_IMAGES.interiorLiving,
      BRAND_IMAGES.leisureAmenities,
    ],
    floorPlanImages: [BRAND_IMAGES.interiorLiving],
    typologies: [
      {
        name: 'Terreno Padrão · 10m x 25m',
        areaSqm: '250 m²',
        bedrooms: 'Lote residencial',
        parking: 'Projeto livre',
        priceFrom: 245000,
      },
      {
        name: 'Terreno Esquina · 12m x 30m',
        areaSqm: '360 m²',
        bedrooms: 'Lote diferenciado',
        parking: 'Projeto livre',
        priceFrom: 350000,
      },
    ],
    amenities: [
      'Clube privativo com piscina e salão de festas',
      'Quadras de tênis, beach tennis e poliesportiva',
      'Academia ao ar livre e pista de caminhada',
      'Segurança perimetral e portaria 24h',
    ],
    differentials: [
      'Ruas pavimentadas com paisagismo planejado',
      'Parcelamento direto ou financiamento com acompanhamento',
      'Regularização documental acompanhada por Aritana Iva (CRECI 10.330)',
    ],
    createdAt: NOW,
    updatedAt: NOW,
  },
];

export const SEED_LANDING_PAGES: LandingPage[] = [
  {
    id: 'lp_valle_das_aguas',
    developmentId: 'dev_valle_das_aguas',
    slug: 'residencial-valle-das-aguas',
    status: 'published',
    heroTitle: 'Residencial Valle das Águas',
    heroSlogan: 'Arquitetura contemporânea e tranquilidade perto da Orla de Petrolina.',
    heroSubtitle:
      'Apartamentos amplos de 2 e 3 suítes com ventilação nascente, varanda gourmet e estrutura de clube em Petrolina - PE.',
    heroImage: BRAND_IMAGES.devReserva,
    ctaPrimaryText: 'Agendar Atendimento com Hora Marcada',
    differentials: [
      {
        title: 'Ventilação Nascente Privilegiada',
        description:
          'Implantação inteligente para conforto térmico natural o ano inteiro no clima de Petrolina.',
      },
      {
        title: 'Segurança Documental Completa',
        description:
          'Memorial de incorporação registrado e assessoria dedicada para financiamento e escritura.',
      },
      {
        title: 'Localização de Alta Valorização',
        description:
          'Acesso ágil à Orla, Centro, Areia Branca, bancos, clínicas e supermercados.',
      },
      {
        title: 'Lazer de Clube para a Família',
        description:
          'Piscina, espaço gourmet, coworking e áreas infantis em condomínio seguro 24h.',
      },
    ],
    galleryImages: [
      BRAND_IMAGES.devReserva,
      BRAND_IMAGES.interiorLiving,
      BRAND_IMAGES.leisureAmenities,
      BRAND_IMAGES.hero,
    ],
    floorPlanImages: [BRAND_IMAGES.interiorLiving],
    typologies: SEED_DEVELOPMENTS[0].typologies,
    locationSummary:
      'Situado no eixo mais desejado de Petrolina - PE, o Residencial Valle das Águas conecta o bem-estar da Orla do Rio São Francisco com a praticidade do Centro e de Areia Branca.',
    nearbyHighlights: [
      '4 min da Orla de Petrolina',
      '7 min do Centro e principais bancos',
      '8 min da UNIVASF Campus Centro',
      '10 min do River Shopping',
    ],
    mapQuery: 'Orla de Petrolina, Petrolina, PE',
    leisureHighlights: [
      'Piscina adulto e infantil com deck molhado',
      'Salão Gourmet climatizado integrado ao jardim',
      'Academia completa equipada',
      'Coworking privativo para trabalho remoto',
      'Espaço Kids e Pet Place cercado',
      'Portaria 24h com controle eletrônico',
    ],
    whyInvestTitle: 'Por que investir no Residencial Valle das Águas',
    whyInvestReasons: [
      {
        title: 'Polo em Pleno Crescimento',
        description:
          'Petrolina e o Vale do São Francisco concentram forte demanda por moradia e locação qualificada.',
      },
      {
        title: 'Financiamento e Fluxo Planejados',
        description:
          'Orientação estratégica para organizar entrada, parcelas durante a obra e financiamento bancário.',
      },
      {
        title: 'Assessoria Aritana Iva (CRECI 10.330)',
        description:
          'Negociação com sigilo, compromisso e segurança jurídica em todas as etapas até a entrega das chaves.',
      },
    ],
    trustQuote:
      'A Aritana conduziu nossa compra em Petrolina com total sigilo, clareza nos documentos e muito cuidado em cada detalhe do financiamento.',
    trustAuthor: 'Carlos e Mariana Souza · Compradores em Petrolina - PE',
    seoTitle: 'Residencial Valle das Águas | Petrolina · Aritana Iva',
    seoDescription:
      'Conheça o Residencial Valle das Águas em Petrolina - PE. Apartamentos de 2 e 3 suítes com lazer completo. Atendimento com hora marcada — Aritana Iva (CRECI 10.330).',
    createdAt: NOW,
    updatedAt: NOW,
  },
];

export const SEED_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test_1',
    clientName: 'Carlos & Mariana Souza',
    clientRole: 'Compradores de Apartamento 3 Quartos',
    city: 'Petrolina · PE',
    quote:
      'O atendimento da Aritana foi impecável do início ao fim. Ela cuidou da análise documental, do financiamento e da negociação com total sigilo e transparência.',
    approved: true,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'test_2',
    clientName: 'Eduardo Nascimento',
    clientRole: 'Proprietário e Investidor',
    city: 'Petrolina · PE',
    quote:
      'Deixei meus imóveis sob a gestão de aluguel da Aritana Iva e também regularizei a escritura de um terreno. Profissionalismo raro e compromisso de verdade.',
    approved: true,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'test_3',
    clientName: 'Patrícia Menezes',
    clientRole: 'Compradora de Casa em Condomínio',
    city: 'Juazeiro · BA',
    quote:
      'Mesmo atendendo no formato escritório digital com hora marcada, me senti acolhida em cada etapa. Encontramos a casa perfeita com segurança total na compra.',
    approved: true,
    createdAt: NOW,
    updatedAt: NOW,
  },
];

export const SEED_LEADS: Lead[] = [
  {
    id: 'lead_demo_1',
    name: 'Fernanda Martins',
    whatsapp: '87988112233',
    email: 'fernanda.martins@exemplo.com',
    message: 'Busco apartamento de 2 quartos próximo à UNIVASF ou Centro em Petrolina com financiamento.',
    source: 'busca_inteligente',
    referenceId: 'prop_centro_univasf_2q',
    referenceTitle: 'Apartamento 2 Quartos no Centro · Próximo à UNIVASF',
    status: 'Novo',
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'lead_demo_2',
    name: 'Henrique Almeida',
    whatsapp: '87999445566',
    email: 'henrique@exemplo.com',
    message: 'Gostaria de agendar horário para avaliar um terreno e tirar dúvidas sobre regularização.',
    source: 'landing_page',
    referenceId: 'lp_valle_das_aguas',
    referenceTitle: 'Residencial Valle das Águas',
    status: 'Em Atendimento',
    createdAt: NOW,
    updatedAt: NOW,
  },
];
