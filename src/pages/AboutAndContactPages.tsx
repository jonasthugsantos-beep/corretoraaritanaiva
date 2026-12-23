import React, { useState } from 'react';
import { Award, CheckCircle2, Clock, Mail, MapPin, MessageCircle } from 'lucide-react';
import { BRAND_IMAGES } from '../data/seedData.ts';
import { submitPublicLead } from '../lib/dataService.ts';
import type { SiteSettings } from '../types.ts';
import { BrandLogo } from '../components/BrandLogo.tsx';
import { ParallaxMedia, Reveal } from '../components/MotionPrimitives.tsx';
import { SafeImage } from '../components/SafeImage.tsx';
import { OfficialFacebookIcon, OfficialInstagramIcon } from '../components/SocialIcons.tsx';

function formatBrPhoneDisplay(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  const local = digits.startsWith('55') && digits.length >= 12 ? digits.slice(2) : digits;
  if (local.length === 11) {
    return `(${local.slice(0, 2)}) ${local.slice(2, 7)}-${local.slice(7)}`;
  }
  if (local.length === 10) {
    return `(${local.slice(0, 2)}) ${local.slice(2, 6)}-${local.slice(6)}`;
  }
  return '(87) 98825-2933';
}

interface AboutPageProps {
  settings: SiteSettings;
  onNavigate: (path: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ settings, onNavigate }) => {
  const photoUrl = settings.aboutPhoto || BRAND_IMAGES.broker;
  const secondaryPhotoUrl = BRAND_IMAGES.brokerSecondary;
  const title = settings.aboutTitle || settings.brokerName || 'Aritana Iva';
  const subtitle =
    settings.aboutSubtitle || `Administração de Imóveis e Locações · ${settings.creci}`;
  const bio1 =
    settings.aboutBio1 ||
    'Atuo em mais de 30 condomínios da cidade, com imóveis residenciais e comerciais, clientes satisfeitos e uma carteira fiel de administração.';
  const bio2 =
    settings.aboutBio2 ||
    'Experiência em locações e prestação de serviço terceirizado para manutenções, contratos jurídicos, garantia locatícia e captação de imóveis bem cuidados. Cuido de toda a parte financeira, cobranças, repasses e ficha de cadastro do inquilino organizada — orientando o cliente locador para um contrato tranquilo e seguro para ambas as partes, da captação até a entrega das chaves.';
  const facebookHref = settings.facebookUrl || 'https://www.facebook.com/share/1FaiWNPgDd/';
  const phoneDisplay = formatBrPhoneDisplay(settings.whatsappNumber || '5587988252933');
  const waRentalUrl = `https://wa.me/${(settings.whatsappNumber || '5587988252933').replace(/\D/g, '')}?text=${encodeURIComponent(
    'Olá Aritana! Meu imóvel está disponível para locação e gostaria de cadastrar com você.'
  )}`;

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Hero Bio Split with Real Portrait */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <Reveal className="lg:col-span-5">
            <div className="relative max-w-md mx-auto lg:mx-0">
              <ParallaxMedia
                className="w-full aspect-[3/4] rounded-2xl border border-[#181E25]/12 overflow-hidden bg-[#181E25] shadow-lg"
                offsetRange={[-10, 12]}
                scale={1.03}
              >
                <SafeImage
                  src={photoUrl}
                  alt={`${title} · ${settings.creci}`}
                  priority
                  className="w-full h-full object-cover object-top"
                />
              </ParallaxMedia>
              <div className="absolute -bottom-5 -right-3 sm:-right-5 drop-shadow-2xl">
                <BrandLogo variant="seal" className="w-24 h-24 sm:w-28 sm:h-28" />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <div className="text-xs font-semibold text-[#9E171B]">{subtitle}</div>
            <h1 className="font-serif text-4xl sm:text-6xl font-semibold text-[#181E25] leading-tight">
              {title}
            </h1>
            <p className="font-serif italic text-2xl sm:text-[26px] text-[#232B34] leading-snug">
              “{settings.slogan}”
            </p>
            <div className="space-y-4 text-base text-[#181E25]/80 leading-relaxed">
              <p>{bio1}</p>
              <p>{bio2}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-[#181E25]/10">
              <div>
                <div className="text-xs text-[#181E25]/55">Experiência Local</div>
                <div className="text-base font-bold text-[#181E25] mt-0.5">+30 condomínios</div>
              </div>
              <div>
                <div className="text-xs text-[#181E25]/55">Registro Profissional</div>
                <div className="text-base font-bold text-[#181E25] mt-0.5">{settings.creci}</div>
              </div>
              <div>
                <div className="text-xs text-[#181E25]/55">WhatsApp Oficial</div>
                <div className="text-base font-bold text-[#9E171B] mt-0.5 tabular-nums">
                  {phoneDisplay}
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={waRentalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-[#BE1E22] hover:bg-[#9E171B] text-white text-sm font-semibold rounded-xl transition-colors"
              >
                Cadastrar Meu Imóvel
              </a>
              <button
                type="button"
                onClick={() => onNavigate('/contato')}
                className="px-6 py-3 bg-[#181E25] hover:bg-[#232B34] text-white text-sm font-semibold rounded-xl cursor-pointer transition-colors"
              >
                Agendar Horário
              </button>
              {facebookHref && (
                <a
                  href={facebookHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 border border-[#181E25]/20 hover:border-[#1877F2] text-[#181E25] text-sm font-semibold rounded-xl transition-colors"
                >
                  <OfficialFacebookIcon className="w-4 h-4 text-[#1877F2]" />
                  Facebook
                </a>
              )}
            </div>
          </Reveal>
        </div>

        {/* Dedicated Authentic Editorial Banner: Administração de Imóveis e Locações */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border border-[#181E25]/10 bg-[#ECE3DA] shadow-sm">
            <div className="lg:col-span-5 bg-[#181E25] min-h-[340px]">
              <SafeImage
                src={secondaryPhotoUrl}
                alt="Aritana Iva — Administração de Imóveis e Locações"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="lg:col-span-7 p-7 sm:p-11 flex flex-col justify-center space-y-5 text-[#181E25]">
              <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9E171B]">
                Administração de Imóveis e Locações
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#181E25] leading-tight">
                Seu imóvel está disponível para locação? Posso cuidar de tudo pra você.
              </h2>
              <p className="text-sm sm:text-base text-[#181E25]/80 leading-relaxed">
                Trabalho com captação criteriosa de inquilinos, análise cadastral completa, contratos jurídicos, garantia locatícia e gestão financeira mensal com cobranças e repasses pontuais — sempre acompanhando o patrimônio com foco em evitar inadimplência e dor de cabeça.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-sm font-medium text-[#181E25]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#BE1E22] shrink-0" />
                  <span>Mais de 30 condomínios atendidos</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#BE1E22] shrink-0" />
                  <span>Cobranças e repasses organizados</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#BE1E22] shrink-0" />
                  <span>Contratos jurídicos e garantia locatícia</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#BE1E22] shrink-0" />
                  <span>Manutenções terceirizadas e vistorias</span>
                </div>
              </div>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href={waRentalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#181E25] hover:bg-[#232B34] text-white text-sm font-semibold rounded-xl transition-colors"
                >
                  Falar no WhatsApp · {phoneDisplay}
                </a>
                <span className="text-xs font-medium text-[#181E25]/65">
                  Venha você também cadastrar seu imóvel comigo
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 4 Core Services */}
        <Reveal className="pt-4 space-y-8">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold text-[#9E171B] mb-2">
              Serviços Especializados
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#181E25]">
              Soluções completas em negócios imobiliários
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                num: '01.',
                title: 'Administração de Aluguel',
                desc: 'Seleção criteriosa do inquilino, controle financeiro, cobranças, repasses e proteção contra inadimplência.',
              },
              {
                num: '02.',
                title: 'Contratos & Garantia Locatícia',
                desc: 'Contratos jurídicos claros, ficha cadastral organizada e orientação ao locador até a entrega das chaves.',
              },
              {
                num: '03.',
                title: 'Regularização & Financiamento',
                desc: 'Acompanhamento documental, certidões, escritura e suporte completo para aprovação bancária.',
              },
              {
                num: '04.',
                title: 'Manutenções, Compra & Venda',
                desc: 'Serviço terceirizado para manutenções e intermediação segura de imóveis residenciais e comerciais.',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="bg-white border border-[#181E25]/10 rounded-2xl p-6 space-y-2.5"
              >
                <div className="font-serif text-3xl font-semibold text-[#BE1E22] tabular-nums">
                  {step.num}
                </div>
                <h3 className="font-serif text-xl font-semibold text-[#181E25]">
                  {step.title}
                </h3>
                <p className="text-sm text-[#181E25]/75 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Exclusive CTA */}
        <Reveal>
          <div className="bg-[#181E25] text-white rounded-2xl border border-[#BE1E22]/35 p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <div className="text-xs font-semibold text-[#F06468]">
                {settings.creci} · {settings.attendanceHours || 'Somente com hora marcada'}
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-white">
                Venha você também cadastrar seu imóvel comigo.
              </h2>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                Atendimento reservado, ético e objetivo em mais de 30 condomínios de Petrolina - PE e todo o Vale do São Francisco.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/contato')}
              className="px-6 py-3.5 bg-[#BE1E22] hover:bg-[#9E171B] text-white text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-auto"
            >
              Entrar em Contato
            </button>
          </div>
        </Reveal>
      </div>
    </div>
  );
};

interface ContactPageProps {
  settings: SiteSettings;
}

export const ContactPage: React.FC<ContactPageProps> = ({ settings }) => {
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const phoneDisplay = formatBrPhoneDisplay(settings.whatsappNumber || '5587988252933');
  const facebookHref = settings.facebookUrl || 'https://www.facebook.com/share/1FaiWNPgDd/';
  const cleanInsta = (settings.instagramHandle || '').replace(/^@/, '').trim();

  const waUrl = `https://wa.me/${settings.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
    'Olá Aritana! Gostaria de agendar um atendimento com hora marcada.'
  )}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !whatsapp.trim()) return;
    setSending(true);
    try {
      await submitPublicLead({
        name: name.trim(),
        whatsapp: whatsapp.trim(),
        email: email.trim(),
        message: message.trim(),
        source: 'contato',
        referenceTitle: 'Página de Contato / Agendamento',
      });
      setSent(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="text-xs font-semibold text-[#9E171B]">
              Escritório Digital · {settings.attendanceHours || 'Somente com hora marcada'}
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#181E25]">
              Agende seu atendimento reservado
            </h1>
            <p className="text-base text-[#181E25]/75 leading-relaxed">
              Quer comprar, vender, financiar, regularizar um imóvel ou contar com gestão profissional de aluguel em Petrolina - PE e Vale do São Francisco? Fale diretamente comigo.
            </p>

            <div className="space-y-3.5 pt-3">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-white border border-[#181E25]/10 rounded-xl hover:border-[#25D366] transition-colors"
              >
                <MessageCircle className="w-5 h-5 text-[#16A34A] shrink-0" />
                <div>
                  <div className="text-xs text-[#181E25]/55">WhatsApp Oficial</div>
                  <div className="text-sm font-semibold text-[#181E25]">{phoneDisplay}</div>
                </div>
              </a>

              {facebookHref && (
                <a
                  href={facebookHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-white border border-[#181E25]/10 rounded-xl hover:border-[#1877F2] transition-colors"
                >
                  <OfficialFacebookIcon className="w-5 h-5 text-[#1877F2] shrink-0" />
                  <div>
                    <div className="text-xs text-[#181E25]/55">Facebook Oficial</div>
                    <div className="text-sm font-semibold text-[#181E25]">
                      Aritana Iva Corretora de Imóveis
                    </div>
                  </div>
                </a>
              )}

              {cleanInsta && (
                <a
                  href={`https://instagram.com/${cleanInsta}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-white border border-[#181E25]/10 rounded-xl hover:border-[#d6249f] transition-colors"
                >
                  <OfficialInstagramIcon className="w-5 h-5 text-[#d6249f] shrink-0" />
                  <div>
                    <div className="text-xs text-[#181E25]/55">Instagram</div>
                    <div className="text-sm font-semibold text-[#181E25]">
                      {settings.instagramHandle}
                    </div>
                  </div>
                </a>
              )}

              <div className="flex items-center gap-4 p-4 bg-white border border-[#181E25]/10 rounded-xl">
                <Clock className="w-5 h-5 text-[#BE1E22] shrink-0" />
                <div>
                  <div className="text-xs text-[#181E25]/55">Horário de Atendimento</div>
                  <div className="text-sm font-semibold text-[#181E25]">
                    {settings.attendanceHours || 'Somente com hora marcada'}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-white border border-[#181E25]/10 rounded-xl">
                <Mail className="w-5 h-5 text-[#BE1E22] shrink-0" />
                <div>
                  <div className="text-xs text-[#181E25]/55">E-mail</div>
                  <div className="text-sm font-semibold text-[#181E25]">
                    {settings.contactEmail}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-white border border-[#181E25]/10 rounded-xl">
                <MapPin className="w-5 h-5 text-[#BE1E22] shrink-0" />
                <div>
                  <div className="text-xs text-[#181E25]/55">Atuação</div>
                  <div className="text-sm font-semibold text-[#181E25]">
                    {settings.officeAddress}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs text-[#181E25]/60 pt-2">
                <Award className="w-4 h-4 text-[#BE1E22]" />
                <span>
                  {settings.brokerName} · {settings.creci}
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="bg-white border border-[#181E25]/10 rounded-2xl p-6 sm:p-10 shadow-sm">
              {sent ? (
                <div className="py-12 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#BE1E22] mx-auto" />
                  <h2 className="font-serif text-2xl font-semibold text-[#181E25]">
                    Solicitação enviada com sucesso!
                  </h2>
                  <p className="text-sm text-[#181E25]/75 max-w-md mx-auto">
                    Obrigada pelo contato. Retornarei pelo seu WhatsApp com total sigilo para combinarmos o melhor horário.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#181E25]">
                    Envie uma mensagem
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#181E25]/70 mb-1.5">
                        Nome completo *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Seu nome"
                        className="w-full px-4 py-3 bg-[#FAF9F6] border border-[#181E25]/15 rounded-xl text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#181E25]/70 mb-1.5">
                        WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        placeholder="(87) 99999-9999"
                        className="w-full px-4 py-3 bg-[#FAF9F6] border border-[#181E25]/15 rounded-xl text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#181E25]/70 mb-1.5">
                      E-mail
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="seu@email.com"
                      className="w-full px-4 py-3 bg-[#FAF9F6] border border-[#181E25]/15 rounded-xl text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#181E25]/70 mb-1.5">
                      Como posso te ajudar?
                    </label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Conte se busca compra, venda, financiamento, regularização ou gestão de aluguel..."
                      className="w-full px-4 py-3 bg-[#FAF9F6] border border-[#181E25]/15 rounded-xl text-sm resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full py-3.5 bg-[#BE1E22] hover:bg-[#9E171B] text-white font-semibold text-sm rounded-xl transition-colors cursor-pointer"
                  >
                    {sending ? 'Enviando...' : 'Enviar Mensagem para Aritana'}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
};
