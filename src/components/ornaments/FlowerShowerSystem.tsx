import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import {
  FlowerShowerEvent,
  subscribeFlowerShower,
  triggerFlowerShower,
} from '../../services/flowerShowerBus';

interface FlowerShowerSystemProps {
  active: boolean;
}

type ParticleKind = 'rose-petal' | 'gold-petal' | 'blossom' | 'sparkle';

interface BotanicalParticle {
  kind: ParticleKind;
  x: number;
  y: number;
  vx: number;
  vy: number;
  terminalVy: number;
  gravity: number;
  drag: number;
  size: number;
  rot: number;
  rotSpeed: number;
  flipPhase: number;
  flipSpeed: number;
  swayAmp: number;
  swayFreq: number;
  swayPhase: number;
  swayWeight: number;
  age: number;
  maxAge: number;
  baseAlpha: number;
  color: string;
  secondaryColor: string;
}

const SECTION_IDS = [
  'islamic-quotes',
  'date-reveal',
  'countdown',
  'venue',
  'rsvp',
  'blessings',
] as const;

const ROSE_COLORS: Array<[string, string]> = [
  ['#FFF8E9', '#DFCFB6'], // Cream Rose
  ['#F7EBD8', '#E5C6BB'], // Warm Ivory Blush
  ['#E8A6AF', '#C97B88'], // Soft Rose Petal
  ['#7A2D46', '#511E30'], // Royal Burgundy Rose
];

const GOLD_COLORS: Array<[string, string]> = [
  ['#DFC38B', '#FFF8E9'], // Champagne Gold Leaf
  ['#C49A50', '#DFC38B'], // Antique Gold Leaf
];

const BLOSSOM_COLORS: Array<[string, string]> = [
  ['#FFF8E9', '#C49A50'], // Cream Blossom with Antique Gold Center
  ['#F7EBD8', '#DFC38B'], // Ivory Blossom with Champagne Center
  ['#E8A6AF', '#C49A50'], // Blush Rose Blossom
];

function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function drawRosePetal(ctx: CanvasRenderingContext2D, p: BotanicalParticle) {
  const s = p.size;
  const g = ctx.createLinearGradient(-s * 0.6, -s * 0.8, s * 0.6, s * 0.8);
  g.addColorStop(0, p.color);
  g.addColorStop(1, p.secondaryColor);
  ctx.fillStyle = g;

  ctx.beginPath();
  ctx.moveTo(0, s * 0.62);
  ctx.bezierCurveTo(-s * 0.78, s * 0.25, -s * 0.72, -s * 0.56, -s * 0.14, -s * 0.68);
  ctx.quadraticCurveTo(0, -s * 0.48, s * 0.14, -s * 0.68);
  ctx.bezierCurveTo(s * 0.72, -s * 0.56, s * 0.78, s * 0.25, 0, s * 0.62);
  ctx.closePath();
  ctx.fill();
}

function drawGoldPetal(ctx: CanvasRenderingContext2D, p: BotanicalParticle) {
  const s = p.size;
  const g = ctx.createLinearGradient(-s * 0.45, -s * 0.75, s * 0.55, s * 0.75);
  g.addColorStop(0, p.secondaryColor);
  g.addColorStop(0.55, p.color);
  g.addColorStop(1, '#9A7432');
  ctx.fillStyle = g;

  ctx.beginPath();
  ctx.moveTo(0, -s * 0.82);
  ctx.bezierCurveTo(s * 0.54, -s * 0.28, s * 0.48, s * 0.44, 0, s * 0.82);
  ctx.bezierCurveTo(-s * 0.48, s * 0.44, -s * 0.54, -s * 0.28, 0, -s * 0.82);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = 'rgba(255, 248, 233, 0.52)';
  ctx.lineWidth = 0.7;
  ctx.beginPath();
  ctx.moveTo(0, -s * 0.52);
  ctx.lineTo(0, s * 0.52);
  ctx.stroke();
}

function drawBlossom(ctx: CanvasRenderingContext2D, p: BotanicalParticle) {
  const s = p.size;
  ctx.fillStyle = p.color;

  for (let i = 0; i < 5; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI * 2) / 5);
    ctx.beginPath();
    ctx.ellipse(0, -s * 0.42, s * 0.26, s * 0.42, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.fillStyle = p.secondaryColor;
  ctx.beginPath();
  ctx.arc(0, 0, s * 0.2, 0, Math.PI * 2);
  ctx.fill();
}

