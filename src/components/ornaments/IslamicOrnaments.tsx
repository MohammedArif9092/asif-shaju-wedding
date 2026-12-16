import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const RoyalDivider: React.FC<{
  variant?: 'gold' | 'burgundy';
  withHeart?: boolean;
  className?: string;
}> = ({ variant = 'gold', withHeart = false, className = '' }) => {
  const prefersReducedMotion = useReducedMotion();
  const stroke = variant === 'gold' ? '#C49A50' : '#682B40';
  const fill = variant === 'gold' ? '#DFC38B' : '#C49A50';

  const drawTransition = {
    duration: 1.2,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  return (
    <div className={`flex items-center justify-center select-none ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 360 36"
        className="w-56 sm:w-72 md:w-80 h-auto overflow-visible"
        fill="none"
      >
        {/* Outward self-drawing horizontal filaments from central emblem */}
        <motion.line
          x1="132"
          y1="18"
          x2="6"
          y2="18"
          stroke={stroke}
          strokeWidth="1"
          strokeOpacity="0.72"
          initial={prefersReducedMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={drawTransition}
        />
        <motion.line
          x1="228"
          y1="18"
          x2="354"
          y2="18"
          stroke={stroke}
          strokeWidth="1"
          strokeOpacity="0.72"
          initial={prefersReducedMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={drawTransition}
        />

        <motion.polygon
          points="6,18 11,14 16,18 11,22"
          fill={fill}
          initial={prefersReducedMotion ? { opacity: 0.85, scale: 1 } : { opacity: 0, scale: 0 }}
          whileInView={{ opacity: 0.85, scale: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45, delay: prefersReducedMotion ? 0 : 0.85 }}
        />
        <motion.polygon
          points="354,18 349,14 344,18 349,22"
          fill={fill}
          initial={prefersReducedMotion ? { opacity: 0.85, scale: 1 } : { opacity: 0, scale: 0 }}
          whileInView={{ opacity: 0.85, scale: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45, delay: prefersReducedMotion ? 0 : 0.85 }}
        />

        {/* Left & Right Scroll Flourishes */}
        <motion.path
          d="M162 18 C155 10, 144 10, 135 18 C144 26, 155 26, 162 18 Z"
          stroke={stroke}
          strokeWidth="1.2"
          fill="none"
          initial={prefersReducedMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.9, delay: prefersReducedMotion ? 0 : 0.25 }}
        />
        <motion.path
          d="M198 18 C205 10, 216 10, 225 18 C216 26, 205 26, 198 18 Z"
          stroke={stroke}
          strokeWidth="1.2"
          fill="none"
          initial={prefersReducedMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.9, delay: prefersReducedMotion ? 0 : 0.25 }}
        />
        <circle cx="148" cy="18" r="2" fill={fill} />
        <circle cx="212" cy="18" r="2" fill={fill} />

        {/* Center Emblem: Small Decorative Heart or Islamic Star-Diamond */}
        {withHeart ? (
          <motion.g
            transform="translate(180, 18)"
            initial={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <path
              d="M0 10 C0 10 -11 2.5 -11 -4.2 C-11 -8.5 -7.5 -11 -4 -11 C-1.6 -11 0 -9.4 0 -7.2 C0 -9.4 1.6 -11 4 -11 C7.5 -11 11 -8.5 11 -4.2 C11 2.5 0 10 0 10 Z"
              stroke={stroke}
              strokeWidth="1.4"
              fill={fill}
              fillOpacity="0.25"
            />
            <path
              d="M0 5.5 C0 5.5 -6 1 -6 -3.2 C-6 -5.5 -4.2 -6.8 -2.3 -6.8 C-0.9 -6.8 0 -5.9 0 -4.6 C0 -5.9 0.9 -6.8 2.3 -6.8 C4.2 -6.8 6 -5.5 6 -3.2 C6 1 0 5.5 0 5.5 Z"
              fill={fill}
            />
          </motion.g>
        ) : (
          <motion.g
            transform="translate(180, 18)"
            initial={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <polygon
              points="0,-12 4,-4 12,0 4,4 0,12 -4,4 -12,0 -4,-4"
              stroke={stroke}
              strokeWidth="1.25"
              fill={fill}
              fillOpacity="0.25"
            />
            <circle cx="0" cy="0" r="3" fill={fill} />
          </motion.g>
        )}
      </svg>
    </div>
  );
};

export const GeometricMandalaWatermark: React.FC<{
  className?: string;
  color?: string;
  opacity?: number;
}> = ({ className = '', color = '#C49A50', opacity = 0.12 }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      initial={
        prefersReducedMotion
          ? { opacity, scale: 1, rotate: 0 }
          : { opacity: 0, scale: 0.9, rotate: -12 }
      }
      whileInView={{ opacity, scale: 1, rotate: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 1.5, ease: 'easeOut' }}
      className={`pointer-events-none select-none ${className}`}
    >
      <svg viewBox="0 0 320 320" className="w-full h-full" fill="none">
        <g transform="translate(160, 160)" stroke={color} strokeWidth="0.9">
          <circle r="144" strokeDasharray="4 6" />
          <circle r="126" />
          <circle r="92" />
          <circle r="54" />
          {Array.from({ length: 12 }, (_, i) => (
            <g key={i} transform={`rotate(${i * 30})`}>
              <path d="M0 -144 L22 -92 L0 -54 L-22 -92 Z" />
              <line x1="0" y1="-54" x2="0" y2="-144" strokeOpacity="0.6" />
            </g>
          ))}
          <polygon points="0,-54 38,-38 54,0 38,38 0,54 -38,38 -54,0 -38,-38" />
          <polygon points="0,-36 14,-14 36,0 14,14 0,36 -14,14 -36,0 -14,-14" />
          <circle r="8" fill={color} fillOpacity="0.35" />
        </g>
      </svg>
    </motion.div>
  );
};

/** Scalloped Cream/Burgundy Invitation Border Divider */
export const ScallopedEdgeDivider: React.FC<{
  fillTop?: string;
  fillBottom?: string;
  strokeColor?: string;
  direction?: 'up' | 'down';
  className?: string;
}> = ({
  fillTop = '#511E30',
  fillBottom = '#FFF7E8',
  strokeColor = '#C49A50',
  direction = 'up',
  className = '',
}) => {
  const scallops = Array.from({ length: 24 }, (_, idx) => {
    const x1 = idx * 60;
    const cx = x1 + 30;
    const x2 = x1 + 60;
    return `Q${cx},2 ${x2},28`;
  }).join(' ');

  return (
    <div
      className={`pointer-events-none select-none w-full overflow-hidden leading-none ${
        direction === 'down' ? 'scale-y-[-1]' : ''
      } ${className}`}
      style={{ backgroundColor: fillTop }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 1440 36" preserveAspectRatio="none" className="w-full h-6 sm:h-9 block">
        <path d={`M0,36 L0,28 ${scallops} L1440,36 Z`} fill={fillBottom} />
        <path
          d={`M0,28 ${scallops}`}
          fill="none"
          stroke={strokeColor}
          strokeWidth="1.8"
          strokeOpacity="0.75"
        />
      </svg>
    </div>
  );
};

export const CornerFiligree: React.FC<{
  className?: string;
  color?: string;
}> = ({ className = '', color = '#C49A50' }) => {
  const cornerSvg = (
    <svg viewBox="0 0 64 64" className="w-10 h-10 sm:w-12 sm:h-12" fill="none" aria-hidden="true">
      <path
        d="M2 52 V14 C2 7.4 7.4 2 14 2 H52"
        stroke={color}
        strokeWidth="1.4"
        strokeOpacity="0.78"
      />
      <path
        d="M8 42 V18 C8 12.5 12.5 8 18 8 H42"
        stroke={color}
        strokeWidth="0.9"
        strokeOpacity="0.52"
      />
      <path
        d="M14 24 C14 17 17 14 24 14 C19 19 19 19 14 24 Z"
        fill={color}
        fillOpacity="0.68"
      />
      <circle cx="8" cy="8" r="2.2" fill={color} />
      <circle cx="28" cy="4.5" r="1.4" fill={color} fillOpacity="0.7" />
      <circle cx="4.5" cy="28" r="1.4" fill={color} fillOpacity="0.7" />
    </svg>
  );

  return (
    <div className={`pointer-events-none absolute inset-2.5 sm:inset-3.5 ${className}`} aria-hidden="true">
      <div className="absolute top-0 left-0">{cornerSvg}</div>
      <div className="absolute top-0 right-0 scale-x-[-1]">{cornerSvg}</div>
      <div className="absolute bottom-0 left-0 scale-y-[-1]">{cornerSvg}</div>
      <div className="absolute bottom-0 right-0 scale-[-1]">{cornerSvg}</div>
    </div>
  );
};

export const CrescentMoonEmblem: React.FC<{
  size?: number;
  className?: string;
}> = ({ size = 64, className = '' }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      className={`overflow-visible select-none ${className}`}
      aria-hidden="true"
      initial={{ opacity: 0.9, rotate: -4 }}
      animate={
        prefersReducedMotion
          ? { opacity: 1, rotate: 0 }
          : { opacity: [0.85, 1, 0.85], rotate: [-4, 2, -4] }
      }
      transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
    >
      <defs>
        <linearGradient id="crescentGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF8EE" />
          <stop offset="45%" stopColor="#DFC38B" />
          <stop offset="100%" stopColor="#C49A50" />
        </linearGradient>
        <filter id="crescentGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path
        d="M49 14 A26 26 0 1 0 64 53 A21.5 21.5 0 1 1 49 14 Z"
        fill="url(#crescentGoldGrad)"
        filter="url(#crescentGlow)"
      />
      <polygon
        points="54,23 56.2,28.2 61.8,28.7 57.5,32.3 58.8,37.8 54,34.8 49.2,37.8 50.5,32.3 46.2,28.7 51.8,28.2"
        fill="#FFF8EE"
        filter="url(#crescentGlow)"
      />
      <circle cx="38" cy="18" r="1.5" fill="#FFF8EE" opacity="0.75" />
      <circle cx="66" cy="40" r="1.3" fill="#FFF8EE" opacity="0.65" />
    </motion.svg>
  );
};

export const HangingLantern: React.FC<{
  chainHeight?: number;
  delay?: number;
  className?: string;
}> = ({ chainHeight = 48, delay = 0, className = '' }) => {
  const uid = React.useId().replace(/:/g, '');
  return (
    <div
      className={`flex flex-col items-center pointer-events-none select-none animate-lantern ${className}`}
      style={{ animationDelay: `${delay}s` }}
      aria-hidden="true"
    >
      <div
        className="w-[1.5px] bg-gradient-to-b from-[#C49A50]/35 via-[#DFC38B] to-[#C49A50]"
        style={{ height: `${chainHeight}px` }}
      />
      <svg viewBox="0 0 44 74" className="w-8 sm:w-10 h-auto drop-shadow-[0_0_14px_rgba(223,195,139,0.55)]">
        <defs>
          <radialGradient id={`lanternCore-${uid}`} cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#FFF8EE" />
            <stop offset="55%" stopColor="#DFC38B" />
            <stop offset="100%" stopColor="#C49A50" />
          </radialGradient>
        </defs>
        <circle cx="22" cy="4" r="3" fill="none" stroke="#DFC38B" strokeWidth="1.5" />
        <path d="M12 18 Q22 5 32 18 Z" fill="#C49A50" stroke="#FFF8EE" strokeWidth="0.9" />
        <rect x="10" y="18" width="24" height="3.5" rx="1.5" fill="#9A7432" />
        <path
          d="M12 21.5 H32 L36 39 L29 56 H15 L8 39 Z"
          fill={`url(#lanternCore-${uid})`}
          stroke="#C49A50"
          strokeWidth="1.6"
        />
        <path
          d="M22 21.5 V56 M15 21.5 L12 39 L17 56 M29 21.5 L32 39 L27 56 M8 39 H36"
          stroke="#682B40"
          strokeWidth="0.95"
          opacity="0.7"
        />
        <path d="M15 56 H29 L25 63 H19 Z" fill="#C49A50" />
        <path d="M22 63 L24.5 69 L22 73 L19.5 69 Z" fill="#DFC38B" />
      </svg>
    </div>
  );
};

export const MosqueSkyline: React.FC<{
  fill?: string;
  className?: string;
}> = ({ fill = '#391421', className = '' }) => {
  return (
    <svg
      viewBox="0 0 1440 170"
      preserveAspectRatio="none"
      className={`w-full pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        fill={fill}
        d="M0,170 L0,138 L68,138 L68,85 L74,66 L80,85 L80,138 L130,138 Q165,92 200,138 L255,138 L255,62 L264,36 L273,62 L273,138 L330,138 Q390,54 450,138 L520,138 L520,95 L528,74 L536,95 L536,138 L595,138 Q660,42 720,18 Q780,42 845,138 L904,138 L904,95 L912,74 L920,95 L920,138 L990,138 Q1050,54 1110,138 L1167,138 L1167,62 L1176,36 L1185,62 L1185,138 L1240,138 Q1275,92 1310,138 L1360,138 L1360,85 L1366,66 L1372,85 L1372,138 L1440,138 L1440,170 Z"
      />
    </svg>
  );
};

export const SectionHeading: React.FC<{
  eyebrow?: string;
  title: string;
  subtitle?: string;
  light?: boolean;
  withHeart?: boolean;
}> = ({ eyebrow, title, subtitle, light = false, withHeart = false }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="text-center max-w-2xl mx-auto mb-10 sm:mb-14 px-4"
    >
      {eyebrow && (
        <p
          className={`font-royal uppercase tracking-[0.32em] text-xs sm:text-sm mb-3 ${
            light ? 'text-[#DFC38B]' : 'text-[#682B40]'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-wide leading-tight ${
          light ? 'text-[#FFF8EE]' : 'text-[#511E30]'
        }`}
      >
        {title}
      </h2>
      <RoyalDivider
        variant={light ? 'gold' : 'gold'}
        withHeart={withHeart}
        className="my-4 sm:my-5"
      />
      {subtitle && (
        <p
          className={`font-serif text-lg sm:text-xl italic leading-relaxed ${
            light ? 'text-[#F8EEDC]/90' : 'text-[#40242A]/85'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

/** Fine Antique-Gold, Cream & Burgundy Botanical Floral Line-Art Corner Ornament */
export const FloralCornerBouquet: React.FC<{
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  className?: string;
}> = ({ position = 'top-left', className = '' }) => {
  const flipClass =
    position === 'top-right'
      ? 'scale-x-[-1]'
      : position === 'bottom-left'
      ? 'scale-y-[-1]'
      : position === 'bottom-right'
      ? 'scale-[-1]'
      : '';

  return (
    <svg
      viewBox="0 0 120 120"
      className={`pointer-events-none select-none w-20 h-20 sm:w-28 sm:h-28 ${flipClass} ${className}`}
      fill="none"
      aria-hidden="true"
    >
      {/* Delicate Antique-Gold Stems */}
      <path
        d="M8 92 C14 54, 34 28, 88 12"
        stroke="#C49A50"
        strokeWidth="1.2"
        strokeOpacity="0.8"
      />
      <path
        d="M14 68 C28 48, 52 40, 74 36"
        stroke="#DFC38B"
        strokeWidth="1.1"
        strokeOpacity="0.72"
      />

      {/* Champagne Gold & Burgundy Botanical Leaves */}
      <ellipse cx="44" cy="22" rx="11" ry="4.5" transform="rotate(-24 44 22)" fill="#C49A50" fillOpacity="0.45" />
      <ellipse cx="64" cy="16" rx="9" ry="3.8" transform="rotate(-12 64 16)" fill="#DFC38B" fillOpacity="0.52" />
      <ellipse cx="20" cy="54" rx="11" ry="4.2" transform="rotate(-68 20 54)" fill="#C49A50" fillOpacity="0.45" />
      <ellipse cx="14" cy="74" rx="8.5" ry="3.6" transform="rotate(-82 14 74)" fill="#DFC38B" fillOpacity="0.48" />
      <ellipse cx="52" cy="40" rx="8" ry="3.4" transform="rotate(14 52 40)" fill="#682B40" fillOpacity="0.38" />

      {/* Main Warm Ivory & Gold Rosette Blossom */}
      <g transform="translate(28, 28)">
        <circle r="13" fill="#F8EEDC" stroke="#C49A50" strokeWidth="1" />
        <circle cx="-4" cy="-3" r="7.5" fill="#FFF8EE" fillOpacity="0.9" />
        <circle cx="4" cy="3" r="7" fill="#DFC38B" fillOpacity="0.55" />
        <circle r="4.5" fill="#511E30" fillOpacity="0.9" />
        <circle r="2" fill="#DFC38B" />
      </g>

      {/* Secondary Burgundy Rosebud */}
      <g transform="translate(56, 26)">
        <circle r="7.2" fill="#511E30" stroke="#C49A50" strokeWidth="0.95" />
        <circle cx="-1.5" cy="-1.5" r="3.2" fill="#682B40" />
        <circle r="1.4" fill="#FFF8EE" />
      </g>

      {/* Lower Soft Cream & Gold Buds */}
      <g transform="translate(26, 56)">
        <circle r="6.5" fill="#DFC38B" fillOpacity="0.72" stroke="#C49A50" strokeWidth="0.85" />
        <circle r="2.2" fill="#FFF7E8" />
      </g>
      <circle cx="78" cy="14" r="3" fill="#C49A50" fillOpacity="0.85" />
      <circle cx="88" cy="12" r="2" fill="#F8EEDC" />
      <circle cx="10" cy="88" r="2.6" fill="#C49A50" fillOpacity="0.82" />
    </svg>
  );
};

export const RoyalWaxSeal: React.FC<{
  size?: number;
  monogram?: string;
  variant?: 'burgundy' | 'gold';
  className?: string;
}> = ({ size = 56, monogram = 'AS', variant = 'gold', className = '' }) => {
  const uid = React.useId().replace(/:/g, '');
  const isGold = variant === 'gold';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      className={`select-none drop-shadow-[0_6px_14px_rgba(57,20,33,0.42)] ${className}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`waxBody-${uid}`} cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor={isGold ? '#FFF8EE' : '#682B40'} />
          <stop offset="48%" stopColor={isGold ? '#DFC38B' : '#511E30'} />
          <stop offset="100%" stopColor={isGold ? '#9A7432' : '#391421'} />
        </radialGradient>
        <linearGradient id={`waxGold-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF8EE" />
          <stop offset="50%" stopColor="#C49A50" />
          <stop offset="100%" stopColor="#9A7432" />
        </linearGradient>
      </defs>

      {/* Scalloped Organic Wax Rim */}
      <path
        d="M40 4 C46 4 50 7 55 9 C61 11 66 13 69 18 C73 23 76 29 75 36 C77 42 75 49 71 55 C68 61 64 67 57 70 C51 74 46 76 40 75 C33 76 26 73 21 69 C14 66 9 61 7 54 C4 48 3 41 6 35 C5 28 8 21 13 16 C18 11 24 8 31 6 C34 5 37 4 40 4 Z"
        fill={`url(#waxBody-${uid})`}
        stroke={`url(#waxGold-${uid})`}
        strokeWidth="1.6"
      />
      <circle
        cx="40"
        cy="40"
        r="24"
        fill="none"
        stroke={isGold ? '#511E30' : '#DFC38B'}
        strokeOpacity={isGold ? '0.45' : '0.85'}
        strokeWidth="1.6"
      />
      <circle
        cx="40"
        cy="40"
        r="20"
        fill="none"
        stroke="#FFF8EE"
        strokeWidth="0.7"
        strokeOpacity="0.65"
        strokeDasharray="2 2.5"
      />
      <text
        x="40"
        y="44.5"
        textAnchor="middle"
        fill={isGold ? '#391421' : '#FFF8EE'}
        fontFamily="Cinzel, Georgia, serif"
        fontSize="14"
        fontWeight="700"
        letterSpacing="1"
      >
        {monogram}
      </text>
    </svg>
  );
};
