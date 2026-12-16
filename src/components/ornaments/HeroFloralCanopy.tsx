import React, { useMemo } from 'react';
import { useReducedMotion } from 'framer-motion';

type PetalVariant = 'cupped' | 'curved' | 'oblique' | 'blossom';

interface HeroPetalSpec {
  id: number;
  variant: PetalVariant;
  left: string;
  size: number;
  dur: string;
  delay: string;
  driftA: string;
  driftB: string;
  driftC: string;
  rotStart: string;
  rotA: string;
  rotMid: string;
  rotEnd: string;
  scaleY: number;
  baseOpacity: number;
  lightColor: string;
  midColor: string;
  deepColor: string;
  desktopOnly: boolean;
  foregroundEdge: boolean;
  softBlur: boolean;
}

const PETAL_PALETTES: Array<{ light: string; mid: string; deep: string }> = [
  { light: '#B81D33', mid: '#8E1728', deep: '#511E30' }, // Rich Crimson Burgundy
  { light: '#A3162B', mid: '#781224', deep: '#391421' }, // Deep Velvet Burgundy
  { light: '#D13B52', mid: '#B31D32', deep: '#6E182B' }, // Classic Rose Red
  { light: '#E58A99', mid: '#C83248', deep: '#8E1728' }, // Blush Rose Accent
  { light: '#F0B4BE', mid: '#D6657A', deep: '#8E1728' }, // Soft Rose-Pink Accent
];

function createSeededRand(seed: number) {
  let s = seed >>> 0;
  return (min = 0, max = 1) => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return min + (s / 4294967296) * (max - min);
  };
}

/** Organic botanical SVG silhouettes with radial/linear velvet rose shading */
const BotanicalPetalGraphic: React.FC<{
  spec: HeroPetalSpec;
}> = ({ spec }) => {
  const gradId = `heroPetalGrad-${spec.id}`;

  if (spec.variant === 'blossom') {
    return (
      <svg viewBox="0 0 28 28" className="w-full h-full block" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id={gradId} cx="38%" cy="34%" r="68%">
            <stop offset="0%" stopColor={spec.lightColor} />
            <stop offset="65%" stopColor={spec.midColor} />
            <stop offset="100%" stopColor={spec.deepColor} />
          </radialGradient>
        </defs>
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="14"
            cy="7.4"
            rx="4.4"
            ry="6.6"
            fill={`url(#${gradId})`}
            transform={`rotate(${deg} 14 14)`}
          />
        ))}
        <circle cx="14" cy="14" r="2.7" fill="#DFC38B" />
        <circle cx="14" cy="14" r="1.3" fill="#FFF8E9" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 28 28" className="w-full h-full block" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="18%" y1="10%" x2="86%" y2="92%">
          <stop offset="0%" stopColor={spec.lightColor} />
          <stop offset="52%" stopColor={spec.midColor} />
          <stop offset="100%" stopColor={spec.deepColor} />
        </linearGradient>
      </defs>

      {spec.variant === 'cupped' && (
        <path
          d="M14 25.5 C5.2 21.5, 2.8 11.4, 7.6 5.2 C10.4 2.4, 13.0 3.6, 14 6.2 C15.0 3.6, 17.6 2.4, 20.4 5.2 C25.2 11.4, 22.8 21.5, 14 25.5 Z"
          fill={`url(#${gradId})`}
        />
      )}

      {spec.variant === 'curved' && (
        <path
          d="M15.8 25.4 C7.2 22.2, 3.6 13.6, 7.4 6.1 C10.2 1.8, 17.8 2.2, 21.1 7.6 C24.6 13.4, 21.6 22.0, 15.8 25.4 Z"
          fill={`url(#${gradId})`}
        />
      )}

      {spec.variant === 'oblique' && (
        <path
          d="M9.6 24.8 C4.2 19.6, 4.6 9.8, 11.4 4.4 C15.8 1.2, 22.2 3.8, 22.8 9.8 C23.6 17.2, 16.4 23.6, 9.6 24.8 Z"
          fill={`url(#${gradId})`}
        />
      )}

      {/* Subtle delicate velvet sheen vein */}
      <path
        d="M14 22.5 Q13.5 14 14.5 7.5"
        stroke="rgba(255, 248, 233, 0.22)"
        strokeWidth="0.7"
        strokeLinecap="round"
      />
    </svg>
  );
};