function drawSparkle(ctx: CanvasRenderingContext2D, p: BotanicalParticle) {
  const s = p.size;
  ctx.fillStyle = p.color;
  ctx.beginPath();
  ctx.moveTo(0, -s);
  ctx.quadraticCurveTo(s * 0.16, -s * 0.16, s, 0);
  ctx.quadraticCurveTo(s * 0.16, s * 0.16, 0, s);
  ctx.quadraticCurveTo(-s * 0.16, s * 0.16, -s, 0);
  ctx.quadraticCurveTo(-s * 0.16, -s * 0.16, 0, -s);
  ctx.closePath();
  ctx.fill();
}

export const FlowerShowerSystem: React.FC<FlowerShowerSystemProps> = ({ active }) => {
  const prefersReducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  const ensureLoopRef = useRef<() => void>(() => {});

  useEffect(() => {
    activeRef.current = active;
    if (active) {
      ensureLoopRef.current();
    }
  }, [active]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const calmMode = Boolean(prefersReducedMotion);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth || 390;
    let height = window.innerHeight || 844;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth || 390;
      height = window.innerHeight || 844;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const particles: BotanicalParticle[] = [];
    const timeouts = new Set<number>();
    let rafId: number | null = null;
    let lastTimestamp = 0;
    let ambientCooldown = 0;

    const getMaxParticles = () =>
      calmMode ? (width < 768 ? 24 : 40) : width < 768 ? 48 : 82;

    const pushParticle = (particle: BotanicalParticle) => {
      const cap = getMaxParticles();
      if (particles.length >= cap) {
        particles.splice(0, particles.length - cap + 1);
      }
      particles.push(particle);
    };

    const spawnTopPetal = (mode: 'shower' | 'ambient', allowBlossom = true) => {
      const roll = Math.random();
      let kind: ParticleKind = 'rose-petal';
      if (roll > 0.64 && roll <= 0.88) {
        kind = 'gold-petal';
      } else if (roll > 0.88 && allowBlossom) {
        kind = 'blossom';
      }

      const [c1, c2] =
        kind === 'gold-petal'
          ? pickRandom(GOLD_COLORS)
          : kind === 'blossom'
            ? pickRandom(BLOSSOM_COLORS)
            : pickRandom(ROSE_COLORS);

      const baseSize =
        kind === 'blossom'
          ? 7.5 + Math.random() * 4.5
          : kind === 'gold-petal'
            ? 6.5 + Math.random() * 4.5
            : 7.5 + Math.random() * 5.5;

      const fallSpeed =
        (mode === 'ambient' ? 36 + Math.random() * 28 : 54 + Math.random() * 50) *
        (calmMode ? 0.78 : 1);

      pushParticle({
        kind,
        x: Math.random() * width,
        y: -18 - Math.random() * 32,
        vx: (Math.random() - 0.5) * 18,
        vy: fallSpeed,
        terminalVy: fallSpeed,
        gravity: 0,
        drag: 0.992,
        size: baseSize,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 2.1 * (calmMode ? 0.55 : 1),
        flipPhase: Math.random() * Math.PI * 2,
        flipSpeed: (1.4 + Math.random() * 2.2) * (calmMode ? 0.65 : 1),
        swayAmp: 14 + Math.random() * 22,
        swayFreq: 1.0 + Math.random() * 1.4,
        swayPhase: Math.random() * Math.PI * 2,
        swayWeight: 1,
        age: 0,
        maxAge: mode === 'ambient' ? 14 : 11.5,
        baseAlpha: mode === 'ambient' ? 0.64 : 0.82,
        color: c1,
        secondaryColor: c2,
      });
    };

    const spawnBurstParticle = (
      ox: number,
      oy: number,
      kind: ParticleKind,
      speedMin: number,
      speedMax: number,
      upwardBias: number
    ) => {
      const angle = Math.random() * Math.PI * 2;
      const speed = speedMin + Math.random() * (speedMax - speedMin);
      const [c1, c2] =
        kind === 'sparkle' || kind === 'gold-petal'
          ? pickRandom(GOLD_COLORS)
          : kind === 'blossom'
            ? pickRandom(BLOSSOM_COLORS)
            : pickRandom(ROSE_COLORS);

      const size =
        kind === 'sparkle'
          ? 4.2 + Math.random() * 3.8
          : kind === 'blossom'
            ? 7.5 + Math.random() * 4.5
            : 6.8 + Math.random() * 5;

      pushParticle({
        kind,
        x: ox + (Math.random() - 0.5) * 18,
        y: oy + (Math.random() - 0.5) * 18,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - upwardBias,
        terminalVy:
          (kind === 'sparkle' ? 32 + Math.random() * 26 : 50 + Math.random() * 42) *
          (calmMode ? 0.78 : 1),
        gravity: kind === 'sparkle' ? 120 : 195,
        drag: 0.965,
        size,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 3.8 * (calmMode ? 0.55 : 1),
        flipPhase: Math.random() * Math.PI * 2,
        flipSpeed: (2.2 + Math.random() * 2.5) * (calmMode ? 0.65 : 1),
        swayAmp: kind === 'sparkle' ? 6 : 16 + Math.random() * 14,
        swayFreq: 1.4 + Math.random() * 1.4,
        swayPhase: Math.random() * Math.PI * 2,
        swayWeight: 0,
        age: 0,
        maxAge: kind === 'sparkle' ? 1.55 + Math.random() * 0.7 : 4.2 + Math.random() * 1.8,
        baseAlpha: kind === 'sparkle' ? 0.95 : 0.88,
        color: c1,
        secondaryColor: c2,
      });
    };

    const scheduleWave = (total: number, windowMs: number, spawnFn: () => void) => {
      const immediate = Math.min(total, Math.ceil(total * 0.28));
      for (let i = 0; i < immediate; i++) {
        spawnFn();
      }
      for (let i = immediate; i < total; i++) {
        const delay = ((i - immediate + Math.random()) / Math.max(1, total - immediate)) * windowMs;
        const tid = window.setTimeout(() => {
          timeouts.delete(tid);
          if (!document.hidden) {
            spawnFn();
            ensureLoop();
          }
        }, delay);
        timeouts.add(tid);
      }
    };

    const scaleCount = (n: number) =>
      calmMode ? Math.max(2, Math.round(n * 0.6)) : n;

    const handleShowerEvent = (event: FlowerShowerEvent) => {
      const isMobile = width < 768;

      if (event.type === 'gate-open') {
        const total = scaleCount(isMobile ? 28 : 44);
        scheduleWave(total, 1450, () => spawnTopPetal('shower', true));
      } else if (event.type === 'section-enter') {
        const total = scaleCount(isMobile ? 10 : 16);
        scheduleWave(total, 1000, () => spawnTopPetal('shower', true));
      } else if (event.type === 'scratch-flutter' && event.origin) {
        const count = scaleCount(isMobile ? 2 : 3);
        for (let i = 0; i < count; i++) {
          const kind: ParticleKind = i % 2 === 0 ? 'gold-petal' : 'sparkle';
          spawnBurstParticle(event.origin.x, event.origin.y, kind, 24, 64, 34);
        }
      } else if (event.type === 'heart-reveal') {
        const ox = event.origin?.x ?? width * 0.5;
        const oy = event.origin?.y ?? height * 0.45;
        const burstCount = scaleCount(isMobile ? 26 : 40);
        for (let i = 0; i < burstCount; i++) {
          const r = Math.random();
          const kind: ParticleKind =
            r < 0.34
              ? 'rose-petal'
              : r < 0.62
                ? 'gold-petal'
                : r < 0.82
                  ? 'blossom'
                  : 'sparkle';
          spawnBurstParticle(ox, oy, kind, 75, 225, 115);
        }

        const cascadeTotal = scaleCount(isMobile ? 12 : 18);
        scheduleWave(cascadeTotal, 950, () => spawnTopPetal('shower', true));
      }

      ensureLoop();
    };

    const stepFrame = (timestamp: number) => {
      if (document.hidden) {
        rafId = null;
        return;
      }

      const dt = lastTimestamp ? Math.min(0.05, Math.max(0.008, (timestamp - lastTimestamp) / 1000)) : 0.016;
      lastTimestamp = timestamp;

      // Restrained serene ambient drift once main experience is active
      if (activeRef.current) {
        ambientCooldown -= dt;
        const isMobile = width < 768;
        const capAmbient = calmMode ? (isMobile ? 6 : 10) : isMobile ? 10 : 16;
        if (ambientCooldown <= 0) {
          if (particles.length < capAmbient) {
            spawnTopPetal('ambient', false);
          }
          ambientCooldown = isMobile ? 1.35 : 0.95;
        }
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.age += dt;
        if (p.age >= p.maxAge || p.y > height + 36) {
          particles.splice(i, 1);
          continue;
        }

        // Smooth transition from initial radial velocity into natural gentle falling sway
        if (p.gravity > 0) {
          p.vx *= Math.pow(p.drag, dt * 60);
          p.vy = Math.min(p.terminalVy + 140, p.vy + p.gravity * dt);
          if (p.vy > p.terminalVy) {
            p.vy += (p.terminalVy - p.vy) * Math.min(1, dt * 2.4);
          }
          p.swayWeight = Math.min(1, p.age / 0.7);
        }

        const swayOffset = Math.sin(p.age * p.swayFreq + p.swayPhase) * p.swayAmp * p.swayWeight;
        p.x += p.vx * dt + swayOffset * dt;
        p.y += p.vy * dt;
        p.rot += p.rotSpeed * dt;
        p.flipPhase += p.flipSpeed * dt;

        // Smooth fade-in and fade-out near bottom or end of life
        const fadeIn = Math.min(1, p.age / 0.25);
        const fadeOutLife = Math.min(1, Math.max(0, (p.maxAge - p.age) / 0.9));
        const fadeOutBottom = p.y > height - 90 ? Math.max(0, (height + 24 - p.y) / 114) : 1;
        const alpha = p.baseAlpha * fadeIn * Math.min(fadeOutLife, fadeOutBottom);
        if (alpha <= 0.01) continue;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);

        if (p.kind !== 'sparkle') {
          const scaleY = 0.35 + 0.65 * Math.abs(Math.cos(p.flipPhase));
          ctx.scale(1, scaleY);
        } else {
          const pulse = 0.72 + 0.35 * Math.sin(p.flipPhase * 2);
          ctx.scale(pulse, pulse);
        }

        if (p.kind === 'rose-petal') {
          drawRosePetal(ctx, p);
        } else if (p.kind === 'gold-petal') {
          drawGoldPetal(ctx, p);
        } else if (p.kind === 'blossom') {
          drawBlossom(ctx, p);
        } else {
          drawSparkle(ctx, p);
        }

        ctx.restore();
      }

      if (particles.length > 0 || activeRef.current) {
        rafId = requestAnimationFrame(stepFrame);
      } else {
        rafId = null;
        lastTimestamp = 0;
        ctx.clearRect(0, 0, width, height);
      }
    };

    const ensureLoop = () => {
      if (rafId === null && !document.hidden && (particles.length > 0 || activeRef.current)) {
        lastTimestamp = 0;
        rafId = requestAnimationFrame(stepFrame);
      }
    };
    ensureLoopRef.current = ensureLoop;

    const unsubscribe = subscribeFlowerShower(handleShowerEvent);

    // Trigger subtle flower-falling cascades when scrolling/navigating between invitation sections
    const lastSectionTrigger = new Map<string, number>();
    let observer: IntersectionObserver | null = null;

    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          if (!activeRef.current) return;
          const now = Date.now();
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.id || 'section';
            const prev = lastSectionTrigger.get(id) ?? 0;
            if (now - prev >= 9000) {
              lastSectionTrigger.set(id, now);
              triggerFlowerShower({ type: 'section-enter' });
            }
          });
        },
        { threshold: 0.22 }
      );

      SECTION_IDS.forEach((id) => {
        const node = document.getElementById(id);
        if (node) observer?.observe(node);
      });
    }

    const handleVisibilityChange = () => {
      if (document.hidden && rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
        lastTimestamp = 0;
      } else if (!document.hidden) {
        ensureLoop();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    ensureLoop();

    return () => {
      unsubscribe();
      observer?.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      timeouts.forEach((id) => window.clearTimeout(id));
      timeouts.clear();
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[55] w-full h-full"
      aria-hidden="true"
    />
  );
};
