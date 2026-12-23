import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Search,
  Sparkles,
} from 'lucide-react';
import type { SmartSearchAnswers } from '../types.ts';

interface SmartSearchWizardProps {
  onSubmit: (answers: SmartSearchAnswers) => Promise<void>;
  isSearching: boolean;
}

const STEPS = [
  {
    key: 'peopleCount' as const,
    number: '01',
    question: 'Para quantas pessoas é o imóvel?',
    subtitle: 'Definimos metragem ideal e distribuição de dormitórios para sua rotina.',
    options: [
      'Apenas 1 pessoa',
      '2 pessoas (casal ou amigos)',
      'Família de 3 a 4 pessoas',
      'Família grande (5 ou mais pessoas)',
    ],
  },
  {
    key: 'studentOrUniversity' as const,
    number: '02',
    question: 'Você é estudante ou busca próximo de faculdade?',
    subtitle: 'Consideramos deslocamento ágil para UNIVASF, FACAPE e avenidas principais.',
    options: [
      'Sim, quero ficar próximo à UNIVASF ou FACAPE',
      'Sim, estudo ou trabalho híbrido com fácil acesso',
      'Não é prioridade no momento',
    ],
  },
  {
    key: 'occupancyPreference' as const,
    number: '03',
    question: 'Prefere imóvel exclusivo ou compartilhado?',
    subtitle: 'Temos opções bem distribuídas para morar só, em família ou dividir.',
    options: [
      'Exclusivo para mim ou minha família',
      'Compartilhado (dividir custos com privacidade)',
      'Aberto às melhores sugestões',
    ],
  },
  {
    key: 'lifestyle' as const,
    number: '04',
    question: 'Qual o estilo de imóvel ou objetivo desejado?',
    subtitle: 'Escolha a atmosfera que mais combina com o seu momento.',
    options: [
      'Apartamento com lazer completo e segurança',
      'Casa em condomínio fechado com privacidade',
      'Terreno plano para construir ou investir',
      'Praticidade urbana perto de serviços e da Orla',
    ],
  },
  {
    key: 'region' as const,
    number: '05',
    question: 'Preferência de região em Petrolina ou Vale do São Francisco?',
    subtitle: 'Selecionamos bairros com excelente liquidez e segurança documental.',
    options: [
      'Petrolina (Orla, Centro, Areia Branca, Vila Mocó)',
      'Condomínios de Petrolina (Valle das Mangueiras / São Francisco)',
      'Juazeiro - BA (Orla II, Centro, próximo à Ponte)',
      'Qualquer cidade do Vale do São Francisco',
    ],
  },
  {
    key: 'budgetRange' as const,
    number: '06',
    question: 'Faixa de investimento aproximada (opcional)',
    subtitle: 'Escolha uma referência ou avance direto para ver a seleção personalizada.',
    options: [
      'Até R$ 350,000',
      'Entre R$ 350,000 e R$ 700,000',
      'Entre R$ 700,000 e R$ 1,200,000',
      'Acima de R$ 1,200,000',
      'Locação, regularização ou conversar com a Aritana',
    ],
  },
];

