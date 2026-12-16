import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MailOpen } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import {
  CornerFiligree,
  CrescentMoonEmblem,
  FloralCornerBouquet,
  GeometricMandalaWatermark,
  HangingLantern,
  MosqueSkyline,
  RoyalDivider,
} from './ornaments/IslamicOrnaments';
import { GoldenParticles } from './ornaments/AmbientEffects';

interface FinalBlessingsProps {
  onReplayOpening: () => void;
}

const FloralGarlandSvg: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 360 56"
      className="w-64 sm:w-80 h-auto mx-auto select-none"
      fill="none"
      aria-hidden="true"
    >
      <motion.path
        d="M12 28 C72 8, 128 46, 180 28 C232 10, 288 46, 348 28"
        stroke="#C49A50"
        strokeWidth="1.25"
        strokeOpacity="0.78"
        initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, margin: '-30px' }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      />
      {[70, 130, 180, 230, 290].map((cx, idx) => (
        <motion.g
          key={cx}
          transform={`translate(${cx}, 28)`}
          initial={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.5, delay: prefersReducedMotion ? 0 : 0.25 + idx * 0.14 }}
        >
          <circle
            r={idx === 2 ? 9.5 : 7}
            fill={idx % 2 === 0 ? '#682B40' : '#F8EEDC'}
            fillOpacity="0.82"
            stroke="#DFC38B"
            strokeWidth="1.15"
          />
          <circle r={idx === 2 ? 3.5 : 2.5} fill="#FFF8EE" />
        </motion.g>
      ))}
      <ellipse cx="102" cy="18" rx="7" ry="3" transform="rotate(-24 102 18)" fill="#C49A50" fillOpacity="0.65" />
      <ellipse cx="258" cy="18" rx="7" ry="3" transform="rotate(24 258 18)" fill="#C49A50" fillOpacity="0.65" />
    </svg>
  );
};

export const FinalBlessings: React.FC<FinalBlessingsProps> = ({ onReplayOpening }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <footer
      id="blessings"
      className="relative pt-24 pb-20 sm:pt-32 sm:pb-24 bg-gradient-to-b from-[#511E30] via-[#451828] to-[#391421] text-[#FFF8EE] overflow-hidden"
    >
      {/* Subtle Golden Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 left-1/2 -translate-x-1/2 w-[520px] h-[340px] rounded-full blur-3xl opacity-30"
        style={{ background: 'radial-gradient(circle, #C49A50 0%, transparent 70%)' }}
      />

      <GeometricMandalaWatermark
        color="#DFC38B"
        opacity={0.09}
        className="absolute top-20 left-1/2 -translate-x-1/2 w-[380px] sm:w-[540px] h-[380px] sm:h-[540px]"
      />

      {/* Swaying Golden Lanterns */}
      <div className="pointer-events-none absolute top-0 inset-x-0 z-10 flex justify-between px-4 sm:px-14 md:px-24">
        <HangingLantern chainHeight={44} delay={0.3} />
        <HangingLantern chainHeight={44} delay={1.7} />
      </div>

      <GoldenParticles count={24} />
      <MosqueSkyline
        fill="rgba(57, 20, 33, 0.9)"
        className="absolute bottom-0 inset-x-0 h-28 sm:h-40"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        {/* Rising Crescent Moon Illustration with Luminous Halo */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 28, scale: 0.85 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex justify-center mb-6"
        >
          <div
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 rounded-full blur-2xl bg-[#DFC38B]/25 pointer-events-none"
          />
          <CrescentMoonEmblem size={72} />
        </motion.div>

        {/* Heartfelt Closing Quotes */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.95 }}
          className="space-y-4 max-w-2xl mx-auto"
        >
          <p className="font-display text-2xl sm:text-3xl md:text-4xl italic text-[#FFF8EE] leading-snug">
            “Two hearts, one beautiful journey, by the blessings of Allah.”
          </p>
          <p className="font-serif text-lg sm:text-xl text-[#F8EEDC]/90 leading-relaxed">
            “Your presence and duas will make our celebration even more special.”
          </p>
        </motion.div>

        <RoyalDivider withHeart className="my-8 sm:my-10" />

        {/* Prophetic Marriage Dua Card */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.9 }}
          className="relative max-w-2xl mx-auto rounded-t-[42%_14%] rounded-b-3xl bg-[#391421]/78 backdrop-blur-sm px-6 pt-12 pb-9 sm:px-10 sm:pt-14 sm:pb-11 burgundy-card-border overflow-hidden"
        >
          <FloralCornerBouquet
            position="bottom-left"
            className="absolute bottom-0 left-0 !w-20 !h-20 opacity-65"
          />
          <FloralCornerBouquet
            position="bottom-right"
            className="absolute bottom-0 right-0 !w-20 !h-20 opacity-65"
          />
          <CornerFiligree color="#DFC38B" className="opacity-75" />

          <p
            dir="rtl"
            lang="ar"
            className="relative z-10 arabic-calligraphy text-2xl sm:text-3xl md:text-4xl text-[#FFF8EE] leading-[2.1] drop-shadow-[0_2px_12px_rgba(196,154,80,0.35)]"
          >
            بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
          </p>

          <p className="relative z-10 mt-4 font-serif italic text-lg sm:text-xl text-[#F8EEDC]/92 leading-relaxed">
            May Allah bless you both, shower His blessings upon you, and unite you in goodness.
          </p>
        </motion.div>

        {/* Floral Arabesque Decoration & Sign-Off */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="mt-10 sm:mt-12"
        >
          <FloralGarlandSvg />

          <p className="mt-5 font-serif italic text-xl text-[#DFC38B]">With love,</p>
          <p className="mt-2 font-royal text-2xl sm:text-4xl tracking-[0.26em] font-semibold text-gold-foil animate-gold-foil">
            {weddingConfig.groomNickname} &amp; {weddingConfig.brideNickname}
          </p>
          <p className="mt-2 font-royal text-xs tracking-[0.3em] uppercase text-[#F8EEDC]/75">
            {weddingConfig.weddingDateDotted} · {weddingConfig.venueShortLocation}
          </p>

          <div className="mt-8">
            <button
              type="button"
              onClick={onReplayOpening}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-royal text-[11px] tracking-[0.22em] uppercase text-[#FFF8EE]/90 hover:text-[#FFF8EE] border border-[#C49A50]/55 hover:border-[#DFC38B] bg-[#391421]/80 transition-all cursor-pointer"
            >
              <MailOpen className="w-3.5 h-3.5 text-[#DFC38B]" />
              <span>Replay Invitation Reveal</span>
            </button>
          </div>
        </motion.div>

        {/* Bottom Subtle Fade-Out Rule */}
        <div className="mt-14 pt-6 border-t border-[#C49A50]/25 text-[11px] font-royal tracking-[0.25em] uppercase text-[#F8EEDC]/55">
          {weddingConfig.groomName} &amp; {weddingConfig.brideName} · Nikah &amp; Walima Invitation
        </div>
      </div>
    </footer>
  );
};
