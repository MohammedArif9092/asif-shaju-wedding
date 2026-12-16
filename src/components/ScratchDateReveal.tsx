import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Hand, RotateCcw, Sparkles } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { triggerFlowerShower } from '../services/flowerShowerBus';
import {
  CornerFiligree,
  FloralCornerBouquet,
  GeometricMandalaWatermark,
  ScallopedEdgeDivider,
  SectionHeading,
} from './ornaments/IslamicOrnaments';

interface SparkParticle {
  id: number;
  x: number;
  y: number;
}

const VIEW_W = 340;
const VIEW_H = 316;

// Inset cleanly inside 340x316 with generous margins so stroke & gold shimmer never clip
const HEART_PATH =
  'M170 290 C170 290 26 200 26 106 C26 56 64 24 108 24 C138 24 160 42 170 64 C180 42 202 24 232 24 C276 24 314 56 314 106 C314 200 170 290 170 290 Z';

const HEART_MASK_SVG = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${VIEW_W} ${VIEW_H}"><path d="${HEART_PATH}"/></svg>`
);

export const ScratchDateReveal: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const [isScratched, setIsScratched] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [scratchPercent, setScratchPercent] = useState(0);
  const [sparks, setSparks] = useState<SparkParticle[]>([]);
  const [celebrateBurst, setCelebrateBurst] = useState(false);

  const initialOpaqueCountRef = useRef(0);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const strokeCounterRef = useRef(0);
  const sparkIdRef = useRef(0);

  const countOpaquePixels = useCallback((): number => {
    const canvas = canvasRef.current;
    if (!canvas) return 0;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx || !canvas.width || !canvas.height) return 0;

    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let count = 0;
    for (let i = 3; i < data.length; i += 64) {
      if (data[i] > 120) count++;
    }
    return count;
  }, []);

  const paintHeartFoil = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.round(rect.width);
    const height = Math.round(rect.height);

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    ctx.setTransform((dpr * width) / VIEW_W, 0, 0, (dpr * height) / VIEW_H, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, VIEW_W, VIEW_H);

    const heartPath = new Path2D(HEART_PATH);

    // 1. Antique Gold & Champagne Gold Scratch Coating inside Heart Medallion
    const grad = ctx.createLinearGradient(30, 24, 310, 286);
    grad.addColorStop(0, '#9A7432');
    grad.addColorStop(0.24, '#FFF8EE');
    grad.addColorStop(0.48, '#DFC38B');
    grad.addColorStop(0.75, '#C49A50');
    grad.addColorStop(1, '#8C6625');
    ctx.fillStyle = grad;
    ctx.fill(heartPath);

    ctx.save();
    ctx.clip(heartPath);

    // 2. Soft Specular Sheen
    const sheen = ctx.createRadialGradient(148, 102, 14, 170, 142, 175);
    sheen.addColorStop(0, 'rgba(255, 248, 238, 0.6)');
    sheen.addColorStop(0.55, 'rgba(196, 154, 80, 0.14)');
    sheen.addColorStop(1, 'rgba(81, 30, 48, 0.22)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    // 3. Embossed Islamic Floral Geometric Lattice Inside Medallion
    ctx.strokeStyle = 'rgba(255, 248, 238, 0.36)';
    ctx.lineWidth = 0.9;
    for (let x = 28; x < VIEW_W; x += 46) {
      for (let y = 26; y < VIEW_H; y += 46) {
        ctx.beginPath();
        ctx.arc(x, y, 13, 0, Math.PI * 2);
        ctx.stroke();

        ctx.beginPath();
        for (let a = 0; a < 8; a++) {
          const angle = (a * Math.PI) / 4;
          ctx.moveTo(x, y);
          ctx.lineTo(x + Math.cos(angle) * 9, y + Math.sin(angle) * 9);
        }
        ctx.stroke();
      }
    }

    // 4. Fine Foil Sparkle Grain
    for (let i = 0; i < 240; i++) {
      const gx = (i * 67) % VIEW_W;
      const gy = (i * 53) % VIEW_H;
      const alpha = 0.22 + ((i * 17) % 45) / 100;
      ctx.fillStyle = `rgba(255, 248, 238, ${alpha})`;
      ctx.beginPath();
      ctx.arc(gx, gy, (i % 2) + 0.6, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();

    // 5. Crisp Centered Prompt in Burgundy Ink
    ctx.fillStyle = 'rgba(81, 30, 48, 0.92)';
    ctx.font = '600 13px "Cinzel", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('✦  SCRATCH HERE  ✦', VIEW_W / 2, 128);

    ctx.fillStyle = 'rgba(64, 36, 42, 0.88)';
    ctx.font = 'italic 600 19px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('Unveil Our Date', VIEW_W / 2, 154);

    initialOpaqueCountRef.current = countOpaquePixels();
  }, [countOpaquePixels]);

  useEffect(() => {
    const readyPromise = document.fonts ? document.fonts.ready : Promise.resolve();
    let mounted = true;

    readyPromise.then(() => {
      if (mounted && !isScratched && !hasInteracted) {
        paintHeartFoil();
      }
    });

    const handleResize = () => {
      if (!isScratched && !hasInteracted) {
        paintHeartFoil();
      }
    };

    window.addEventListener('resize', handleResize);
    return () => {
      mounted = false;
      window.removeEventListener('resize', handleResize);
    };
  }, [paintHeartFoil, isScratched, hasInteracted]);

  const computeScratchedPercentage = useCallback((): number => {
    const initial = initialOpaqueCountRef.current;
    if (!initial) return 0;
    const remaining = countOpaquePixels();
    const clearedRatio = Math.max(0, 1 - remaining / initial);
    return Math.min(100, Math.round(clearedRatio * 100));
  }, [countOpaquePixels]);

  const triggerCompleteReveal = useCallback(() => {
    setIsScratched(true);
    setScratchPercent(100);
    setCelebrateBurst(true);
    window.setTimeout(() => setCelebrateBurst(false), 2400);

    const rect = containerRef.current?.getBoundingClientRect();
    const cx = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const cy = rect ? rect.top + rect.height * 0.45 : window.innerHeight * 0.45;
    triggerFlowerShower({ type: 'heart-reveal', origin: { x: cx, y: cy } });
  }, []);

  const scratchStroke = (from: { x: number; y: number }, to: { x: number; y: number }) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 42;

    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(to.x, to.y, 21, 0, Math.PI * 2);
    ctx.fill();
  };

  const getHeartCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      viewBoxX: ((e.clientX - rect.left) * VIEW_W) / rect.width,
      viewBoxY: ((e.clientY - rect.top) * VIEW_H) / rect.height,
      pxX: e.clientX - rect.left,
      pxY: e.clientY - rect.top,
    };
  };

  const spawnSpark = (x: number, y: number) => {
    const id = ++sparkIdRef.current;
    setSparks((prev) => [...prev.slice(-8), { id, x, y }]);
    window.setTimeout(() => {
      setSparks((prev) => prev.filter((s) => s.id !== id));
    }, 550);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (isScratched) return;
    isDrawingRef.current = true;
    if (!hasInteracted) setHasInteracted(true);

    const pt = getHeartCoords(e);
    lastPointRef.current = { x: pt.viewBoxX, y: pt.viewBoxY };
    scratchStroke(lastPointRef.current, { x: pt.viewBoxX + 0.4, y: pt.viewBoxY + 0.4 });
    spawnSpark(pt.pxX, pt.pxY);

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Safe fallback for older touch browsers
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || isScratched || !lastPointRef.current) return;
    const pt = getHeartCoords(e);
    const nextPt = { x: pt.viewBoxX, y: pt.viewBoxY };
    scratchStroke(lastPointRef.current, nextPt);
    lastPointRef.current = nextPt;

    strokeCounterRef.current += 1;
    if (strokeCounterRef.current % 3 === 0) {
      spawnSpark(pt.pxX, pt.pxY);
    }
    if (strokeCounterRef.current % 7 === 0) {
      triggerFlowerShower({
        type: 'scratch-flutter',
        origin: { x: e.clientX, y: e.clientY },
      });
    }

    if (strokeCounterRef.current % 9 === 0) {
      const pct = computeScratchedPercentage();
      setScratchPercent(pct);
      if (pct >= 48) {
        isDrawingRef.current = false;
        triggerCompleteReveal();
      }
    }
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current || isScratched) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;

    const pct = computeScratchedPercentage();
    setScratchPercent(pct);
    if (pct >= 48) {
      triggerCompleteReveal();
    }
  };

  const handleReplay = () => {
    setIsScratched(false);
    setHasInteracted(false);
    setScratchPercent(0);
    setCelebrateBurst(false);
    strokeCounterRef.current = 0;
    requestAnimationFrame(() => {
      paintHeartFoil();
    });
  };

  return (
    <section
      id="date-reveal"
      className="relative pt-16 sm:pt-24 pb-0 bg-stationery-ivory overflow-hidden"
    >
      <GeometricMandalaWatermark
        color="#C49A50"
        opacity={0.09}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] sm:w-[560px] h-[380px] sm:h-[560px]"
      />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 pb-20 sm:pb-24 text-center">
        <SectionHeading
          eyebrow="Save The Date"
          title={
            isScratched
              ? 'OUR BLESSED DAY IS REVEALED'
              : 'A SPECIAL DAY IS WAITING TO BE REVEALED'
          }
          subtitle={
            isScratched
              ? 'Save the date and honour us with your prayers and presence.'
              : 'Scratch to discover our wedding date.'
          }
          withHeart
        />

        {/* Warm Ivory & Burgundy Embossed Keepsake Card */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-3xl px-4 py-9 sm:px-10 sm:py-12 stationery-card overflow-visible"
        >
          <FloralCornerBouquet
            position="top-left"
            className="hidden sm:block absolute top-2 left-2 opacity-75"
          />
          <FloralCornerBouquet
            position="top-right"
            className="hidden sm:block absolute top-2 right-2 opacity-75"
          />
          <CornerFiligree color="#C49A50" className="opacity-70" />

          <p className="relative z-10 font-royal text-[11px] tracking-[0.26em] uppercase text-[#511E30] mb-4 sm:mb-6">
            {weddingConfig.groomNickname} &amp; {weddingConfig.brideNickname} · Keepsake Medallion
          </p>

          {/* Proportionate Unclipped Ornamental Heart Medallion */}
          <div className="relative mx-auto w-[min(86vw,320px)] sm:w-[340px] aspect-[340/316] overflow-visible">
            <div
              ref={containerRef}
              className="relative w-full h-full select-none"
              style={{
                WebkitMaskImage: `url("data:image/svg+xml,${HEART_MASK_SVG}")`,
                maskImage: `url("data:image/svg+xml,${HEART_MASK_SVG}")`,
                WebkitMaskSize: '100% 100%',
                maskSize: '100% 100%',
                WebkitMaskRepeat: 'no-repeat',
                maskRepeat: 'no-repeat',
              }}
            >
              {/* Revealed Wedding Date Centered in Wide Upper-Middle Zone */}
              <motion.div
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.85, ease: 'easeOut' }}
                className="absolute inset-0 flex flex-col items-center justify-center px-9 sm:px-11 pt-2 pb-12 sm:pb-14 text-center"
                style={{
                  background:
                    'radial-gradient(circle at 50% 42%, #FFF8EE 0%, #FFF7E8 62%, #F8EEDC 100%)',
                }}
              >
                <p className="font-royal text-[10px] tracking-[0.26em] text-[#682B40] uppercase mb-1.5">
                  Insha’Allah
                </p>
                <motion.p
                  animate={isScratched && !prefersReducedMotion ? { scale: [0.94, 1.03, 1] } : { scale: 1 }}
                  transition={{ duration: 0.7, ease: 'easeOut' }}
                  className="font-display text-[1.15rem] sm:text-[1.4rem] font-bold tracking-[0.06em] text-[#511E30] whitespace-nowrap"
                >
                  {weddingConfig.weddingDateUpper}
                </motion.p>
                <p className="mt-1 font-royal text-[11px] sm:text-xs tracking-[0.26em] text-[#9A7432] font-semibold">
                  {weddingConfig.weddingDayUpper}
                </p>
                <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#C49A50] to-transparent my-2" />
                <p className="font-royal text-[10px] sm:text-[11px] tracking-[0.18em] text-[#511E30] uppercase font-semibold">
                  {weddingConfig.occasionShort}
                </p>
              </motion.div>

              {/* Celebratory Antique-Gold & Burgundy Burst */}
              <AnimatePresence>
                {celebrateBurst && (
                  <motion.div
                    initial={{ opacity: 0.95 }}
                    animate={{ opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 2.1 }}
                    className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
                    aria-hidden="true"
                  >
                    {Array.from({ length: 16 }, (_, i) => {
                      const angle = (i / 16) * Math.PI * 2;
                      const dist = 68 + (i % 3) * 28;
                      return (
                        <motion.span
                          key={i}
                          initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                          animate={{
                            x: Math.cos(angle) * dist,
                            y: Math.sin(angle) * dist,
                            scale: 0.2,
                            opacity: 0,
                          }}
                          transition={{ duration: 1.3, ease: 'easeOut' }}
                          className={`absolute w-2.5 h-2.5 rounded-full ${
                            i % 2 === 0
                              ? 'bg-[#C49A50] shadow-[0_0_10px_#DFC38B]'
                              : 'bg-[#511E30] shadow-[0_0_8px_#F8EEDC]'
                          }`}
                        />
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Interactive Antique Gold Heart Scratch Canvas */}
              <canvas
                ref={canvasRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                aria-label="Scratch antique gold heart to reveal wedding date: 31 January 2027, Sunday, Nikkah and Walima"
                className={`absolute inset-0 w-full h-full z-20 touch-none cursor-grab active:cursor-grabbing transition-opacity duration-700 ${
                  isScratched ? 'opacity-0 pointer-events-none' : 'opacity-100'
                }`}
              />

              {/* Live Scratch Sparkle Trail */}
              {!isScratched &&
                sparks.map((spark) => (
                  <span
                    key={spark.id}
                    style={{ left: spark.x, top: spark.y }}
                    className="pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#FFF8EE] shadow-[0_0_12px_3px_rgba(223,195,139,0.95)] animate-ping"
                    aria-hidden="true"
                  />
                ))}

              {/* Touch Indicator */}
              <AnimatePresence>
                {!hasInteracted && !isScratched && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="pointer-events-none absolute bottom-16 inset-x-0 z-30 flex justify-center"
                    aria-hidden="true"
                  >
                    <motion.div
                      animate={prefersReducedMotion ? undefined : { x: [-14, 14, -14] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#511E30]/92 text-[#FFF8EE] border border-[#DFC38B]/65 shadow-md text-[10px] font-royal tracking-[0.14em]"
                    >
                      <Hand className="w-3 h-3 text-[#DFC38B]" />
                      <span>Swipe Heart</span>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Unclipped Ornamental Gold Heart Border with Stroke-Draw + Shimmer */}
            <svg
              viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
              className="pointer-events-none absolute inset-0 w-full h-full z-30 overflow-visible drop-shadow-[0_12px_22px_rgba(57,20,33,0.18)]"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="heartGoldShimmer" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#9A7432" />
                  <stop offset="28%" stopColor="#FFF8EE" />
                  <stop offset="52%" stopColor="#C49A50" />
                  <stop offset="78%" stopColor="#DFC38B" />
                  <stop offset="100%" stopColor="#9A7432" />
                </linearGradient>
                <filter id="heartGoldGlow" x="-15%" y="-15%" width="130%" height="130%">
                  <feGaussianBlur stdDeviation="2.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Soft Shimmer Halo Stroke */}
              <motion.path
                d={HEART_PATH}
                stroke="#DFC38B"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#heartGoldGlow)"
                initial={{ opacity: 0.4 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: 0.55 }
                    : { opacity: [0.35, 0.85, 0.35] }
                }
                transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              />

              {/* Self-Drawing Primary Antique-Gold Heart Outline */}
              <motion.path
                d={HEART_PATH}
                stroke="url(#heartGoldShimmer)"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={prefersReducedMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0.25 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              />

              {/* Delicate Dotted Burgundy Inner Accent */}
              <path
                d={HEART_PATH}
                stroke="#511E30"
                strokeWidth="0.9"
                strokeOpacity="0.4"
                strokeDasharray="4 4"
              />
            </svg>
          </div>

          {/* Readable Date Caption & Interactive Controls Below Heart */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative z-10 mt-6 space-y-4"
          >
            <p className="font-serif italic text-base sm:text-lg text-[#40242A]/85">
              {isScratched
                ? `${weddingConfig.weddingDay}, ${weddingConfig.weddingDateDisplay} · ${weddingConfig.venueName}`
                : 'Scratch the golden heart or tap below to unveil our date.'}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5">
              {!isScratched && hasInteracted && (
                <span className="font-sans text-xs tracking-wider uppercase text-[#511E30]">
                  Revealed: {Math.min(100, Math.round((scratchPercent / 48) * 100))}%
                </span>
              )}

              {!isScratched && (
                <button
                  type="button"
                  onClick={triggerCompleteReveal}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-royal tracking-[0.18em] uppercase text-[#511E30] border border-[#C49A50]/65 bg-[#F8EEDC] hover:bg-[#DFC38B]/40 transition-colors shadow-sm cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#C49A50]" />
                  <span>Tap to Reveal</span>
                </button>
              )}

              {(isScratched || hasInteracted) && (
                <button
                  type="button"
                  onClick={handleReplay}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-royal tracking-[0.2em] uppercase bg-[#511E30] text-[#FFF8EE] border border-[#C49A50]/70 hover:bg-[#391421] transition-colors shadow-sm cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-[#DFC38B]" />
                  <span>Replay Scratch Card</span>
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Transition into Primary Burgundy Countdown Chapter */}
      <ScallopedEdgeDivider fillTop="#FFF7E8" fillBottom="#511E30" strokeColor="#C49A50" />
    </section>
  );
};
