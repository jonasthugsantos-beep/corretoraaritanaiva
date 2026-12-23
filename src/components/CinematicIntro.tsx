import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface CinematicIntroProps {
  brokerName: string;
  creci: string;
  backdropImage: string;
  onComplete: () => void;
}

const CINEMATIC_EASE = [0.16, 1, 0.3, 1] as const;

export const CinematicIntro: React.FC<CinematicIntroProps> = ({
  brokerName,
  creci,
  backdropImage,
  onComplete,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Exact 6.0s cinematic timeline (5.25s sequence + 0.75s dissolve)
    const exitDelay = shouldReduceMotion ? 650 : 5250;
    const doneDelay = shouldReduceMotion ? 1100 : 6000;

    const exitTimer = window.setTimeout(() => setIsExiting(true), exitDelay);
    const doneTimer = window.setTimeout(() => onComplete(), doneDelay);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete, shouldReduceMotion]);

  const handleSkip = () => {
    if (isExiting) return;
    setIsExiting(true);
    window.setTimeout(() => onComplete(), 380);
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Apresentação ${brokerName}`}
      initial={{ opacity: 1 }}
      animate={
        isExiting
          ? { opacity: 0, scale: shouldReduceMotion ? 1 : 1.025 }
          : { opacity: 1, scale: 1 }
      }
      transition={{ duration: isExiting ? 0.75 : 0.3, ease: CINEMATIC_EASE }}
      className="fixed inset-0 z-[100] bg-[#0B0E12] text-[#FAF9F6] overflow-hidden flex flex-col items-center justify-center select-none will-change-[opacity,transform]"
    >
      {/* Layer 1: GPU-only gentle dolly over instant local WebP architectural backdrop */}
      <motion.div
        aria-hidden="true"
        initial={shouldReduceMotion ? { opacity: 0.28 } : { opacity: 0, scale: 1.08 }}
        animate={
          shouldReduceMotion
            ? { opacity: 0.28 }
            : { opacity: 0.34, scale: 1.0 }
        }
        transition={{
          opacity: { duration: 2.6, ease: 'easeOut' },
          scale: { duration: 5.8, ease: 'easeOut' },
        }}
        className="absolute inset-0 pointer-events-none will-change-[transform,opacity]"
      >
        <img
          src={backdropImage}
          alt=""
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* Atmospheric vignette + warm crimson horizon glow (zero SVG blur filters = locked 60fps) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-gradient-to-b from-[#0B0E12]/92 via-[#0B0E12]/62 to-[#0B0E12]/95"
      />
      <motion.div
        aria-hidden="true"
        initial={{ opacity: shouldReduceMotion ? 0.65 : 0 }}
        animate={{ opacity: 0.85 }}
        transition={{ duration: 2.2, delay: 0.4, ease: 'easeOut' }}
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 42% at 50% 46%, rgba(190,30,34,0.20), rgba(24,30,37,0.22) 55%, transparent 80%)',
        }}
      />

      {/* Layer 2: Completely Open, Free-Floating Composition (Zero circles or boxes) */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-8 flex flex-col items-center justify-center">
        {/* Realistic Contemporary Residence Architectural Elevation */}
        <svg
          viewBox="0 0 980 340"
          className="w-full max-w-[920px] h-auto overflow-visible"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="introMainStroke" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#9E171B" />
              <stop offset="28%" stopColor="#E0484C" />
              <stop offset="56%" stopColor="#FAF9F6" />
              <stop offset="82%" stopColor="#E8ECEF" />
              <stop offset="100%" stopColor="#BE1E22" />
            </linearGradient>

            <linearGradient id="introFineStroke" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F06468" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#FAF9F6" stopOpacity="0.58" />
            </linearGradient>

            <linearGradient id="introWarmInterior" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFE1C4" stopOpacity="0.34" />
              <stop offset="52%" stopColor="#E8A26A" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#181E25" stopOpacity="0.06" />
            </linearGradient>

            <linearGradient id="introGlassSheen" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.24" />
              <stop offset="48%" stopColor="#F8DADA" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="introFacadeShade" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1F2730" stopOpacity="0.62" />
              <stop offset="100%" stopColor="#0B0E12" stopOpacity="0.88" />
            </linearGradient>

            <linearGradient id="introWaterReflect" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#E0484C" stopOpacity="0.20" />
              <stop offset="100%" stopColor="#E0484C" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Architectural Volume & Dusk Interior Lighting Materialization */}
          <motion.g
            initial={{ opacity: shouldReduceMotion ? 1 : 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: shouldReduceMotion ? 0 : 1.7, ease: 'easeOut' }}
          >
            {/* Shaded concrete / plaster volumes for 3D depth */}
            <polygon points="150,116 382,100 382,182 150,184" fill="url(#introFacadeShade)" />
            <polygon points="150,116 112,134 112,198 150,184" fill="#06090D" fillOpacity="0.78" />
            <polygon points="592,182 802,186 802,262 592,262" fill="url(#introFacadeShade)" />
            <polygon points="382,100 488,52 592,106 592,182 382,182" fill="#131920" fillOpacity="0.45" />

            {/* Warm dusk interior illumination through panoramic glass */}
            <rect x="388" y="106" width="198" height="154" fill="url(#introWarmInterior)" />
            <rect x="194" y="126" width="148" height="44" fill="url(#introWarmInterior)" />
            <rect x="612" y="194" width="156" height="66" fill="url(#introWarmInterior)" />

            {/* Diagonal glass reflections */}
            <polygon points="392,106 462,106 424,260 388,260" fill="url(#introGlassSheen)" />
            <polygon points="492,106 544,106 508,260 472,260" fill="url(#introGlassSheen)" />
            <polygon points="622,194 676,194 648,260 612,260" fill="url(#introGlassSheen)" />

            {/* Subtle terrace downlight & pool horizon reflection */}
            <ellipse cx="488" cy="263" rx="165" ry="12" fill="url(#introWaterReflect)" />
            <ellipse cx="690" cy="263" rx="95" ry="9" fill="url(#introWaterReflect)" />
          </motion.g>

          {/* 1. Horizon Ground Plane & Reflecting Pool Steps */}
          <motion.path
            d="M 30 262 L 950 262"
            stroke="url(#introMainStroke)"
            strokeWidth="1.45"
            strokeLinecap="round"
            initial={{ pathLength: shouldReduceMotion ? 1 : 0, opacity: 0.35 }}
            animate={{ pathLength: 1, opacity: 0.95 }}
            transition={{ duration: 0.95, delay: 0.05, ease: CINEMATIC_EASE }}
          />
          <motion.path
            d="M 215 275 L 775 275"
            stroke="#E0484C"
            strokeOpacity="0.58"
            strokeWidth="1"
            strokeLinecap="round"
            initial={{ pathLength: shouldReduceMotion ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.85, delay: 0.25, ease: CINEMATIC_EASE }}
          />
          <motion.path
            d="M 310 289 L 680 289 M 385 302 L 605 302"
            stroke="#E0484C"
            strokeOpacity="0.28"
            strokeWidth="0.9"
            strokeLinecap="round"
            initial={{ pathLength: shouldReduceMotion ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9, delay: 1.45, ease: CINEMATIC_EASE }}
          />

          {/* 2. Primary Sculptural Gable Roofline */}
          <motion.path
            d="M 326 106 L 488 42 L 650 118"
            stroke="url(#introMainStroke)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: shouldReduceMotion ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.2, delay: 0.2, ease: CINEMATIC_EASE }}
          />
          <motion.path
            d="M 346 112 L 488 55 L 632 122"
            stroke="#FAF9F6"
            strokeOpacity="0.65"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: shouldReduceMotion ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.05, delay: 0.45, ease: CINEMATIC_EASE }}
          />

          {/* 3. Left Cantilevered Upper Suite & Perspective Side Wall */}
          <motion.path
            d="M 150 116 L 382 100 L 382 182 L 150 184 Z"
            stroke="url(#introMainStroke)"
            strokeWidth="2"
            strokeLinejoin="round"
            initial={{ pathLength: shouldReduceMotion ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.3, delay: 0.38, ease: CINEMATIC_EASE }}
          />
          <motion.path
            d="M 150 116 L 112 134 L 112 198 L 150 184 M 112 198 L 244 198 L 244 262"
            stroke="url(#introFineStroke)"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: shouldReduceMotion ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.1, delay: 0.62, ease: CINEMATIC_EASE }}
          />
          {/* Panoramic Upper Window Mullions */}
          <motion.path
            d="M 194 126 L 342 120 L 342 170 L 194 172 Z M 244 124 L 244 171 M 293 122 L 293 170"
            stroke="#FAF9F6"
            strokeOpacity="0.82"
            strokeWidth="1.05"
            initial={{ pathLength: shouldReduceMotion ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.95, delay: 0.98, ease: CINEMATIC_EASE }}
          />

          {/* 4. Central Double-Height Glass Atrium & Mezzanine */}
          <motion.path
            d="M 382 100 L 382 262 M 592 108 L 592 262 M 382 182 L 592 182"
            stroke="url(#introMainStroke)"
            strokeWidth="1.8"
            strokeLinecap="round"
            initial={{ pathLength: shouldReduceMotion ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.1, delay: 0.75, ease: CINEMATIC_EASE }}
          />
          <motion.path
            d="M 435 78 L 435 262 M 488 56 L 488 262 M 541 82 L 541 262 M 382 140 L 592 140"
            stroke="#FAF9F6"
            strokeOpacity="0.62"
            strokeWidth="0.95"
            initial={{ pathLength: shouldReduceMotion ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.05, delay: 1.05, ease: CINEMATIC_EASE }}
          />

          {/* Pivot Entrance Door */}
          <motion.path
            d="M 294 184 L 294 262 M 344 183 L 344 262 M 294 184 L 344 183 M 332 222 L 332 234"
            stroke="#E0484C"
            strokeWidth="1.5"
            strokeLinecap="round"
            initial={{ pathLength: shouldReduceMotion ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.85, delay: 1.25, ease: CINEMATIC_EASE }}
          />

          {/* 5. Right Gourmet Terrace Wing & Architectural Pergola */}
          <motion.path
            d="M 592 174 L 838 180 L 838 190 L 592 186 M 794 189 L 794 262 M 812 189 L 812 262"
            stroke="url(#introMainStroke)"
            strokeWidth="1.85"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: shouldReduceMotion ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.15, delay: 0.88, ease: CINEMATIC_EASE }}
          />
          <motion.path
            d="M 612 194 L 768 194 L 768 262 M 664 194 L 664 262 M 716 194 L 716 262 M 626 174 L 650 144 L 822 152 L 838 180"
            stroke="#FAF9F6"
            strokeOpacity="0.66"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: shouldReduceMotion ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.05, delay: 1.25, ease: CINEMATIC_EASE }}
          />

          {/* 6. Minimalist Estate Cypress Foliage */}
          <motion.path
            d="M 86 262 C 80 222, 88 172, 96 150 C 104 172, 112 222, 106 262 M 66 262 C 62 238, 68 206, 74 192 C 80 206, 84 238, 80 262"
            stroke="#E0484C"
            strokeOpacity="0.48"
            strokeWidth="1.1"
            strokeLinecap="round"
            initial={{ pathLength: shouldReduceMotion ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9, delay: 1.48, ease: CINEMATIC_EASE }}
          />
          <motion.path
            d="M 852 262 C 846 226, 856 180, 864 158 C 872 180, 880 226, 874 262 M 888 262 C 884 238, 891 208, 897 194 C 903 208, 908 238, 904 262"
            stroke="#E0484C"
            strokeOpacity="0.48"
            strokeWidth="1.1"
            strokeLinecap="round"
            initial={{ pathLength: shouldReduceMotion ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9, delay: 1.56, ease: CINEMATIC_EASE }}
          />
        </svg>

        {/* Layer 3: Large, Open, Free-Floating Written Site Name (Zero square/circle container) */}
        <div className="w-full max-w-[940px] -mt-1 sm:-mt-4 flex flex-col items-center text-center">
          <svg
            viewBox="0 0 980 132"
            className="w-full h-auto overflow-visible"
            role="img"
            aria-label={brokerName}
          >
            <defs>
              <linearGradient id="introNameFill" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FAF9F6" />
                <stop offset="50%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#F06468" />
              </linearGradient>

              <linearGradient id="introWriteEdge" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="white" stopOpacity="1" />
                <stop offset="86%" stopColor="white" stopOpacity="1" />
                <stop offset="100%" stopColor="white" stopOpacity="0" />
              </linearGradient>

              <radialGradient id="introPenGlint" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                <stop offset="45%" stopColor="#E0484C" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#E0484C" stopOpacity="0" />
              </radialGradient>

              <mask id="introWriteReveal">
                <motion.rect
                  x="0"
                  y="0"
                  height="132"
                  fill="url(#introWriteEdge)"
                  initial={{ width: shouldReduceMotion ? 980 : 0 }}
                  animate={{ width: 980 }}
                  transition={{ duration: 1.8, delay: 2.15, ease: [0.22, 1, 0.36, 1] }}
                />
              </mask>
            </defs>

            <g mask={shouldReduceMotion ? undefined : 'url(#introWriteReveal)'}>
              <motion.text
                x="490"
                y="84"
                textAnchor="middle"
                fontFamily="'Plus Jakarta Sans', sans-serif"
                fontSize="82"
                fontWeight="800"
                letterSpacing="-2"
                fill="url(#introNameFill)"
                stroke="#E0484C"
                strokeWidth="1.2"
                strokeDasharray="680"
                initial={
                  shouldReduceMotion
                    ? { strokeDashoffset: 0, fillOpacity: 1, strokeOpacity: 0.35 }
                    : { strokeDashoffset: 680, fillOpacity: 0, strokeOpacity: 1 }
                }
                animate={{
                  strokeDashoffset: 0,
                  fillOpacity: 1,
                  strokeOpacity: 0.35,
                }}
                transition={{
                  strokeDashoffset: { duration: 1.8, delay: 2.15, ease: CINEMATIC_EASE },
                  fillOpacity: { duration: 1.0, delay: 3.0, ease: 'easeOut' },
                  strokeOpacity: { duration: 0.8, delay: 3.55, ease: 'easeOut' },
                }}
              >
                {brokerName}
              </motion.text>
            </g>

            {/* Light pen nib tracking cleanly across the signature */}
            {!shouldReduceMotion && (
              <motion.circle
                cy="62"
                r="16"
                fill="url(#introPenGlint)"
                initial={{ cx: 190, opacity: 0 }}
                animate={{
                  cx: [190, 790],
                  opacity: [0, 0.92, 0.85, 0],
                }}
                transition={{
                  cx: { duration: 1.7, delay: 2.18, ease: [0.22, 1, 0.36, 1] },
                  opacity: { duration: 1.7, delay: 2.18, times: [0, 0.12, 0.85, 1] },
                }}
              />
            )}

            {/* Open calligraphic signature flourish underline */}
            <motion.path
              d="M 185 110 Q 490 124 795 107"
              stroke="url(#introMainStroke)"
              strokeWidth="1.8"
              strokeLinecap="round"
              fill="none"
              initial={{ pathLength: shouldReduceMotion ? 1 : 0, opacity: 0.2 }}
              animate={{ pathLength: 1, opacity: 0.95 }}
              transition={{ duration: 1.3, delay: 2.8, ease: CINEMATIC_EASE }}
            />
          </svg>

          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: shouldReduceMotion ? 0 : 3.6, ease: CINEMATIC_EASE }}
            className="mt-1 sm:mt-2 px-2 flex flex-wrap items-center justify-center gap-x-2.5 sm:gap-x-3 gap-y-1 text-[11px] sm:text-sm text-[#F06468] tracking-[0.12em]"
          >
            <span className="text-[#FAF9F6]/90 font-medium">Corretora de Imóveis</span>
            <span aria-hidden="true" className="text-[#F06468]/50">·</span>
            <span>Escritório Digital</span>
            <span aria-hidden="true" className="text-[#F06468]/50">·</span>
            <span>Petrolina - PE</span>
            <span aria-hidden="true" className="text-[#F06468]/50">·</span>
            <span className="tabular-nums">{creci}</span>
          </motion.div>
        </div>
      </div>

      {/* Subtle Skip Button (44px accessible touch target) */}
      <motion.button
        type="button"
        onClick={handleSkip}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.82 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        className="fixed bottom-5 right-5 z-20 min-h-[44px] px-4 py-2 text-xs font-medium text-[#FAF9F6]/80 hover:text-[#F06468] transition-colors cursor-pointer"
      >
        Entrar no site →
      </motion.button>

      {/* Bottom Edge Progress Hairline (exact 5.25s + 0.75s dissolve = 6.0s) */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 5.25, ease: 'linear' }}
          style={{ transformOrigin: '0% 50%' }}
          className="fixed bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#9E171B] via-[#E0484C] to-[#BE1E22]"
        />
      )}
    </motion.div>
  );
};
