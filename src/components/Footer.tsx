import React from 'react';
import { DEFAULT_CATEGORIES } from '../data/seedData.ts';
import type { CatalogFilterPreset, SiteSettings } from '../types.ts';
import { BrandLogo } from './BrandLogo.tsx';
import {
  OfficialFacebookIcon,
  OfficialInstagramIcon,
  OfficialWhatsAppIcon,
} from './SocialIcons.tsx';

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

interface FooterProps {
  settings: SiteSettings;
  onNavigate: (path: string) => void;
  onBrowseCatalog?: (preset?: CatalogFilterPreset) => void;
}

export const Footer: React.FC<FooterProps> = ({
  settings,
  onNavigate,
  onBrowseCatalog,
}) => {
  const footerCategories = (
    settings.categories && settings.categories.length > 0
      ? settings.categories
      : DEFAULT_CATEGORIES
  ).filter((c) => c.showInMenu);

  const facebookHref = settings.facebookUrl || 'https://www.facebook.com/share/1FaiWNPgDd/';
  const cleanInsta = (settings.instagramHandle || '').replace(/^@/, '').trim();
  const phoneDisplay = formatBrPhoneDisplay(settings.whatsappNumber || '5587988252933');

  return (
    <footer className="bg-[#181E25] text-[#FAF9F6] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-4">
              <BrandLogo variant="seal" className="w-24 h-24 shrink-0" />
              <div className="space-y-1.5">
                <div className="font-sans text-lg font-extrabold tracking-tight text-white">
                  {settings.brokerName}
                </div>
                <div className="text-[11px] uppercase tracking-[0.14em] text-[#F06468] font-semibold">
                  Corretora de Imóveis
                </div>
                <div className="text-xs text-[#FAF9F6]/75">
                  {settings.creci} · Escritório Digital
                </div>
              </div>
            </div>
            <p className="text-sm text-[#FAF9F6]/75 leading-relaxed max-w-md">
              {settings.slogan} Administração de imóveis e locações em mais de 30 condomínios, regularização, financiamento, compra e venda em Petrolina - PE e Vale do São Francisco.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={facebookHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/8 hover:bg-[#1877F2] text-white text-xs font-medium transition-colors"
              >
                <OfficialFacebookIcon className="w-3.5 h-3.5" />
                Facebook
              </a>
              <a
                href={`https://wa.me/${settings.whatsappNumber.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/8 hover:bg-[#25D366] text-white text-xs font-medium transition-colors"
              >
                <OfficialWhatsAppIcon className="w-3.5 h-3.5" />
                WhatsApp
              </a>
              {cleanInsta && (
                <a
                  href={`https://instagram.com/${cleanInsta}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/8 hover:bg-[#d6249f] text-white text-xs font-medium transition-colors"
                >
                  <OfficialInstagramIcon className="w-3.5 h-3.5" />
                  Instagram
                </a>
              )}
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h4 className="text-sm font-semibold text-white">Navegação</h4>
            <ul className="space-y-2 text-sm text-[#FAF9F6]/70">
              <li>
                <button type="button" onClick={() => onNavigate('/')} className="hover:text-[#F06468] cursor-pointer">
                  Busca Inteligente
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => (onBrowseCatalog ? onBrowseCatalog() : onNavigate('/imoveis'))}
                  className="hover:text-[#F06468] cursor-pointer"
                >
                  Imóveis Selecionados
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('/empreendimentos')} className="hover:text-[#F06468] cursor-pointer">
                  Empreendimentos
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('/sobre')} className="hover:text-[#F06468] cursor-pointer">
                  Sobre {settings.brokerName}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('/contato')} className="hover:text-[#F06468] cursor-pointer">
                  Agendar Horário
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="text-sm font-semibold text-white">Categorias</h4>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-2 text-sm text-[#FAF9F6]/70">
              {footerCategories.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() =>
                      onBrowseCatalog
                        ? onBrowseCatalog({ propertyType: cat.name })
                        : onNavigate('/imoveis')
                    }
                    className="hover:text-[#F06468] cursor-pointer text-left truncate max-w-full"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="text-sm font-semibold text-white">Escritório Digital</h4>
            <p className="text-sm text-[#FAF9F6]/70 leading-relaxed">
              {settings.officeAddress}
            </p>
            <p className="text-xs font-medium text-[#F06468]">
              {settings.attendanceHours || 'Somente com hora marcada'}
            </p>
            <p className="text-sm text-[#FAF9F6]/70">
              E-mail: {settings.contactEmail}
            </p>
            <a
              href={`https://wa.me/${settings.whatsappNumber.replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#F06468] hover:text-white transition-colors"
            >
              WhatsApp: {phoneDisplay}
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF9F6]/55">
          <span>
            © {new Date().getFullYear()} {settings.brokerName} Corretora de Imóveis · {settings.creci}. Todos os direitos reservados.
          </span>
          <button
            type="button"
            onClick={() => onNavigate('/admin')}
            className="text-[#FAF9F6]/60 hover:text-[#F06468] transition-colors cursor-pointer"
          >
            Painel Administrativo
          </button>
        </div>
      </div>
    </footer>
  );
};

interface WhatsAppFloatProps {
  whatsappNumber: string;
  instagramHandle?: string;
  facebookUrl?: string;
}

export const WhatsAppFloat: React.FC<WhatsAppFloatProps> = ({
  whatsappNumber,
  instagramHandle = '',
  facebookUrl = 'https://www.facebook.com/share/1FaiWNPgDd/',
}) => {
  const cleanNumber = whatsappNumber.replace(/\D/g, '');
  const cleanInsta = instagramHandle.replace(/^@/, '').trim();
  const waHref = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(
    'Olá Aritana! Vim pelo site e gostaria de agendar um atendimento.'
  )}`;
  const instaHref = cleanInsta ? `https://instagram.com/${cleanInsta}` : '';

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 flex flex-col items-end gap-2.5 sm:gap-3">
      {facebookUrl && (
        <a
          href={facebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Acessar página da Aritana Iva no Facebook"
          title="Facebook Aritana Iva"
          className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#1877F2] hover:bg-[#1465CC] text-white shadow-lg flex items-center justify-center transition-transform duration-200 hover:scale-105"
        >
          <OfficialFacebookIcon className="w-5 h-5 sm:w-6 sm:h-6" />
        </a>
      )}

      {instaHref && (
        <a
          href={instaHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Seguir ${instagramHandle} no Instagram`}
          title={`Instagram ${instagramHandle}`}
          className="w-11 h-11 sm:w-12 sm:h-12 rounded-full text-white shadow-lg flex items-center justify-center transition-transform duration-200 hover:scale-105"
          style={{
            background:
              'radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)',
          }}
        >
          <OfficialInstagramIcon className="w-5 h-5 sm:w-6 sm:h-6" />
        </a>
      )}

      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Conversar com Aritana Iva no WhatsApp"
        title="WhatsApp Aritana Iva"
        className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#25D366] hover:bg-[#1EBE5B] text-white shadow-lg flex items-center justify-center transition-transform duration-200 hover:scale-105"
      >
        <OfficialWhatsAppIcon className="w-5 h-5 sm:w-6 sm:h-6" />
      </a>
    </div>
  );
};
