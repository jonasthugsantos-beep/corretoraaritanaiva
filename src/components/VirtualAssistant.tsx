import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Send, X } from 'lucide-react';
import { BRAND_IMAGES } from '../data/seedData.ts';
import type { SiteSettings } from '../types.ts';
import { OfficialFacebookIcon, OfficialWhatsAppIcon } from './SocialIcons.tsx';

interface VirtualAssistantProps {
  settings: SiteSettings;
  propertiesCount: number;
  onNavigate: (path: string) => void;
}

interface ChatMessage {
  id: string;
  sender: 'sofia' | 'user';
  text: string;
  showChannels?: boolean;
}

const QUICK_QUESTIONS = [
  'Quais serviços vocês oferecem?',
  'Como funciona a regularização?',
  'Quais cidades vocês atendem?',
  'Qual o WhatsApp e Facebook?',
];

export const VirtualAssistant: React.FC<VirtualAssistantProps> = ({
  settings,
  propertiesCount,
  onNavigate,
}) => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome',
      sender: 'sofia',
      text: `Olá! Eu sou a Sofia, assistente digital de ${settings.brokerName} (${settings.creci}). Atuamos em mais de 30 condomínios de Petrolina - PE com administração de imóveis e locações, regularização, financiamento, compra e venda. Como posso ajudar você hoje?`,
      showChannels: true,
    },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);

  const cleanNumber = settings.whatsappNumber.replace(/\D/g, '');
  const facebookHref = settings.facebookUrl || 'https://www.facebook.com/share/1FaiWNPgDd/';
  const waHref = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(
    'Olá Aritana! A Sofia me direcionou pelo site e gostaria de agendar um atendimento.'
  )}`;

  useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  const sendQuestion = async (rawText: string) => {
    const question = rawText.trim();
    if (!question || loading) return;

    const userMsg: ChatMessage = {
      id: `user_${Date.now()}`,
      sender: 'user',
      text: question,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const buildFallbackReply = (q: string): string => {
      const lower = q.toLowerCase();
      if (lower.includes('facebook') || lower.includes('face') || lower.includes('rede') || lower.includes('instagram')) {
        return `Você pode acompanhar as novidades de ${settings.brokerName} no Facebook oficial ou conversar diretamente pelo WhatsApp (87) 98825-2933 — atendimento somente com hora marcada.`;
      }
      if (lower.includes('whatsapp') || lower.includes('whats') || lower.includes('contato') || lower.includes('falar') || lower.includes('hora')) {
        return `O atendimento digital de ${settings.brokerName} (${settings.creci}) acontece somente com hora marcada pelo WhatsApp (87) 98825-2933.`;
      }
      if (lower.includes('cidade') || lower.includes('regi') || lower.includes('petrolina') || lower.includes('juazeiro') || lower.includes('vale') || lower.includes('condom')) {
        return `Atuamos em mais de 30 condomínios de Petrolina - PE e região do Vale do São Francisco (incluindo Juazeiro e Lagoa Grande), com imóveis residenciais e comerciais. Chame no WhatsApp (87) 98825-2933 para agendar seu horário.`;
      }
      if (lower.includes('regulariz') || lower.includes('escritura') || lower.includes('documento')) {
        return `Sim! Realizamos regularização de imóveis com sigilo, compromisso e segurança documental. Fale pelo WhatsApp (87) 98825-2933 para agendar uma análise.`;
      }
      if (lower.includes('alug') || lower.includes('loca') || lower.includes('inadimpl') || lower.includes('inquilin') || lower.includes('administra') || lower.includes('repasse') || lower.includes('cadastr')) {
        return `${settings.brokerName} administra aluguel em mais de 30 condomínios: contratos jurídicos, garantia locatícia, ficha de cadastro do inquilino, cobranças, repasses e manutenções terceirizadas. Chame no WhatsApp (87) 98825-2933 para cadastrar seu imóvel.`;
      }
      if (lower.includes('financ') || lower.includes('entrada') || lower.includes('parcela') || lower.includes('servi')) {
        return `Atuamos com administração de aluguéis (mais de 30 condomínios), regularização de imóveis, financiamento, compra e venda. Simule na página de cada imóvel ou agende pelo WhatsApp (87) 98825-2933.`;
      }
      return `Temos ${propertiesCount > 0 ? `${propertiesCount} imóveis e lançamentos selecionados` : 'excelentes opções'} em Petrolina e no Vale do São Francisco. Fale com ${settings.brokerName} pelo WhatsApp (87) 98825-2933 ou acompanhe no Facebook.`;
    };

    try {
      const res = await fetch('/api/ai/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question,
          brokerName: settings.brokerName,
          creci: settings.creci,
          instagramHandle: settings.instagramHandle,
          facebookUrl: facebookHref,
          whatsappNumber: settings.whatsappNumber,
          propertiesCount,
        }),
      });
      const ct = res.headers.get('content-type') || '';
      const data =
        res.ok && ct.includes('application/json')
          ? ((await res.json()) as { reply?: string })
          : {};
      setMessages((prev) => [
        ...prev,
        {
          id: `sofia_${Date.now()}`,
          sender: 'sofia',
          text: data.reply || buildFallbackReply(question),
          showChannels: true,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `sofia_${Date.now()}`,
          sender: 'sofia',
          text: buildFallbackReply(question),
          showChannels: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendQuestion(input);
  };

  return (
    <div className="fixed bottom-4 left-4 sm:bottom-5 sm:left-5 z-50">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 w-[calc(100vw-2.5rem)] sm:w-[375px] bg-[#FAF9F6] border border-[#181E25]/15 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[74vh]"
            role="dialog"
            aria-label="Assistente Virtual Sofia"
          >
            {/* Header with Sofia's Humanized Photo & Name */}
            <div className="bg-[#181E25] text-white px-4 py-3.5 flex items-center justify-between gap-3 border-b border-white/10">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-[#BE1E22] shrink-0 bg-[#28313C]">
                  <img
                    src={BRAND_IMAGES.assistant}
                    alt="Sofia - Assistente Virtual"
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <div className="font-serif text-lg font-semibold leading-tight text-white">
                    Sofia
                  </div>
                  <div className="text-[11px] text-[#F06468] truncate">
                    Assistente · {settings.brokerName} · {settings.creci}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fechar assistente Sofia"
                className="w-9 h-9 rounded-full hover:bg-white/10 text-white/80 hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Official Broker Social Channels Bar */}
            <div className="bg-white px-4 py-2.5 border-b border-[#181E25]/10 flex items-center justify-between gap-2 text-xs">
              <span className="text-[#181E25]/65 font-medium truncate">
                Canais oficiais:
              </span>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#25D366]/12 hover:bg-[#25D366]/20 text-[#15803D] font-semibold transition-colors"
                >
                  <OfficialWhatsAppIcon className="w-3.5 h-3.5" />
                  WhatsApp
                </a>
                <a
                  href={facebookHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#1877F2]/10 hover:bg-[#1877F2]/18 text-[#1877F2] font-semibold transition-colors"
                >
                  <OfficialFacebookIcon className="w-3.5 h-3.5" />
                  Facebook
                </a>
              </div>
            </div>

            {/* Conversation History */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FAF9F6]"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-[#181E25] text-white rounded-br-sm'
                        : 'bg-white border border-[#181E25]/10 text-[#181E25] rounded-bl-sm'
                    }`}
                  >
                    {msg.text}

                    {msg.sender === 'sofia' && msg.showChannels && (
                      <div className="mt-2.5 pt-2 border-t border-[#181E25]/8 flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                        <a
                          href={waHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#15803D] hover:underline"
                        >
                          <OfficialWhatsAppIcon className="w-3.5 h-3.5" />
                          WhatsApp
                        </a>
                        <span aria-hidden="true" className="text-[#181E25]/25">
                          ·
                        </span>
                        <a
                          href={facebookHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#1877F2] hover:underline"
                        >
                          <OfficialFacebookIcon className="w-3.5 h-3.5" />
                          Facebook
                        </a>
                        <span aria-hidden="true" className="text-[#181E25]/25">
                          ·
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setOpen(false);
                            onNavigate('/imoveis');
                          }}
                          className="text-[#181E25] hover:text-[#BE1E22] underline cursor-pointer"
                        >
                          Ver catálogo
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex items-start">
                  <div className="bg-white border border-[#181E25]/10 text-[#181E25]/65 rounded-2xl rounded-bl-sm px-3.5 py-2 text-xs">
                    Sofia está respondendo...
                  </div>
                </div>
              )}

              {/* Quick FAQ Buttons */}
              <div className="pt-1 flex flex-wrap gap-1.5">
                {QUICK_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => void sendQuestion(q)}
                    disabled={loading}
                    className="px-2.5 py-1.5 bg-white hover:bg-[#181E25] text-[#181E25] hover:text-white border border-[#181E25]/15 rounded-lg text-[11px] font-medium transition-colors cursor-pointer"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="p-3 bg-white border-t border-[#181E25]/10 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Pergunte algo simples para a Sofia..."
                aria-label="Mensagem para a assistente Sofia"
                className="flex-1 px-3 py-2 bg-[#FAF9F6] border border-[#181E25]/15 rounded-xl text-xs sm:text-sm text-[#181E25] focus:outline-none focus:border-[#BE1E22]"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                aria-label="Enviar mensagem"
                className="w-10 h-10 rounded-xl bg-[#BE1E22] hover:bg-[#9E171B] disabled:opacity-45 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <Send className="w-4 h-4 text-white" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Left-Side Humanized Launcher Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Fechar assistente Sofia' : 'Conversar com Sofia, assistente da corretora'}
        className="group flex items-center gap-3 bg-[#181E25] hover:bg-[#232B34] text-white border border-[#BE1E22]/55 rounded-full pl-1.5 pr-4 py-1.5 shadow-xl transition-transform duration-200 hover:scale-[1.03] cursor-pointer"
      >
        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden border-2 border-[#BE1E22] shrink-0">
          <img
            src={BRAND_IMAGES.assistant}
            alt="Sofia - Assistente Virtual"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="w-full h-full object-cover object-top"
          />
        </div>
        <div className="text-left pr-1">
          <div className="text-xs sm:text-sm font-semibold text-white leading-tight">
            Sofia
          </div>
          <div className="text-[11px] text-[#F06468] leading-tight whitespace-nowrap">
            {open ? 'Fechar conversa' : 'Assistente · Dúvidas'}
          </div>
        </div>
      </button>
    </div>
  );
};
