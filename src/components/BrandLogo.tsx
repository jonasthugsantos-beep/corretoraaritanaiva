import React from 'react';

interface BrandLogoProps {
  variant?: 'horizontal' | 'light' | 'icon' | 'seal';
  className?: string;
}

/**
 * Faithful vector recreation of the Aritana Iva Corretora de Imóveis logo:
 * - Crimson red circular seal (#BE1E22)
 * - White rounded-square mark with bold charcoal "A" and city buildings
 * - Sweeping upward crimson swoosh arrow across the "A"
 * - "Aritana Iva / CORRETORA DE IMÓVEIS / Escritório Digital"
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'horizontal',
  className = '',
}) => {
  const isLight = variant === 'light';
  const primaryColor = isLight ? '#FAF9F6' : '#14191F';

  const emblemMark = (size = 38) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="32" cy="32" r="31" fill="#BE1E22" stroke="#8F1316" strokeWidth="2" />
      <rect x="13" y="13" width="38" height="38" rx="7" fill="#FFFFFF" />
      {/* Bold geometric charcoal letter "A" */}
      <path
        d="M29.2 19.2H34.8L45.2 44.8H38.6L32 27.2L25.4 44.8H18.8L29.2 19.2Z"
        fill="#3B4249"
      />
      {/* City building silhouettes nested inside the "A" */}
      <rect x="26.6" y="37.4" width="3.1" height="7.4" fill="#3B4249" />
      <rect x="30.5" y="32.2" width="3.6" height="12.6" fill="#3B4249" />
      <rect x="34.8" y="35.8" width="2.9" height="9" fill="#3B4249" />
      {/* Clean building windows */}
      <rect x="31.5" y="33.8" width="1.6" height="1.2" fill="#FFFFFF" />
      <rect x="31.5" y="36.0" width="1.6" height="1.2" fill="#FFFFFF" />
      <rect x="31.5" y="38.2" width="1.6" height="1.2" fill="#FFFFFF" />
      <rect x="31.5" y="40.4" width="1.6" height="1.2" fill="#FFFFFF" />
      <rect x="27.5" y="38.8" width="1.3" height="1.1" fill="#FFFFFF" />
      <rect x="27.5" y="40.9" width="1.3" height="1.1" fill="#FFFFFF" />
      <rect x="35.6" y="37.4" width="1.2" height="1.1" fill="#FFFFFF" />
      <rect x="35.6" y="39.5" width="1.2" height="1.1" fill="#FFFFFF" />
      {/* Subtle white shadow rim beneath swoosh for crisp separation */}
      <path
        d="M16.2 44.6C25.8 43.2 35.6 36.6 40.3 25.0L45.0 26.8C39.2 39.2 28.8 46.2 16.2 44.6Z"
        fill="#FFFFFF"
      />
      {/* Dynamic crimson curved upward swoosh arrow */}
      <path
        d="M16.8 44.2C26.4 42.6 35.6 36.0 40.2 25.4L44.0 26.6C38.5 38.4 28.4 45.0 16.8 44.2Z"
        fill="#BE1E22"
      />
      {/* Arrow head pointing upward */}
      <path
        d="M41.2 20.0L46.4 26.9L42.8 27.3L39.2 25.2L41.2 20.0Z"
        fill="#9E171B"
      />
      {/* Crisp metallic star/key highlight on arrow tip */}
      <circle cx="42.1" cy="23.2" r="1.45" fill="#E6E9ED" />
    </svg>
  );

  if (variant === 'seal') {
    return (
      <svg
        viewBox="0 0 220 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Aritana Iva Corretora de Imóveis · Escritório Digital"
        className={`shrink-0 ${className || 'w-44 h-44'}`}
      >
        <defs>
          <radialGradient id="aritanaSealGrad" cx="50%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#CC2328" />
            <stop offset="70%" stopColor="#B81B1F" />
            <stop offset="100%" stopColor="#8F1316" />
          </radialGradient>
        </defs>
        <circle cx="110" cy="110" r="106" fill="url(#aritanaSealGrad)" stroke="#14191F" strokeWidth="6" />
        <circle cx="110" cy="110" r="99" fill="none" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="1" />

        {/* White Rounded-Square Icon Box */}
        <rect x="66" y="28" width="88" height="84" rx="14" fill="#FFFFFF" />

        {/* Stylized Bold Charcoal "A" */}
        <path
          d="M101.8 40H118.2L141.5 99H124.2L110 61.5L95.8 99H78.5L101.8 40Z"
          fill="#3E454C"
        />

        {/* White-slitted Building Silhouettes rising inside the "A" */}
        <g>
          {/* Left building */}
          <path d="M97 99V78H105.5V99H97Z" fill="#3E454C" stroke="#FFFFFF" strokeWidth="1.2" />
          <rect x="99.3" y="81.5" width="1.6" height="2" fill="#FFFFFF" />
          <rect x="102.0" y="81.5" width="1.6" height="2" fill="#FFFFFF" />
          <rect x="99.3" y="85.5" width="1.6" height="2" fill="#FFFFFF" />
          <rect x="102.0" y="85.5" width="1.6" height="2" fill="#FFFFFF" />
          <rect x="99.3" y="89.5" width="1.6" height="2" fill="#FFFFFF" />
          <rect x="102.0" y="89.5" width="1.6" height="2" fill="#FFFFFF" />

          {/* Tall central building */}
          <path d="M105.5 99V68.5L114.8 66V99H105.5Z" fill="#3E454C" stroke="#FFFFFF" strokeWidth="1.3" />
          <rect x="107.8" y="72" width="1.9" height="2.2" fill="#FFFFFF" />
          <rect x="110.9" y="72" width="1.9" height="2.2" fill="#FFFFFF" />
          <rect x="107.8" y="76.5" width="1.9" height="2.2" fill="#FFFFFF" />
          <rect x="110.9" y="76.5" width="1.9" height="2.2" fill="#FFFFFF" />
          <rect x="107.8" y="81" width="1.9" height="2.2" fill="#FFFFFF" />
          <rect x="110.9" y="81" width="1.9" height="2.2" fill="#FFFFFF" />
          <rect x="107.8" y="85.5" width="1.9" height="2.2" fill="#FFFFFF" />
          <rect x="110.9" y="85.5" width="1.9" height="2.2" fill="#FFFFFF" />

          {/* Right building */}
          <path d="M114.8 99V76H122.5V99H114.8Z" fill="#3E454C" stroke="#FFFFFF" strokeWidth="1.2" />
          <rect x="116.8" y="79.5" width="1.6" height="2" fill="#FFFFFF" />
          <rect x="119.3" y="79.5" width="1.6" height="2" fill="#FFFFFF" />
          <rect x="116.8" y="83.5" width="1.6" height="2" fill="#FFFFFF" />
          <rect x="119.3" y="83.5" width="1.6" height="2" fill="#FFFFFF" />
        </g>

        {/* White separation halo under curved swoosh */}
        <path
          d="M74 99.5C96.5 96.5 119.5 80.5 130.2 54.5L140.5 58.5C127.8 86.2 103.5 101.8 74 99.5Z"
          fill="#FFFFFF"
        />

        {/* Crimson upward-curving swoosh arrow wrapping across the "A" */}
        <path
          d="M75.5 98.4C97.2 95.2 119.2 79.4 129.6 55.2L138.4 58.2C126.2 84.8 103.0 99.8 75.5 98.4Z"
          fill="#C81D25"
        />
        <path
          d="M133 43.2L143.5 58.8L135.8 59.8L127.2 55.2L133 43.2Z"
          fill="#9E171B"
        />
        {/* Metallic grey tip crest mirroring screenshot */}
        <path
          d="M132.5 44.5C134.8 46.5 136.4 50.8 135.2 54.6C132.8 55.2 129.8 53.6 128.4 51.0C129.2 47.8 130.8 45.6 132.5 44.5Z"
          fill="#D1D5DB"
        />

        {/* Brand Typography */}
        <text
          x="110"
          y="144"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="'Plus Jakarta Sans', -apple-system, sans-serif"
          fontSize="30"
          fontWeight="800"
          letterSpacing="-0.8"
        >
          Aritana Iva
        </text>
        <text
          x="110"
          y="161"
          textAnchor="middle"
          fill="#FFFFFF"
          fillOpacity="0.95"
          fontFamily="'Plus Jakarta Sans', -apple-system, sans-serif"
          fontSize="8.5"
          fontWeight="700"
          letterSpacing="1.6"
        >
          CORRETORA DE IMÓVEIS
        </text>
        <text
          x="110"
          y="181"
          textAnchor="middle"
          fill="#FFFFFF"
          fillOpacity="0.9"
          fontFamily="'Plus Jakarta Sans', -apple-system, sans-serif"
          fontSize="11.5"
          fontWeight="400"
          letterSpacing="0.4"
        >
          Escritório Digital
        </text>
      </svg>
    );
  }

  if (variant === 'icon') {
    return <span className={`inline-flex items-center ${className}`}>{emblemMark(38)}</span>;
  }

  return (
    <span className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 ${className}`}>
      {emblemMark(38)}
      <span
        className="font-serif text-xl sm:text-2xl font-bold tracking-tight whitespace-nowrap"
        style={{ color: primaryColor }}
      >
        Aritana Iva
      </span>
    </span>
  );
};
