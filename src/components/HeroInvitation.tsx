import React, { useEffect, useMemo, useState } from 'react';
import { weddingConfig } from '../config/weddingConfig';
import { HeroFloralCanopy } from './ornaments/HeroFloralCanopy';
import '../styles/gateHero.css';

interface HeroInvitationProps {
  isRevealed: boolean;
}

function createSeededRand(seed: number) {
  let s = seed >>> 0;
  return (min = 0, max = 1) => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return min + (s / 4294967296) * (max - min);
  };
}

export const HeroInvitation: React.FC<HeroInvitationProps> = ({ isRevealed }) => {
  const [photoSrc, setPhotoSrc] = useState(weddingConfig.heroCoupleImage);

  // Gracefully fall back to nikah.png if primary asset cannot load
  useEffect(() => {
    const img = new Image();
    img.src = weddingConfig.heroCoupleImage;
    img.onerror = () => {
      setPhotoSrc(weddingConfig.heroCoupleFallback);
    };
  }, []);

  const bokehSpots = useMemo(() => {
    const rand = createSeededRand(31012027);
    const f1 = (n: number) => n.toFixed(1);
    return Array.from({ length: 22 }, (_, i) => {
      const size = rand(6, 22);
      return {
        id: i,
        left: `${f1(rand(2, 98))}%`,
        top: `${f1(rand(38, 96))}%`,
        size: `${f1(size)}px`,
        delay: `-${rand(0, 14).toFixed(2)}s`,
        duration: `${rand(10, 18).toFixed(2)}s`,
      };
    });
  }, []);

  return (
    <section id="hero" className={`gh-hero ${isRevealed ? 'gh-awake' : ''}`}>
      <div className="gh-hero-frame">
        <div className="gh-scene">
          <div className="gh-sky" />
          <div className="gh-sun" />
          <div className="gh-photo">
            <img
              src={photoSrc}
              onError={() => setPhotoSrc(weddingConfig.heroCoupleFallback)}
              alt="Asif and Shaju holding hands in front of a mosque at sunset"
              className="gh-photo-img"
            />
          </div>
          <div className="gh-bokeh" aria-hidden="true">
            {bokehSpots.map((spot) => (
              <i
                key={spot.id}
                className="gh-bk"
                style={{
                  left: spot.left,
                  top: spot.top,
                  width: spot.size,
                  height: spot.size,
                  animationDelay: spot.delay,
                  animationDuration: spot.duration,
                }}
              />
            ))}
          </div>
        </div>

        <div className="gh-hero-fade" />

        {/* Hanging Red-Rose Floral Canopy & Continuous Falling Rose Petals */}
        <HeroFloralCanopy />

        <div className="gh-hero-content">
          <h1 className="gh-h-occ gh-hi" style={{ '--d': '2.2s' } as React.CSSProperties}>
            NIKKAH &amp; WALIMA RECEPTION
          </h1>

          <div className="gh-hdiv gh-hi" style={{ '--d': '2.5s' } as React.CSSProperties}>
            <i />
            <svg viewBox="0 0 32 29" fill="#C49A50" aria-hidden="true">
              <path d="M16 28.5S1.5 19.6 1.5 9.6C1.5 4.9 5 1.5 9.3 1.5c2.8 0 5.2 1.5 6.7 3.8 1.5-2.3 3.9-3.8 6.7-3.8 4.3 0 7.8 3.4 7.8 8.1 0 10-14.5 18.9-14.5 18.9z" />
            </svg>
            <i />
          </div>

          <p className="gh-h-name gh-gold2 gh-hi" style={{ '--d': '2.8s' } as React.CSSProperties}>
            {weddingConfig.groomName}
          </p>
          <p className="gh-h-nick gh-hi" style={{ '--d': '3.6s' } as React.CSSProperties}>
            ({weddingConfig.groomNickname})
          </p>

          <p className="gh-h-weds gh-hi" style={{ '--d': '3.9s' } as React.CSSProperties}>
            <i />
            <span>WEDS</span>
            <i />
          </p>

          <p className="gh-h-name gh-gold2 gh-hi" style={{ '--d': '4.2s' } as React.CSSProperties}>
            {weddingConfig.brideName}
          </p>
          <p className="gh-h-nick gh-hi" style={{ '--d': '5s' } as React.CSSProperties}>
            ({weddingConfig.brideNickname})
          </p>
        </div>

        <a
          href="#islamic-quotes"
          className="gh-scroll-cue gh-hi"
          style={{ '--d': '5.6s' } as React.CSSProperties}
        >
          <span>SCROLL</span>
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <path
              d="M5 9l7 7 7-7"
              fill="none"
              stroke="#fff"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
    </section>
  );
};