export const SmartSearchWizard: React.FC<SmartSearchWizardProps> = ({
  onSubmit,
  isSearching,
}) => {
  const [freeText, setFreeText] = useState('');
  const [wizardOpen, setWizardOpen] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [answers, setAnswers] = useState<SmartSearchAnswers>({
    freeText: '',
    peopleCount: '',
    studentOrUniversity: '',
    occupancyPreference: '',
    lifestyle: '',
    region: '',
    budgetRange: '',
  });

  const currentStep = STEPS[stepIndex];

  const goToStep = (nextIdx: number) => {
    setDirection(nextIdx >= stepIndex ? 1 : -1);
    setStepIndex(nextIdx);
  };

  const handleOptionSelect = (value: string) => {
    const updated = { ...answers, [currentStep.key]: value, freeText };
    setAnswers(updated);
    if (stepIndex < STEPS.length - 1) {
      setTimeout(() => goToStep(stepIndex + 1), 170);
    }
  };

  const handleQuickSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit({ ...answers, freeText });
  };

  const handleFinishWizard = async () => {
    await onSubmit({ ...answers, freeText });
  };

  return (
    <div className="bg-white/95 backdrop-blur-xl border border-[#BE1E22]/30 rounded-2xl shadow-2xl p-6 sm:p-8 lg:p-10">
      {/* Main Conversational Prompt */}
      <form onSubmit={handleQuickSearch} className="space-y-4">
        <label
          htmlFor="smart-search-input"
          className="block font-serif text-2xl sm:text-3xl font-semibold text-[#181E25]"
        >
          Me conta o que você precisa no seu próximo imóvel?
        </label>
        <p className="text-sm text-[#181E25]/70 max-w-2xl">
          Descreva com suas palavras ou responda às 6 perguntas guiadas para nossa inteligência consultiva revelar as opções certas.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 pt-1">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-[#BE1E22] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="smart-search-input"
              type="text"
              value={freeText}
              onChange={(e) => setFreeText(e.target.value)}
              placeholder="Ex: Casa em condomínio em Petrolina, terreno no Valle São Francisco ou apartamento perto da UNIVASF..."
              className="w-full pl-12 pr-4 py-4 bg-[#FAF9F6] border border-[#181E25]/15 rounded-xl text-sm sm:text-base text-[#181E25] placeholder:text-[#181E25]/45 focus:border-[#BE1E22] focus:bg-white transition-colors"
            />
          </div>
          <button
            type="submit"
            disabled={isSearching}
            className="px-7 py-4 bg-[#181E25] hover:bg-[#232B34] disabled:opacity-60 text-white font-semibold text-sm rounded-xl transition-all flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer border border-[#BE1E22]/40"
          >
            <Sparkles className="w-4 h-4 text-[#F06468]" />
            {isSearching ? 'Analisando perfil...' : 'Encontrar imóveis'}
          </button>
        </div>
      </form>

      {/* Guided Discovery Toggle / Animated Cards */}
      <div className="mt-6 pt-5 border-t border-[#181E25]/10">
        {!wizardOpen ? (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-sm text-[#181E25]/75">
              Prefere um atendimento passo a passo? Responda em 6 cards rápidos.
            </div>
            <button
              type="button"
              onClick={() => setWizardOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-[#BE1E22] text-[#181E25] font-semibold text-sm hover:bg-[#BE1E22]/12 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Iniciar Busca Guiada (6 etapas)
              <ArrowRight className="w-4 h-4 text-[#9E171B]" />
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Progress Header */}
            <div className="flex items-center justify-between gap-4">
              <div className="text-xs font-semibold text-[#9E171B] tabular-nums">
                Etapa {String(stepIndex + 1).padStart(2, '0')} de{' '}
                {String(STEPS.length).padStart(2, '0')}
              </div>
              <div className="flex items-center gap-1.5 flex-1 max-w-xs">
                {STEPS.map((s, idx) => (
                  <button
                    key={s.key}
                    type="button"
                    onClick={() => goToStep(idx)}
                    aria-label={`Ir para etapa ${idx + 1}`}
                    className="h-1.5 flex-1 rounded-full bg-[#181E25]/10 overflow-hidden cursor-pointer"
                  >
                    <motion.div
                      initial={false}
                      animate={{ scaleX: idx <= stepIndex ? 1 : 0 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      style={{ transformOrigin: '0% 50%' }}
                      className="w-full h-full bg-[#BE1E22]"
                    />
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setWizardOpen(false)}
                className="text-xs text-[#181E25]/55 hover:text-[#181E25] cursor-pointer"
              >
                Minimizar
              </button>
            </div>

            {/* Choreographed Question Card */}
            <div className="overflow-hidden">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentStep.key}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -24 }}
                  transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                >
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#181E25]">
                    {currentStep.number}. {currentStep.question}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#181E25]/65 mt-1">
                    {currentStep.subtitle}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                    {currentStep.options.map((opt) => {
                      const selected = answers[currentStep.key] === opt;
                      return (
                        <motion.button
                          key={opt}
                          type="button"
                          whileHover={{ y: -1 }}
                          whileTap={{ scale: 0.99 }}
                          onClick={() => handleOptionSelect(opt)}
                          className={`text-left px-4 py-3.5 rounded-xl border text-sm font-medium transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                            selected
                              ? 'border-[#BE1E22] bg-[#181E25] text-white shadow-sm'
                              : 'border-[#181E25]/12 bg-[#FAF9F6] text-[#181E25] hover:border-[#BE1E22]/75 hover:bg-white'
                          }`}
                        >
                          <span>{opt}</span>
                          {selected && <Check className="w-4 h-4 text-[#F06468] shrink-0" />}
                        </motion.button>
                      );
                    })}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Wizard Navigation */}
            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => goToStep(Math.max(0, stepIndex - 1))}
                disabled={stepIndex === 0}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#181E25]/70 hover:text-[#181E25] disabled:opacity-35 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Voltar
              </button>

              {stepIndex < STEPS.length - 1 ? (
                <button
                  type="button"
                  onClick={() => goToStep(stepIndex + 1)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-[#181E25] hover:text-[#9E171B] cursor-pointer"
                >
                  Pular / Próxima
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleFinishWizard}
                  disabled={isSearching}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#BE1E22] hover:bg-[#9E171B] text-white font-semibold text-sm rounded-xl transition-colors cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  {isSearching ? 'Montando seleção ideal...' : 'Ver Minhas Opções Ideais'}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
