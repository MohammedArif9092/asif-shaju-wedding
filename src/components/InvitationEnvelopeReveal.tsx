import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { audioManager } from '../services/audioManager';
import '../styles/gateHero.css';

interface InvitationEnvelopeRevealProps {
  onOpened: () => void;
  onStartOpening?: () => void;
  onComplete?: () => void;
  isReady?: boolean;
  guestName?: string | null;
}

const GATE_ASSETS = {
  closedMobile: '/assets/images/gate-closed-mobile.png',
  partedMobile: '/assets/images/gate-parted-mobile.png',
  closedDesktop: '/assets/images/gate-closed-desktop.png',
  partedDesktop: '/assets/images/gate-parted-desktop.png',
};

function createSeededRand(seed: number) {
  let s = seed >>> 0;
  return (min = 0, max = 1) => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return min + (s / 4294967296) * (max - min);
  };
}

export const InvitationEnvelopeReveal: React.FC<InvitationEnvelopeRevealProps> = ({
  onOpened,
  onStartOpening,
  onComplete,
  isReady = true,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const introRef = useRef<HTMLDivElement>(null);
  const timersRef = useRef<number[]>([]);

  const [phase, setPhase] = useState<'idle' | 'untying' | 'swinging'>('idle');
  const [isGone, setIsGone] = useState(false);

  // Subtle fairy-light shimmer points along the upper floral canopy
  const sparkles = useMemo(() => {
    const rand = createSeededRand(20270131);
    return Array.from({ length: 24 }, (_, i) => ({
      id: i,
      left: `${rand(10, 90).toFixed(1)}%`,
      top: `${rand(3, 36).toFixed(1)}%`,
      delay: `-${rand(0, 3).toFixed(2)}s`,
      dur: `${rand(1.8, 3.6).toFixed(2)}s`,
    }));
  }, []);

  // Preload both viewport-matching gate images cleanly so parting & 3D swing are instantaneous
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isDesktop = window.matchMedia('(min-width: 768px)').matches;
    const sources = isDesktop
      ? [GATE_ASSETS.closedDesktop, GATE_ASSETS.partedDesktop]
      : [GATE_ASSETS.closedMobile, GATE_ASSETS.partedMobile];

    sources.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    if (isReady && introRef.current) {
      try {
        introRef.current.focus({ preventScroll: true });
      } catch {
        // Ignore if focus is restricted
      }
    }
  }, [isReady]);

  useEffect(() => {
    const el = introRef.current;
    if (!el) return;
    const handleTouchMove = (e: TouchEvent) => {
      e.preventDefault();
    };
    el.addEventListener('touchmove', handleTouchMove, { passive: false });
    return () => {
      el.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const openGate = () => {
    if (phase !== 'idle' || !isReady) return;

    // Start authentic background soundtrack on user interaction
    void audioManager.playWithFade(1400);

    if (prefersReducedMotion) {
      setPhase('swinging');
      timersRef.current.push(
        window.setTimeout(() => {
          onStartOpening?.();
        }, 150),
        window.setTimeout(() => {
          setIsGone(true);
          onOpened();
        }, 650),
        window.setTimeout(() => {
          onComplete?.();
        }, 1050)
      );
      return;
    }

    // Phase 1 (0ms -> 720ms): Untie central satin bow & radiate warm seam light
    setPhase('untying');

    // Phase 2 (720ms -> 2750ms): 3D swing both wrought-iron leaves outward & push camera forward
    timersRef.current.push(
      window.setTimeout(() => {
        setPhase('swinging');
      }, 720),
      window.setTimeout(() => {
        onStartOpening?.();
      }, 950),
      window.setTimeout(() => {
        setIsGone(true);
        onOpened();
      }, 2750),
      window.setTimeout(() => {
        onComplete?.();
      }, 3850)
    );
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openGate();
    }
  };

  return (
    <div
      ref={introRef}
      role="button"
      tabIndex={0}
      aria-label="Tap to open the wedding invitation"
      onClick={openGate}
      onKeyDown={handleKeyDown}
      className={[
        'gh-intro',
        isReady ? 'gh-ready' : '',
        phase === 'untying' ? 'gh-untying' : '',
        phase === 'swinging' ? 'gh-swinging' : '',
        isGone ? 'gh-gone' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="gh-photo-stage">
        {/* Warm Champagne-Gold Light Glowing Between Parting Doors */}
        <div className="gh-center-glow" aria-hidden="true" />

        {/* Phase 2 Layer: Parted-Ribbon Double Door Leaves (3D Swing Left & Right) */}
        <div className="gh-door-panel left" aria-hidden="true">
          <picture>
            <source media="(min-width: 768px)" srcSet={GATE_ASSETS.partedDesktop} />
            <img src={GATE_ASSETS.partedMobile} alt="" className="gh-gate-img" />
          </picture>
        </div>

        <div className="gh-door-panel right" aria-hidden="true">
          <picture>
            <source media="(min-width: 768px)" srcSet={GATE_ASSETS.partedDesktop} />
            <img src={GATE_ASSETS.partedMobile} alt="" className="gh-gate-img" />
          </picture>
        </div>

        {/* Phase 1 Layer: Closed Gate with Centered Satin Bow & Pearl Brooch */}
        <div className="gh-gate-closed-layer" aria-hidden="true">
          <picture>
            <source media="(min-width: 768px)" srcSet={GATE_ASSETS.closedDesktop} />
            <img
              src={GATE_ASSETS.closedMobile}
              alt="Floral wedding garden gate tied with an ivory satin bow"
              className="gh-gate-img"
            />
          </picture>
        </div>

        {/* Subtle Canopy Fairy-Light Twinkles */}
        {!prefersReducedMotion && (
          <div className="gh-sparkles" aria-hidden="true">
            {sparkles.map((sp) => (
              <i
                key={sp.id}
                className="gh-fairy"
                style={{
                  left: sp.left,
                  top: sp.top,
                  animationDelay: sp.delay,
                  animationDuration: sp.dur,
                }}
              />
            ))}
          </div>
        )}

        {/* Golden "tap to open" Prompt */}
        <div className="gh-tapw">
          <span className="gh-tap gh-gold">tap to open</span>
        </div>
      </div>
    </div>
  );
};