export const HeroFloralCanopy: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  const { backPetals, frontEdgePetals } = useMemo(() => {
    const rand = createSeededRand(16122026);
    const items: HeroPetalSpec[] = [];

    // Indices 0..17 render everywhere (15 petals + 3 tiny blossoms);
    // Indices 18..27 render only at md+ desktop widths (8 petals + 2 tiny blossoms)
    const variantsPool: PetalVariant[] = ['cupped', 'curved', 'oblique'];
    const blossomIndices = new Set([4, 10, 16, 21, 26]);
    const foregroundEdgeIndices = new Set([1, 7, 13, 19, 24]);
    const blurredIndices = new Set([2, 6, 11, 17, 20, 25]);

    for (let i = 0; i < 28; i++) {
      const isBlossom = blossomIndices.has(i);
      const foregroundEdge = foregroundEdgeIndices.has(i);
      const softBlur = blurredIndices.has(i) && !isBlossom;
      const desktopOnly = i >= 18;

      // Foreground edge petals stay in left (<15%) or right (>85%) safe margins
      let leftNum: number;
      if (foregroundEdge) {
        leftNum = i % 2 === 0 ? rand(2, 14) : rand(86, 96);
      } else {
        leftNum = ((i * 19.7 + rand(3, 14)) % 94) + 2;
      }

      const diagonalBias = (rand(0, 1) > 0.45 ? 1 : -1) * rand(18, 52);
      const palette = PETAL_PALETTES[i % PETAL_PALETTES.length];
      const durNum = isBlossom ? rand(10.5, 16.0) : softBlur ? rand(7.8, 12.2) : rand(8.8, 15.8);
      const delayNum = -rand(0.3, 15.0);
      const rotMidNum = Math.round(rand(-180, 180));

      items.push({
        id: i,
        variant: isBlossom ? 'blossom' : variantsPool[i % variantsPool.length],
        left: `${leftNum.toFixed(1)}%`,
        size: softBlur
          ? Math.round(rand(17, 24))
          : isBlossom
            ? Math.round(rand(14, 19))
            : Math.round(rand(11, 20)),
        dur: `${durNum.toFixed(2)}s`,
        delay: `${delayNum.toFixed(2)}s`,
        driftA: `${(diagonalBias * 0.45 + rand(-16, 16)).toFixed(1)}px`,
        driftB: `${(diagonalBias * 0.85 + rand(-22, 22)).toFixed(1)}px`,
        driftC: `${(diagonalBias * 1.25 + rand(-18, 18)).toFixed(1)}px`,
        rotStart: `${Math.round(rand(-35, 35))}deg`,
        rotA: `${Math.round(rotMidNum * 0.6)}deg`,
        rotMid: `${rotMidNum}deg`,
        rotEnd: `${Math.round((rand(0, 1) > 0.5 ? 1 : -1) * rand(220, 420))}deg`,
        scaleY: Number(rand(0.68, 0.96).toFixed(2)),
        baseOpacity: softBlur ? Number(rand(0.58, 0.74).toFixed(2)) : Number(rand(0.76, 0.94).toFixed(2)),
        lightColor: palette.light,
        midColor: palette.mid,
        deepColor: palette.deep,
        desktopOnly,
        foregroundEdge,
        softBlur,
      });
    }

    return {
      backPetals: items.filter((p) => !p.foregroundEdge),
      frontEdgePetals: items.filter((p) => p.foregroundEdge),
    };
  }, []);

  const visibleBackPetals = prefersReducedMotion
    ? backPetals.filter((_, idx) => idx % 2 === 0)
    : backPetals;
  const visibleFrontPetals = prefersReducedMotion
    ? frontEdgePetals.slice(0, 3)
    : frontEdgePetals;

  const renderPetalNode = (spec: HeroPetalSpec) => {
    const durSec = parseFloat(spec.dur) * (prefersReducedMotion ? 1.35 : 1);
    return (
      <span
        key={spec.id}
        className={[
          'gh-hero-petal',
          spec.desktopOnly ? 'gh-petal-desktop-only' : '',
          spec.softBlur ? 'gh-petal-blurred' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        style={
          {
            left: spec.left,
            width: `${spec.size}px`,
            height: `${spec.size}px`,
            '--fall-dur': `${durSec.toFixed(2)}s`,
            '--fall-delay': spec.delay,
            '--drift-a': spec.driftA,
            '--drift-b': spec.driftB,
            '--drift-c': spec.driftC,
            '--rot-start': spec.rotStart,
            '--rot-a': spec.rotA,
            '--rot-mid': spec.rotMid,
            '--rot-end': spec.rotEnd,
            '--petal-sy': spec.scaleY,
            '--petal-alpha': spec.baseOpacity,
          } as React.CSSProperties
        }
      >
        <BotanicalPetalGraphic spec={spec} />
      </span>
    );
  };

  return (
    <>
      {/* Back Petal Rain Layer (Behind Typography & Couple Faces) */}
      <div className="gh-hero-petals gh-hero-petals-back" aria-hidden="true">
        {visibleBackPetals.map(renderPetalNode)}
      </div>

      {/* Outer Side-Margin Foreground Depth Petals */}
      <div className="gh-hero-petals gh-hero-petals-front" aria-hidden="true">
        {visibleFrontPetals.map(renderPetalNode)}
      </div>

      {/* Upper-Left & Upper-Right Corner Floral Clusters (Center Top Open) */}
      <div className="gh-floral-canopy" aria-hidden="true">
        <img
          src="/assets/images/hero-corner-left.png"
          alt=""
          className="gh-canopy-img gh-corner-floral gh-corner-floral-left"
        />
        <img
          src="/assets/images/hero-corner-right.png"
          alt=""
          className="gh-canopy-img gh-corner-floral gh-corner-floral-right"
        />
      </div>
    </>
  );
};
