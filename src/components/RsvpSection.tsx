import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  AttendanceChoice,
  getRsvpBackendMode,
  RsvpBackendMode,
  submitWeddingRsvp,
} from '../services/rsvpService';
import { ScallopedEdgeDivider } from './ornaments/IslamicOrnaments';

interface RsvpSectionProps {
  guestName?: string | null;
}

interface ConfettiPiece {
  id: number;
  startX: number;
  startY: number;
  driftX: number;
  fallY: number;
  rotateStart: number;
  rotateEnd: number;
  delay: number;
  duration: number;
  color: string;
  shape: 'rect' | 'diamond' | 'dot';
  width: number;
  height: number;
}

const CONFETTI_COLORS = ['#511E30', '#682B40', '#C49A50', '#DFC38B', '#FFF8EE'];

/** Custom burgundy & gold botanical bouquet silhouette tied with a ribbon bow */
const TiedFloralBouquet: React.FC = () => (
  <svg
    viewBox="0 0 120 130"
    className="w-20 sm:w-24 h-auto select-none"
    fill="none"
    aria-hidden="true"
  >
    {/* Gathered Stems Above & Below the Ribbon Knot */}
    <g stroke="#511E30" strokeWidth="1.65" strokeLinecap="round">
      <path d="M36 42 Q47 64 59 83" />
      <path d="M47 31 Q54 58 60 83" />
      <path d="M60 24 Q60 55 60 83" />
      <path d="M74 32 Q66 58 61 83" />
      <path d="M84 44 Q72 64 62 83" />
      <path d="M29 54 Q45 70 59 83" />
      <path d="M91 55 Q75 70 61 83" />
      {/* Lower Stem Tails */}
      <path d="M58 84 Q53 104 47 121" />
      <path d="M59 84 Q57 106 54 125" />
      <path d="M60 84 Q60 107 60 126" />
      <path d="M61 84 Q64 106 67 124" />
      <path d="M62 84 Q68 104 74 120" />
    </g>

    {/* Delicate Leaves */}
    <g fill="#511E30">
      <path d="M41 64 C31 61 28 53 34 49 C39 53 42 58 41 64 Z" />
      <path d="M79 64 C89 61 92 53 86 49 C81 53 78 58 79 64 Z" />
      <path d="M49 52 C43 45 43 38 48 37 C51 42 51 47 49 52 Z" fill="#682B40" />
      <path d="M71 52 C77 45 77 38 72 37 C69 42 69 47 71 52 Z" fill="#682B40" />
      <path d="M52 72 C42 74 35 71 35 66 C42 66 48 68 52 72 Z" />
      <path d="M68 72 C78 74 85 71 85 66 C78 66 72 68 68 72 Z" />
    </g>

    {/* Center Top Blossom */}
    <g transform="translate(60, 23)">
      {[0, 51, 102, 154, 205, 257, 308].map((deg) => (
        <ellipse
          key={deg}
          cx="0"
          cy="-7.2"
          rx="3.3"
          ry="6.6"
          fill="#511E30"
          transform={`rotate(${deg})`}
        />
      ))}
      <circle cx="0" cy="0" r="2.6" fill="#EAE1CE" />
      <circle cx="0" cy="0" r="1.2" fill="#682B40" />
    </g>

    {/* Upper-Left Blossom */}
    <g transform="translate(41, 35) rotate(-18)">
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <ellipse
          key={deg}
          cx="0"
          cy="-6.2"
          rx="2.9"
          ry="5.8"
          fill="#682B40"
          transform={`rotate(${deg})`}
        />
      ))}
      <circle cx="0" cy="0" r="2.2" fill="#EAE1CE" />
      <circle cx="0" cy="0" r="1.0" fill="#511E30" />
    </g>

    {/* Upper-Right Blossom */}
    <g transform="translate(79, 36) rotate(18)">
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <ellipse
          key={deg}
          cx="0"
          cy="-6.2"
          rx="2.9"
          ry="5.8"
          fill="#682B40"
          transform={`rotate(${deg})`}
        />
      ))}
      <circle cx="0" cy="0" r="2.2" fill="#EAE1CE" />
      <circle cx="0" cy="0" r="1.0" fill="#511E30" />
    </g>

    {/* Mid-Left & Mid-Right Smaller Florets */}
    <g transform="translate(30, 51) rotate(-32)">
      {[0, 72, 144, 216, 288].map((deg) => (
        <ellipse
          key={deg}
          cx="0"
          cy="-4.6"
          rx="2.3"
          ry="4.3"
          fill="#511E30"
          transform={`rotate(${deg})`}
        />
      ))}
      <circle cx="0" cy="0" r="1.6" fill="#EAE1CE" />
    </g>

    <g transform="translate(90, 52) rotate(32)">
      {[0, 72, 144, 216, 288].map((deg) => (
        <ellipse
          key={deg}
          cx="0"
          cy="-4.6"
          rx="2.3"
          ry="4.3"
          fill="#511E30"
          transform={`rotate(${deg})`}
        />
      ))}
      <circle cx="0" cy="0" r="1.6" fill="#EAE1CE" />
    </g>

    {/* Lower Foreground Rosettes */}
    <g transform="translate(51, 47)">
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <ellipse
          key={deg}
          cx="0"
          cy="-4.8"
          rx="2.5"
          ry="4.5"
          fill="#511E30"
          transform={`rotate(${deg})`}
        />
      ))}
      <circle cx="0" cy="0" r="1.7" fill="#EAE1CE" />
    </g>

    <g transform="translate(70, 48)">
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <ellipse
          key={deg}
          cx="0"
          cy="-4.8"
          rx="2.5"
          ry="4.5"
          fill="#511E30"
          transform={`rotate(${deg})`}
        />
      ))}
      <circle cx="0" cy="0" r="1.7" fill="#EAE1CE" />
    </g>

    {/* Tiny Buds */}
    <circle cx="51" cy="24" r="2.2" fill="#682B40" />
    <circle cx="69" cy="25" r="2.1" fill="#682B40" />
    <circle cx="24" cy="43" r="1.9" fill="#511E30" />
    <circle cx="96" cy="44" r="1.9" fill="#511E30" />

    {/* Tied Ribbon Bow & Trailing Ends */}
    <g stroke="#511E30" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      {/* Left Ribbon Loop */}
      <path d="M58 83 C41 74, 33 88, 43 93 C49 96, 56 88, 59 84" fill="#EAE1CE" fillOpacity="0.45" />
      {/* Right Ribbon Loop */}
      <path d="M62 83 C79 74, 87 88, 77 93 C71 96, 64 88, 61 84" fill="#EAE1CE" fillOpacity="0.45" />
      {/* Ribbon Ties */}
      <path d="M58 85 C50 96, 42 108, 37 118" />
      <path d="M62 85 C70 96, 78 108, 83 118" />
    </g>
    <rect x="56.5" y="80" width="7" height="5.5" rx="2.5" fill="#511E30" />
  </svg>
);

