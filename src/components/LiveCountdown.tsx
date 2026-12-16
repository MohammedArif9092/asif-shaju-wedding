import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { CalendarPlus, Sparkles } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import {
  CornerFiligree,
  CrescentMoonEmblem,
  GeometricMandalaWatermark,
  ScallopedEdgeDivider,
  SectionHeading,
} from './ornaments/IslamicOrnaments';
import { GoldenParticles } from './ornaments/AmbientEffects';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

function calculateTimeLeft(targetTimestampMs: number): TimeLeft {
  const diff = targetTimestampMs - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, isComplete: false };
}

/** Warm Ivory Countdown Card with Antique-Gold Numerals & Ornamental Borders */
const CountdownUnitCard: React.FC<{
  value: string;
  label: string;
}> = ({ value, label }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative rounded-t-[44%_18%] rounded-b-2xl px-2.5 py-5 sm:px-5 sm:py-8 text-center stationery-card">
      {/* Inner Antique-Gold Arch Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 rounded-t-[42%_17%] rounded-b-xl border border-[#C49A50]/40"
      />

      {/* Top & Bottom Burgundy / Gold Diamond Studs */}
      <span
        aria-hidden="true"
        className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rotate-45 bg-[#511E30] border border-[#DFC38B]"
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 bg-[#C49A50] border border-[#FFF8EE]"
      />

      <div
        className="relative z-10 h-12 sm:h-16 md:h-20 flex items-center justify-center overflow-hidden"
        style={{ perspective: 600 }}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { rotateX: -72, y: 14, opacity: 0 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { rotateX: 0, y: 0, opacity: 1 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { rotateX: 72, y: -14, opacity: 0 }
            }
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'center center' }}
            className="font-display text-[1.9rem] sm:text-5xl md:text-[3.35rem] font-bold text-gold-numeral tabular-nums block"
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </div>

      <div className="relative z-10 w-10 sm:w-14 h-[1px] mx-auto my-2.5 bg-gradient-to-r from-transparent via-[#C49A50]/85 to-transparent" />

      <p className="relative z-10 font-royal text-[10px] sm:text-xs tracking-[0.28em] text-[#511E30] font-semibold uppercase">
        {label}
      </p>
    </div>
  );
};

export const LiveCountdown: React.FC = () => {
  // Exact Asia/Kolkata (+05:30) timestamp from weddingConfig: 2027-01-31T00:00:00+05:30
  const targetTimestampMs = useMemo(
    () => new Date(weddingConfig.weddingDate).getTime(),
    []
  );

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    calculateTimeLeft(targetTimestampMs)
  );

  useEffect(() => {
    const update = () => setTimeLeft(calculateTimeLeft(targetTimestampMs));
    update();
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, [targetTimestampMs]);

  const googleCalendarUrl = useMemo(() => {
    const title = `Nikah & Walima Reception — ${weddingConfig.groomName} (${weddingConfig.groomNickname}) & ${weddingConfig.brideName} (${weddingConfig.brideNickname})`;
    const dates = '20270131/20270201';
    const location = `${weddingConfig.venueName}, ${weddingConfig.venueAddress}`;
    const details = `With the blessings of Allah, join us to celebrate the Nikah & Walima Reception of ${weddingConfig.groomName} & ${weddingConfig.brideName}.`;
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
      title
    )}&dates=${dates}&location=${encodeURIComponent(location)}&details=${encodeURIComponent(
      details
    )}`;
  }, []);

  return (
    <section
      id="countdown"
      className="relative pt-16 sm:pt-24 pb-0 bg-royal-burgundy text-[#FFF8EE] overflow-hidden"
    >
      {/* Subtle Golden Radial Glow Behind Ivory Cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[360px] rounded-full blur-3xl opacity-30"
        style={{ background: 'radial-gradient(circle, #C49A50 0%, transparent 70%)' }}
      />

      <GoldenParticles count={18} />

      <GeometricMandalaWatermark
        color="#DFC38B"
        opacity={0.09}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] sm:w-[560px] h-[380px] sm:h-[560px]"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 sm:pb-24 text-center">
        <SectionHeading
          eyebrow="Moments Until Our Union"
          title="Counting Down to the Blessed Day"
          subtitle={`${weddingConfig.weddingDay}, ${weddingConfig.weddingDateDisplay} · Indian Standard Time (IST)`}
          light
        />

        {timeLeft.isComplete ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85 }}
            className="relative max-w-2xl mx-auto rounded-3xl px-6 py-12 sm:px-12 sm:py-14 stationery-card text-[#40242A]"
          >
            <CornerFiligree color="#C49A50" />
            <div className="flex justify-center mb-4">
              <CrescentMoonEmblem size={56} />
            </div>
            <p className="font-royal text-xs sm:text-sm tracking-[0.3em] uppercase text-[#511E30] mb-3 flex items-center justify-center gap-2">
              <Sparkles className="w-4 h-4 text-[#C49A50]" />
              <span>Alhamdulillah · Today Is The Day</span>
              <Sparkles className="w-4 h-4 text-[#C49A50]" />
            </p>
            <h3 className="font-script text-4xl sm:text-5xl text-[#511E30] mb-3">
              {weddingConfig.groomNickname} &amp; {weddingConfig.brideNickname}
            </h3>
            <p className="font-serif italic text-xl sm:text-2xl text-[#40242A]/90 leading-relaxed">
              Our Nikah &amp; Walima celebration has arrived! May Allah fill this union with eternal
              barakah, tranquillity, and joy.
            </p>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.85 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-6 max-w-3xl mx-auto"
          >
            <CountdownUnitCard value={String(timeLeft.days)} label="DAYS" />
            <CountdownUnitCard value={String(timeLeft.hours).padStart(2, '0')} label="HOURS" />
            <CountdownUnitCard value={String(timeLeft.minutes).padStart(2, '0')} label="MINUTES" />
            <CountdownUnitCard value={String(timeLeft.seconds).padStart(2, '0')} label="SECONDS" />
          </motion.div>
        )}

        {/* Save To Calendar Action */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-10 sm:mt-12"
        >
          <a
            href={googleCalendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-royal text-xs tracking-[0.22em] uppercase text-[#391421] bg-gradient-to-r from-[#C49A50] via-[#FFF8EE] to-[#DFC38B] font-semibold shadow-gold-glow hover:scale-[1.02] active:scale-[0.98] transition-transform"
          >
            <CalendarPlus className="w-4 h-4 text-[#391421]" />
            <span>Save Date to Calendar</span>
          </a>
        </motion.div>
      </div>

      <ScallopedEdgeDivider fillTop="#511E30" fillBottom="#FFF7E8" strokeColor="#C49A50" />
    </section>
  );
};
