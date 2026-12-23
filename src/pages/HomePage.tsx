import React, { useEffect, useMemo, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  MapPin,
  Quote,
  Sparkles,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BRAND_IMAGES, DEFAULT_CATEGORIES } from '../data/seedData.ts';
import { formatCurrency } from '../lib/dataService.ts';
import type {
  CatalogFilterPreset,
  Development,
  LandingPage,
  Property,
  SiteSettings,
  SmartSearchAnswers,
  Testimonial,
} from '../types.ts';
import {
  AnimatedCounter,
  EditorialMarquee,
  ParallaxMedia,
  Reveal,
  SpotlightCard,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives.tsx';
import { BrandLogo } from '../components/BrandLogo.tsx';
import { PropertyCard } from '../components/PropertyCard.tsx';
import { SafeImage } from '../components/SafeImage.tsx';
import { SmartSearchWizard } from '../components/SmartSearchWizard.tsx';

interface HomePageProps {
  properties: Property[];
  developments: Development[];
  landingPages: LandingPage[];
  testimonials: Testimonial[];
  settings: SiteSettings;
  onSmartSearch: (answers: SmartSearchAnswers) => Promise<void>;
  isSearching: boolean;
  onNavigate: (path: string) => void;
  onBrowseCatalog: (preset?: CatalogFilterPreset) => void;
  savedIds: string[];
  compareIds: string[];
  onToggleSave: (id: string) => void;
  onToggleCompare: (id: string) => void;
}

interface HeroSlide {
  key: string;
  src: string;
  name: string;
  location: string;
  stage: string;
  lpSlug?: string;
}

interface LifestyleCollection {
  id: string;
  kicker: string;
  title: string;
  description: string;
  image: string;
  preset: CatalogFilterPreset;
}

interface RegionGuide {
  city: string;
  headline: string;
  summary: string;
  highlights: string[];
  idealFor: string;
}

const SLIDE_INTERVAL_MS = 5500;

const REGION_GUIDES: RegionGuide[] = [
  {
    city: 'Petrolina',
    headline: 'Crescimento acelerado, Orla do Rio São Francisco e infraestrutura completa',
    summary:
      'Principal polo econômico e universitário do Sertão pernambucano, unindo condomínios fechados modernos, bairros planejados e excelente potencial de valorização e locação.',
    highlights: ['Orla de Petrolina', 'Centro', 'Areia Branca', 'Vila Mocó'],
    idealFor: 'Famílias, profissionais e investidores em imóveis regularizados',
  },
  {
    city: 'Condomínios',
    headline: 'Segurança 24h, lazer de clube e terrenos prontos para construir',
    summary:
      'Regiões de expansão nobre em Petrolina com terrenos planos e casas contemporâneas de alto padrão, ideais para quem busca privacidade e patrimônio sólido.',
    highlights: ['Valle das Mangueiras', 'Valle São Francisco', 'Valle Flor de Algodão', 'José e Maria'],
    idealFor: 'Quem busca casa em condomínio ou lote para construir',
  },
  {
    city: 'Juazeiro',
    headline: 'Conectividade imediata com Petrolina e forte demanda universitária',
    summary:
      'Na margem baiana do São Francisco, oferece acesso rápido pela Ponte Presidente Dutra, Orla II, campus da UNIVASF e ótimas oportunidades para moradia e gestão de aluguel.',
    highlights: ['Centro', 'Orla II', 'Santo Antônio', 'Country Club'],
    idealFor: 'Estudantes, famílias e investidores de renda recorrente',
  },
  {
    city: 'Lagoa Grande',
    headline: 'Tranquilidade, terrenos amplos e expansão no eixo vitivinícola',
    summary:
      'Vizinha estratégica de Petrolina no Vale do São Francisco, com oportunidades de chácaras, terrenos e imóveis residenciais com acompanhamento documental completo.',
    highlights: ['Centro', 'Eixo BR-428', 'Áreas Rurais', 'Loteamentos'],
    idealFor: 'Quem busca espaço, tranquilidade ou investimento de longo prazo',
  },
];

export const HomePage: React.FC<HomePageProps> = ({
  properties,
  developments,
  landingPages,
  testimonials,
  settings,
  onSmartSearch,
  isSearching,
  onNavigate,
  onBrowseCatalog,
  savedIds,
  compareIds,
  onToggleSave,
  onToggleCompare,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [activeRegionCity, setActiveRegionCity] = useState<string>('Petrolina');

  const [collectionsEmblaRef, collectionsEmblaApi] = useEmblaCarousel({
    align: 'start',
    containScroll: 'trimSnaps',
    dragFree: true,
  });

  const featuredProperties = properties
    .filter((p) => p.status !== 'Vendido')
    .sort((a, b) => Number(b.featured) - Number(a.featured))
    .slice(0, 6);

  const publishedLpByDev = useMemo(
    () =>
      new Map(
        landingPages
          .filter((lp) => lp.status === 'published')
          .map((lp) => [lp.developmentId, lp])
      ),
    [landingPages]
  );

  const heroSlides = useMemo<HeroSlide[]>(() => {
    const slides: HeroSlide[] = [];
    const seenUrls = new Set<string>();

    developments.forEach((dev) => {
      const src = dev.heroImage?.trim();
      if (src && !seenUrls.has(src)) {
        seenUrls.add(src);
        slides.push({
          key: `${dev.id}-hero`,
          src,
          name: dev.name,
          location: `${dev.neighborhood} · ${dev.city}`,
          stage: dev.stage,
          lpSlug: publishedLpByDev.get(dev.id)?.slug,
        });
      }
    });

    developments.forEach((dev) => {
      (dev.galleryImages || []).forEach((imgUrl, idx) => {
        const src = imgUrl?.trim();
        if (src && !seenUrls.has(src)) {
          seenUrls.add(src);
          slides.push({
            key: `${dev.id}-gallery-${idx}`,
            src,
            name: dev.name,
            location: `${dev.neighborhood} · ${dev.city}`,
            stage: dev.stage,
            lpSlug: publishedLpByDev.get(dev.id)?.slug,
          });
        }
      });
    });

    if (slides.length === 0) {
      slides.push({
        key: 'fallback-hero',
        src: BRAND_IMAGES.hero,
        name: 'Petrolina e Vale do São Francisco',
        location: 'Escritório Digital · Somente com hora marcada',
        stage: settings.creci,
      });
    }

    return slides;
  }, [developments, publishedLpByDev, settings.creci]);

  const lifestyleCollections = useMemo<LifestyleCollection[]>(
    () => [
      {
        id: 'universitario',
        kicker: 'Vida Acadêmica & Renda',
        title: 'Próximo a Faculdades',
        description:
          'Studios e apartamentos estratégicos perto da UNIVASF e FACAPE para morar ou alugar.',
        image: BRAND_IMAGES.devVista,
        preset: { onlyNearUni: true },
      },
      {
        id: 'casas',
        kicker: 'Espaço & Privacidade',
        title: 'Casas & Condomínios',
        description:
          'Residências em condomínio fechado com segurança 24h, piscina e documentação pronta.',
        image: BRAND_IMAGES.devReserva,
        preset: { propertyType: 'Casa' },
      },
      {
        id: 'terrenos',
        kicker: 'Construa & Invista',
        title: 'Terrenos & Lotes',
        description:
          'Lotes planos com matrícula individualizada para construir do seu jeito ou investir.',
        image: BRAND_IMAGES.hero,
        preset: { propertyType: 'Terreno' },
      },
      {
        id: 'locacao',
        kicker: 'Gestão de Aluguel',
        title: 'Locações Selecionadas',
        description:
          'Administração transparente, contrato seguro e atendimento com hora marcada.',
        image: BRAND_IMAGES.leisureAmenities,
        preset: { purpose: 'Locação' },
      },
    ],
    []
  );

  const homeCategories = useMemo(() => {
    const source =
      settings.categories && settings.categories.length > 0
        ? settings.categories
        : DEFAULT_CATEGORIES;
    return source
      .filter((cat) => cat.showOnHome)
      .map((cat) => ({
        ...cat,
        count: properties.filter(
          (p) =>
            p.status !== 'Vendido' &&
            p.propertyType.trim().toLowerCase() === cat.name.trim().toLowerCase()
        ).length,
      }));
  }, [settings.categories, properties]);

  const regionStats = useMemo(() => {
    return REGION_GUIDES.map((guide) => {
      const cityProps =
        guide.city === 'Condomínios'
          ? properties.filter(
              (p) =>
                p.status !== 'Vendido' &&
                (p.neighborhood.toLowerCase().includes('valle') ||
                  p.propertyType.toLowerCase() === 'terreno')
            )
          : properties.filter(
              (p) =>
                p.status !== 'Vendido' &&
                p.city.toLowerCase() === guide.city.toLowerCase()
            );
      const saleProps = cityProps.filter((p) => p.purpose === 'Venda' && p.areaSqm > 0);
      const avgSqm =
        saleProps.length > 0
          ? Math.round(
              saleProps.reduce((sum, p) => sum + p.price / p.areaSqm, 0) / saleProps.length
            )
          : 0;
      const cityDevs =
        guide.city === 'Condomínios'
          ? developments.length
          : developments.filter(
              (d) => d.city.toLowerCase() === guide.city.toLowerCase()
            ).length;

      return {
        ...guide,
        availableCount: cityProps.length,
        devCount: cityDevs,
        avgSqm,
      };
    });
  }, [developments, properties]);

  const currentRegion =
    regionStats.find((r) => r.city === activeRegionCity) ?? regionStats[0];

  useEffect(() => {
    if (shouldReduceMotion || isPaused || heroSlides.length <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [heroSlides.length, isPaused, shouldReduceMotion]);

  const safeIndex = slideIndex % heroSlides.length;
  const currentSlide = heroSlides[safeIndex];

  const handlePrevSlide = () => {
    setSlideIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const handleNextSlide = () => {
    setSlideIndex((prev) => (prev + 1) % heroSlides.length);
  };

  const flagshipDev = developments[0];
  const secondaryDev = developments[1];

  return (
    <div>
      {/* 1. Cinematic Parallax Hero + Registered Developments Slideshow */}
      <section
        className="relative bg-[#101419] overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <ParallaxMedia className="absolute inset-0" offsetRange={[-20, 48]}>
          <AnimatePresence mode="sync" initial={false}>
            <motion.div
              key={currentSlide.key}
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 1.09 }
              }
              animate={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 1, scale: 1.01 }
              }
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 1.0 }
              }
              transition={{
                opacity: { duration: 1.15, ease: [0.16, 1, 0.3, 1] },
                scale: { duration: 6.2, ease: 'easeOut' },
              }}
              className="absolute inset-0 w-full h-full will-change-transform"
            >
              <SafeImage
                src={currentSlide.src}
                alt={`${currentSlide.name} — ${currentSlide.location}`}
                fallbackLabel={currentSlide.name}
                priority
                className="w-full h-full object-cover opacity-55"
              />
            </motion.div>
          </AnimatePresence>
        </ParallaxMedia>
        <div className="absolute inset-0 bg-gradient-to-b from-[#101419]/75 via-[#181E25]/65 to-[#181E25]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-16 sm:pt-20 sm:pb-24">
          <Reveal className="max-w-3xl mb-10 space-y-5">
            <div className="text-xs sm:text-sm font-medium text-[#F06468] tracking-wide">
              Petrolina - PE · Escritório Digital · {settings.creci} · Somente com hora marcada
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[62px] font-semibold text-white leading-[1.06] [text-wrap:balance]">
              {settings.heroHeadline}
            </h1>
            <p className="text-base sm:text-lg text-[#FAF9F6]/85 leading-relaxed max-w-2xl">
              {settings.heroSubheadline}
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <SmartSearchWizard onSubmit={onSmartSearch} isSearching={isSearching} />
          </Reveal>

          {heroSlides.length > 0 && (
            <div className="mt-7 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-white/80">
              <button
                type="button"
                onClick={() =>
                  onNavigate(
                    currentSlide.lpSlug
                      ? `/empreendimento/${currentSlide.lpSlug}`
                      : '/empreendimentos'
                  )
                }
                className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-left hover:text-[#F06468] transition-colors cursor-pointer group"
              >
                <span className="text-[#F06468] font-semibold">
                  {currentSlide.name}
                </span>
                <span aria-hidden="true" className="text-white/35">
                  ·
                </span>
                <span className="text-white/75 group-hover:text-white transition-colors">
                  {currentSlide.location}
                </span>
                {currentSlide.stage && (
                  <>
                    <span aria-hidden="true" className="text-white/35">
                      ·
                    </span>
                    <span className="text-white/60">{currentSlide.stage}</span>
                  </>
                )}
                <ArrowRight className="w-3.5 h-3.5 text-[#F06468] transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              {heroSlides.length > 1 && (
                <div className="flex items-center gap-3 self-start sm:self-auto">
                  <div className="flex items-center gap-1" role="tablist" aria-label="Fotos dos empreendimentos">
                    {heroSlides.map((slide, idx) => {
                      const active = idx === safeIndex;
                      return (
                        <button
                          key={slide.key}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          aria-label={`Exibir foto de ${slide.name}`}
                          onClick={() => setSlideIndex(idx)}
                          className="py-3 px-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F06468] rounded"
                        >
                          <span
                            className={`block h-[2px] rounded-full transition-all duration-300 ${
                              active
                                ? 'w-8 bg-[#F06468]'
                                : 'w-4 bg-white/30 hover:bg-white/60'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handlePrevSlide}
                      aria-label="Foto anterior dos empreendimentos"
                      className="w-10 h-10 rounded-full border border-white/15 hover:border-[#F06468]/70 text-white/80 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextSlide}
                      aria-label="Próxima foto dos empreendimentos"
                      className="w-10 h-10 rounded-full border border-white/15 hover:border-[#F06468]/70 text-white/80 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Subtle Editorial Marquee Divider */}
      <EditorialMarquee
        items={[
          'Aritana Iva Corretora de Imóveis',
          settings.creci,
          'Gestão de Aluguel',
          'Regularização de Imóveis',
          'Financiamento, Compra e Venda',
          'Escritório Digital · Somente com hora marcada',
          'Petrolina - PE & Vale do São Francisco',
        ]}
      />

      {/* 2. Sotheby's-inspired Editorial Lifestyle Collections (Embla Touch Carousel) */}
      <section className="py-16 sm:py-22 bg-white border-b border-[#181E25]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold text-[#9E171B] mb-2">
                Estilos de Morar
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#181E25]">
                Explore imóveis pelo seu momento de vida
              </h2>
            </div>

            <div className="flex items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={() => collectionsEmblaApi?.scrollPrev()}
                aria-label="Coleção anterior"
                className="w-10 h-10 rounded-full border border-[#181E25]/15 flex items-center justify-center text-[#181E25] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => collectionsEmblaApi?.scrollNext()}
                aria-label="Próxima coleção"
                className="w-10 h-10 rounded-full border border-[#181E25]/15 flex items-center justify-center text-[#181E25] cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </Reveal>

          <div ref={collectionsEmblaRef} className="overflow-hidden lg:overflow-visible">
            <div className="flex lg:grid lg:grid-cols-4 gap-5">
              {lifestyleCollections.map((col) => (
                <button
                  key={col.id}
                  type="button"
                  onClick={() => onBrowseCatalog(col.preset)}
                  className="group relative flex-[0_0_82%] sm:flex-[0_0_46%] lg:flex-none rounded-2xl overflow-hidden border border-[#181E25]/10 bg-[#101419] text-left aspect-[4/5] cursor-pointer"
                >
                  <SafeImage
                    src={col.image}
                    alt={col.title}
                    fallbackLabel={col.title}
                    className="w-full h-full object-cover opacity-80 transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101419]/95 via-[#101419]/40 to-transparent" />

                  <div className="absolute inset-x-0 bottom-0 p-6 space-y-2">
                    <div className="text-xs font-medium text-[#F06468]">{col.kicker}</div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-serif text-2xl font-semibold text-white leading-snug">
                        {col.title}
                      </h3>
                      <ArrowUpRight className="w-4 h-4 text-[#F06468] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <p className="text-xs text-white/75 leading-relaxed line-clamp-2">
                      {col.description}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {homeCategories.length > 0 && (
            <Reveal delay={0.08} className="pt-4 border-t border-[#181E25]/10 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold text-[#9E171B]">
                    Categorias do Portfólio
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#181E25]">
                    Navegue diretamente por tipo de imóvel
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onBrowseCatalog()}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#181E25] hover:text-[#9E171B] cursor-pointer"
                >
                  Ver todas as categorias
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
                {homeCategories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => onBrowseCatalog({ propertyType: cat.name })}
                    className="group bg-[#FAF9F6] hover:bg-[#181E25] border border-[#181E25]/12 hover:border-[#BE1E22] rounded-xl p-4 text-left transition-all duration-200 flex flex-col justify-between gap-2 cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif text-base sm:text-lg font-semibold text-[#181E25] group-hover:text-white transition-colors truncate">
                        {cat.name}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#BE1E22] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <div className="text-[11px] font-medium text-[#181E25]/60 group-hover:text-white/75 tabular-nums">
                      {cat.count > 0
                        ? `${cat.count} ${cat.count === 1 ? 'disponível' : 'disponíveis'}`
                        : cat.kicker || 'Ver opções'}
                    </div>
                  </button>
                ))}
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* 3. Asymmetric Bento Showcase — Featured Developments */}
      <section className="py-16 sm:py-24 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold text-[#9E171B] mb-2">
                Lançamentos e Empreendimentos
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#181E25]">
                Projetos selecionados no Vale do São Francisco
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/empreendimentos')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#181E25] hover:text-[#9E171B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Ver todos os empreendimentos
              <ArrowRight className="w-4 h-4" />
            </button>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Flagship Bento Card (7 cols) */}
            {flagshipDev && (
              <Reveal className="lg:col-span-7 flex">
                <SpotlightCard
                  dark
                  className="bg-[#181E25] text-white rounded-2xl border border-[#BE1E22]/25 flex flex-col w-full overflow-hidden group"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-[#101419]">
                    <SafeImage
                      src={flagshipDev.heroImage}
                      alt={flagshipDev.name}
                      fallbackLabel={flagshipDev.name}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#181E25] via-[#181E25]/45 to-transparent" />
                    <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between text-xs font-medium text-white">
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#F06468]" />
                        {flagshipDev.neighborhood} · {flagshipDev.city}
                      </span>
                      <span className="text-[#F06468] font-semibold">
                        {flagshipDev.stage}
                      </span>
                    </div>
                  </div>

                  <div className="p-7 sm:p-9 flex-1 flex flex-col justify-between gap-6 relative z-10">
                    <div>
                      <div className="text-xs text-[#F06468] font-medium mb-1.5">
                        {flagshipDev.developer} · Entrega prevista: {flagshipDev.deliveryDate}
                      </div>
                      <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
                        {flagshipDev.name}
                      </h3>
                      <p className="text-sm sm:text-base text-white/75 mt-2.5 leading-relaxed">
                        {flagshipDev.tagline}
                      </p>
                    </div>

                    <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <div className="text-xs text-white/60">Unidades a partir de</div>
                        <div className="text-2xl font-bold text-white tabular-nums">
                          {formatCurrency(flagshipDev.startingPrice)}
                        </div>
                      </div>

                      {publishedLpByDev.get(flagshipDev.id) ? (
                        <button
                          type="button"
                          onClick={() =>
                            onNavigate(
                              `/empreendimento/${publishedLpByDev.get(flagshipDev.id)!.slug}`
                            )
                          }
                          className="inline-flex items-center gap-2 px-6 py-3 bg-[#BE1E22] hover:bg-[#9E171B] text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer"
                        >
                          <Sparkles className="w-4 h-4" />
                          Explorar Página Exclusiva
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onNavigate('/empreendimentos')}
                          className="inline-flex items-center gap-2 px-5 py-3 bg-white/10 hover:bg-white/15 text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer"
                        >
                          Ver Detalhes
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            )}

            {/* Right Column Bento Stack (5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {secondaryDev && (
                <Reveal delay={0.08} className="flex-1 flex">
                  <SpotlightCard className="bg-white border border-[#181E25]/10 hover:border-[#BE1E22]/75 rounded-2xl flex flex-col w-full overflow-hidden group transition-colors">
                    <div className="relative aspect-[16/9] overflow-hidden bg-[#F2F4F6]">
                      <SafeImage
                        src={secondaryDev.heroImage}
                        alt={secondaryDev.name}
                        fallbackLabel={secondaryDev.name}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/65 to-transparent" />
                      <div className="absolute bottom-3 left-5 right-5 flex items-center justify-between text-white text-xs font-medium">
                        <span className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#F06468]" />
                          {secondaryDev.neighborhood} · {secondaryDev.city}
                        </span>
                        <span className="text-[#F06468] font-semibold">
                          {secondaryDev.stage}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between gap-4 relative z-10">
                      <div>
                        <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#181E25]">
                          {secondaryDev.name}
                        </h3>
                        <p className="text-sm text-[#181E25]/75 mt-1.5 leading-relaxed">
                          {secondaryDev.tagline}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-[#181E25]/8 flex items-center justify-between gap-3">
                        <div>
                          <div className="text-xs text-[#181E25]/55">A partir de</div>
                          <div className="text-lg font-bold text-[#181E25] tabular-nums">
                            {formatCurrency(secondaryDev.startingPrice)}
                          </div>
                        </div>

                        {publishedLpByDev.get(secondaryDev.id) ? (
                          <button
                            type="button"
                            onClick={() =>
                              onNavigate(
                                `/empreendimento/${publishedLpByDev.get(secondaryDev.id)!.slug}`
                              )
                            }
                            className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#181E25] hover:bg-[#232B34] text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                          >
                            Conhecer Projeto
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onNavigate('/empreendimentos')}
                            className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#181E25]/20 hover:border-[#BE1E22] text-[#181E25] text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                          >
                            Ver Detalhes
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </SpotlightCard>
                </Reveal>
              )}

              {/* Architectural Advisory Bento Tile with Animated Counters */}
              <Reveal delay={0.14}>
                <div className="bg-white border border-[#181E25]/10 rounded-2xl p-6 grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="font-serif text-2xl sm:text-3xl font-semibold text-[#181E25]">
                      <AnimatedCounter value={100} suffix="%" />
                    </div>
                    <div className="text-xs text-[#181E25]/60 mt-0.5">
                      Sigilo & Segurança
                    </div>
                  </div>
                  <div className="border-x border-[#181E25]/10 px-2">
                    <div className="font-serif text-xl sm:text-2xl font-semibold text-[#BE1E22]">
                      Digital
                    </div>
                    <div className="text-xs text-[#181E25]/60 mt-0.5">
                      Hora Marcada
                    </div>
                  </div>
                  <div>
                    <div className="font-serif text-2xl sm:text-3xl font-semibold text-[#181E25]">
                      CRECI
                    </div>
                    <div className="text-xs text-[#181E25]/60 mt-0.5 tabular-nums">
                      10.330
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Curated Properties Grid with Save & Side-by-Side Comparison */}
      <section className="py-16 sm:py-24 bg-white border-y border-[#181E25]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold text-[#9E171B] mb-2">
                Imóveis Selecionados
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#181E25]">
                Opções prontas para morar ou investir
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onBrowseCatalog()}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#181E25] hover:text-[#9E171B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Explorar catálogo completo
              <ArrowRight className="w-4 h-4" />
            </button>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredProperties.map((property) => (
              <StaggerItem key={property.id}>
                <PropertyCard
                  property={property}
                  onSelect={(id) => onNavigate(`/imovel/${id}`)}
                  isSaved={savedIds.includes(property.id)}
                  onToggleSave={onToggleSave}
                  isCompared={compareIds.includes(property.id)}
                  onToggleCompare={onToggleCompare}
                />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 5. Compass-inspired Regional Neighborhood Explorer */}
      <section className="py-16 sm:py-24 bg-[#101419] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#F06468]">
                <Compass className="w-4 h-4" />
                Guia Regional · Vale do São Francisco
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-white">
                Onde você imagina construir seu próximo capítulo?
              </h2>
            </div>

            {/* Interactive Segmented City Selector */}
            <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white/8 border border-white/10 rounded-xl self-start lg:self-auto">
              {regionStats.map((reg) => {
                const active = reg.city === currentRegion.city;
                return (
                  <button
                    key={reg.city}
                    type="button"
                    onClick={() => setActiveRegionCity(reg.city)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#BE1E22] text-white font-semibold'
                        : 'text-white/75 hover:text-white'
                    }`}
                  >
                    {reg.city}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-[#181E25] border border-white/10 rounded-2xl p-7 sm:p-10 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <div className="text-xs font-medium text-[#F06468]">
                  {currentRegion.city} · Vale do São Francisco
                </div>
                <h3 className="font-serif text-2xl sm:text-4xl font-semibold text-white leading-snug">
                  {currentRegion.headline}
                </h3>
                <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                  {currentRegion.summary}
                </p>
              </div>

              <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-xs text-white/55">Perfil recomendado</div>
                  <div className="text-sm font-medium text-white/90 mt-0.5">
                    {currentRegion.idealFor}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onBrowseCatalog(
                      currentRegion.city === 'Condomínios'
                        ? { propertyType: 'Terreno' }
                        : { city: currentRegion.city }
                    )
                  }
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#BE1E22] hover:bg-[#9E171B] text-white text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Ver imóveis em {currentRegion.city}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <div className="bg-[#181E25] border border-white/10 rounded-2xl p-6 grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="font-serif text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                    {currentRegion.availableCount}
                  </div>
                  <div className="text-xs text-white/60 mt-1">Imóveis ativos</div>
                </div>
                <div className="border-x border-white/10 px-2">
                  <div className="font-serif text-2xl sm:text-3xl font-semibold text-[#F06468] tabular-nums">
                    {currentRegion.devCount}
                  </div>
                  <div className="text-xs text-white/60 mt-1">Empreendimentos</div>
                </div>
                <div>
                  <div className="font-serif text-xl sm:text-2xl font-semibold text-white tabular-nums">
                    {currentRegion.avgSqm > 0
                      ? formatCurrency(currentRegion.avgSqm)
                      : 'Sob consulta'}
                  </div>
                  <div className="text-xs text-white/60 mt-1">Média por m²</div>
                </div>
              </div>

              <div className="bg-[#181E25] border border-white/10 rounded-2xl p-6 space-y-4">
                <div className="text-xs font-semibold text-[#F06468]">
                  Principais bairros atendidos
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm text-white/85">
                  {currentRegion.highlights.map((bairro) => (
                    <div
                      key={bairro}
                      className="flex items-center gap-2 py-1.5 border-b border-white/8"
                    >
                      <MapPin className="w-3.5 h-3.5 text-[#F06468] shrink-0" />
                      <span>{bairro}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. About Aritana Iva + Adjacent Social Proof */}
      <section className="py-16 sm:py-24 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-5">
              <div className="relative max-w-md mx-auto lg:mx-0">
                <ParallaxMedia
                  className="w-full aspect-[3/4] rounded-2xl border border-[#181E25]/12 bg-[#181E25] overflow-hidden shadow-lg"
                  offsetRange={[0, 0]}
                  scale={1}
                >
                  <SafeImage
                    src={settings.aboutPhoto || BRAND_IMAGES.brokerPortrait}
                    alt={`${settings.brokerName} Corretora de Imóveis ${settings.creci}`}
                    className="w-full h-full object-cover object-top"
                  />
                </ParallaxMedia>
                <div className="absolute -bottom-5 -right-3 sm:-right-5 drop-shadow-2xl">
                  <BrandLogo variant="seal" className="w-24 h-24 sm:w-28 sm:h-28" />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <div className="text-xs font-semibold text-[#9E171B]">
                {settings.aboutSubtitle || `Administração de Imóveis e Locações · ${settings.creci}`}
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#181E25] leading-[1.1]">
                Seu imóvel disponível para locação? Eu cuido de tudo pra você.
              </h2>
              <p className="font-serif italic text-xl sm:text-2xl text-[#232B34] leading-snug">
                “{settings.slogan}”
              </p>
              <p className="text-base text-[#181E25]/75 leading-relaxed">
                {settings.aboutBio1 ||
                  'Atuo em mais de 30 condomínios da cidade, com imóveis residenciais e comerciais, clientes satisfeitos e uma carteira fiel de administração.'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {[
                  {
                    title: 'Gestão de Aluguel (+30 condomínios)',
                    desc: 'Imóveis residenciais e comerciais com carteira fiel de clientes.',
                  },
                  {
                    title: 'Contratos & Garantia Locatícia',
                    desc: 'Ficha cadastral organizada e contratos jurídicos seguros.',
                  },
                  {
                    title: 'Cobranças, Repasses & Financeiro',
                    desc: 'Controle ativo para evitar inadimplência e dor de cabeça.',
                  },
                  {
                    title: 'Manutenções & Entrega das Chaves',
                    desc: 'Prestação de serviço terceirizado e acompanhamento completo.',
                  },
                ].map((srv) => (
                  <div key={srv.title} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#BE1E22] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-semibold text-[#181E25]">
                        {srv.title}
                      </div>
                      <div className="text-xs text-[#181E25]/65 mt-0.5">
                        {srv.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/sobre')}
                  className="px-6 py-3 bg-[#181E25] hover:bg-[#232B34] text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer"
                >
                  Conhecer Minha Atuação
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/contato')}
                  className="px-6 py-3 bg-[#BE1E22] hover:bg-[#9E171B] text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer"
                >
                  Cadastrar Meu Imóvel
                </button>
              </div>
            </Reveal>
          </div>

          {testimonials.length > 0 && (
            <div className="mt-20 pt-14 border-t border-[#181E25]/10">
              <Reveal className="mb-8">
                <div className="text-xs font-semibold text-[#9E171B] mb-2">
                  Depoimentos · Vale do São Francisco
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#181E25]">
                  Clientes atendidos com sigilo e segurança
                </h3>
              </Reveal>

              <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {testimonials.slice(0, 3).map((t) => (
                  <StaggerItem key={t.id}>
                    <blockquote className="bg-white border border-[#181E25]/10 rounded-2xl p-6 sm:p-7 h-full flex flex-col justify-between gap-5">
                      <div>
                        <Quote className="w-6 h-6 text-[#BE1E22] mb-3" />
                        <p className="text-sm text-[#181E25]/80 leading-relaxed">
                          “{t.quote}”
                        </p>
                      </div>
                      <footer className="pt-4 border-t border-[#181E25]/8">
                        <div className="text-sm font-semibold text-[#181E25]">
                          {t.clientName}
                        </div>
                        <div className="text-xs text-[#181E25]/55 mt-0.5">
                          {t.clientRole} · {t.city}
                        </div>
                      </footer>
                    </blockquote>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