export const RsvpSection: React.FC<RsvpSectionProps> = ({ guestName }) => {
  const prefersReducedMotion = useReducedMotion();
  const backendMode = getRsvpBackendMode();

  const [selectedChoice, setSelectedChoice] = useState<AttendanceChoice | null>(null);
  const [pendingChoice, setPendingChoice] = useState<AttendanceChoice | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [lastResultMode, setLastResultMode] = useState<RsvpBackendMode | null>(null);
  const [confettiBurstKey, setConfettiBurstKey] = useState(0);

  const confettiPieces = useMemo<ConfettiPiece[]>(() => {
    return Array.from({ length: 32 }, (_, idx) => {
      const seedA = ((idx * 37 + 13) % 100) / 100;
      const seedB = ((idx * 53 + 29) % 100) / 100;
      const seedC = ((idx * 71 + 7) % 100) / 100;
      const spreadX = (seedA - 0.5) * 440;
      const shapes: ConfettiPiece['shape'][] = ['rect', 'diamond', 'dot'];
      const shape = shapes[idx % shapes.length];
      return {
        id: idx,
        startX: (seedB - 0.5) * 180,
        startY: 140 + seedC * 40,
        driftX: spreadX,
        fallY: 60 + seedB * 185 - seedC * 130,
        rotateStart: Math.round(seedA * 180),
        rotateEnd: Math.round(seedA * 180 + (seedC > 0.5 ? 260 : -260)),
        delay: (idx % 8) * 0.035,
        duration: 1.7 + seedB * 0.7,
        color: CONFETTI_COLORS[idx % CONFETTI_COLORS.length],
        shape,
        width: shape === 'dot' ? 6 : shape === 'diamond' ? 7 : 9,
        height: shape === 'dot' ? 6 : shape === 'diamond' ? 7 : 4,
      };
    });
  }, []);

  const handleSelectChoice = async (choice: AttendanceChoice) => {
    if (isSubmitting || selectedChoice === choice) return;

    setSubmitError(null);
    setPendingChoice(choice);
    setIsSubmitting(true);

    const result = await submitWeddingRsvp({
      guestName: guestName?.trim() || 'Invited Guest',
      guestsCount: choice === 'accept' ? 1 : 0,
      attendance: choice,
      message: '',
    });

    setIsSubmitting(false);
    setPendingChoice(null);

    if (!result.ok) {
      setSubmitError(result.error || 'Unable to save your response right now. Please try again.');
      return;
    }

    setSelectedChoice(choice);
    setLastResultMode(result.mode);

    if (choice === 'accept') {
      setConfettiBurstKey((prev) => prev + 1);
    }
  };

  return (
    <section
      id="rsvp"
      className="relative pt-20 sm:pt-28 pb-0 bg-[#EAE1CE] text-[#511E30] overflow-hidden"
    >
      {/* Subtle Warm Ivory Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          background:
            'radial-gradient(circle at 50% 24%, rgba(255,248,238,0.65) 0%, transparent 62%)',
        }}
      />

      {/* Tasteful Burgundy & Gold Confetti Celebration Overlay (Accept Only) */}
      {confettiBurstKey > 0 && selectedChoice === 'accept' && !prefersReducedMotion && (
        <div
          key={confettiBurstKey}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[360px] overflow-hidden z-20 flex justify-center"
        >
          <div className="relative w-full max-w-2xl h-full">
            {confettiPieces.map((piece) => (
              <motion.span
                key={piece.id}
                initial={{
                  x: piece.startX,
                  y: piece.startY,
                  scale: 0.2,
                  opacity: 0,
                  rotate: piece.rotateStart,
                }}
                animate={{
                  x: piece.startX + piece.driftX,
                  y: [piece.startY, piece.startY - 78, piece.startY + piece.fallY],
                  scale: [0.3, 1, 0.9],
                  opacity: [0, 0.95, 0.85, 0],
                  rotate: piece.rotateEnd,
                }}
                transition={{
                  duration: piece.duration,
                  delay: piece.delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute left-1/2 top-0"
                style={{
                  width: `${piece.width}px`,
                  height: `${piece.height}px`,
                  backgroundColor: piece.color,
                  borderRadius:
                    piece.shape === 'dot' ? '9999px' : piece.shape === 'diamond' ? '1px' : '2px',
                  transformOrigin: 'center',
                }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Minimal Header */}
      <div className="relative z-10 px-4 text-center">
        <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[0.06em] text-[#511E30]">
          RSVP
        </h2>
        <p className="mt-4 sm:mt-5 font-sans text-sm sm:text-base font-normal tracking-wide text-[#511E30]/90">
          Will you be attending?
        </p>
      </div>

      {/* Centered Interactive Response Buttons */}
      <div className="relative z-10 mx-auto mt-7 sm:mt-8 flex w-[85%] max-w-[360px] md:w-[320px] md:max-w-[320px] flex-col gap-3.5">
        <button
          type="button"
          disabled={isSubmitting}
          aria-pressed={selectedChoice === 'accept'}
          onClick={() => void handleSelectChoice('accept')}
          className="w-full h-[50px] sm:h-[52px] px-5 inline-flex items-center justify-center rounded-[2px] text-center bg-[#511E30] hover:bg-[#391421] active:bg-[#2F0F1A] text-[#FFF8EE] font-sans text-sm sm:text-[15px] tracking-wide transition-all duration-200 hover:-translate-y-[1px] active:scale-[0.985] motion-reduce:transform-none cursor-pointer disabled:cursor-default focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A50] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EAE1CE]"
        >
          {isSubmitting && pendingChoice === 'accept' ? 'Saving...' : "Yes, I'll be there!"}
        </button>

        <button
          type="button"
          disabled={isSubmitting}
          aria-pressed={selectedChoice === 'decline'}
          onClick={() => void handleSelectChoice('decline')}
          className={`w-full h-[50px] sm:h-[52px] px-5 inline-flex items-center justify-center rounded-[2px] text-center border border-[#511E30] text-[#511E30] font-sans text-sm sm:text-[15px] tracking-wide transition-all duration-200 hover:-translate-y-[1px] active:scale-[0.985] motion-reduce:transform-none cursor-pointer disabled:cursor-default focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A50] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EAE1CE] ${
            selectedChoice === 'decline'
              ? 'bg-[#511E30]/10 font-medium'
              : 'bg-[#EAE1CE] hover:bg-[#511E30]/[0.07]'
          }`}
        >
          {isSubmitting && pendingChoice === 'decline' ? 'Saving...' : "Sorry, I can't make it"}
        </button>
      </div>

      {/* Dynamic Confirmation Message (Shown Only After Selection) */}
      <div className="relative z-10 min-h-[3.25rem] mt-6 sm:mt-7 px-4 text-center">
        <AnimatePresence mode="wait">
          {selectedChoice === 'accept' && (
            <motion.div
              key="rsvp-accept-msg"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-sans text-sm sm:text-[15px] text-[#511E30] tracking-wide">
                Yay! Can&apos;t wait to celebrate with you 🎉
              </p>
              {(lastResultMode ?? backendMode) === 'local-demo' && (
                <p className="mt-1.5 text-[11px] font-sans text-[#511E30]/55">
                  Saved locally on this device (demo mode).
                </p>
              )}
            </motion.div>
          )}

          {selectedChoice === 'decline' && (
            <motion.div
              key="rsvp-decline-msg"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-sans text-sm sm:text-[15px] text-[#511E30] tracking-wide">
                Thank you for letting us know. We&apos;ll miss you and truly cherish your duas.
              </p>
              {(lastResultMode ?? backendMode) === 'local-demo' && (
                <p className="mt-1.5 text-[11px] font-sans text-[#511E30]/55">
                  Saved locally on this device (demo mode).
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {submitError && (
          <p role="alert" className="mt-2 font-sans text-xs sm:text-sm text-[#511E30]">
            {submitError}
          </p>
        )}
      </div>

      {/* Centered Arabic Calligraphy & Tied Floral Bouquet Ornament */}
      <div className="relative z-10 mt-16 sm:mt-20 pb-16 sm:pb-20 px-4 flex flex-col items-center justify-center">
        <p
          dir="rtl"
          lang="ar"
          className="arabic-calligraphy font-arabic text-4xl sm:text-5xl text-[#511E30] leading-normal select-none text-center"
        >
          إِنْ شَاءَ اللَّه
        </p>

        <div className="mt-7 sm:mt-9">
          <TiedFloralBouquet />
        </div>
      </div>

      {/* Seamless Transition into Burgundy Final Blessings */}
      <ScallopedEdgeDivider fillTop="#EAE1CE" fillBottom="#511E30" strokeColor="#C49A50" />
    </section>
  );
};
