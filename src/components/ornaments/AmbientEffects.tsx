import React, { useMemo } from 'react';
import { useReducedMotion } from 'framer-motion';

export const GoldenParticles: React.FC<{
  count?: number;
  className?: string;
}> = ({ count = 20, className = '' }) => {
  const prefersReducedMotion = useReducedMotion();

  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const seed = (i * 37 + 13) % 100;
      const left = (i * 19.7 + 7) % 98;
      const top = (i * 29.3 + 11) % 94;
      const size = 2 + (seed % 3.5);
      const duration = 4 + (seed % 5);
      const delay = (i * 0.45) % 4.5;
      return { id: i, left, top, size, duration, delay };
    });
  }, [count]);

  if (prefersReducedMotion) return null;

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-full bg-[#DFC38B] animate-pulse-glow"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            boxShadow: '0 0 10px 2px rgba(223, 195, 139, 0.55)',
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
};

export const FloatingPetalsOverlay: React.FC<{
  count?: number;
  active?: boolean;
}> = ({ count = 10, active = true }) => {
  const prefersReducedMotion = useReducedMotion();

  const petals = useMemo(() => {
    const palette = [
      'linear-gradient(135deg, rgba(248,238,220,0.82), rgba(223,195,139,0.52))',
      'linear-gradient(135deg, rgba(255,247,232,0.85), rgba(196,154,80,0.48))',
      'linear-gradient(135deg, rgba(248,238,220,0.75), rgba(104,43,64,0.34))',
    ];
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${(i * 9.1 + 5) % 95}%`,
      width: 9 + (i % 4) * 2.5,
      height: 7 + (i % 3) * 2.5,
      dur: `${14 + (i % 5) * 2.4}s`,
      delay: `${(i * 1.45) % 12}s`,
      driftX: `${(i % 2 === 0 ? 1 : -1) * (24 + (i % 4) * 10)}px`,
      spinDeg: `${(i % 2 === 0 ? 1 : -1) * (300 + (i % 4) * 60)}deg`,
      bg: palette[i % palette.length],
    }));
  }, [count]);

  if (!active || prefersReducedMotion) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
      aria-hidden="true"
    >
      {petals.map((p) => (
        <span
          key={p.id}
          className="floating-petal absolute top-[-24px]"
          style={
            {
              left: p.left,
              width: `${p.width}px`,
              height: `${p.height}px`,
              background: p.bg,
              borderRadius: '140% 0 140% 0',
              boxShadow: '0 2px 6px rgba(57, 20, 33, 0.08)',
              '--petal-dur': p.dur,
              '--petal-delay': p.delay,
              '--drift-x': p.driftX,
              '--spin-deg': p.spinDeg,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};
