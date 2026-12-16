import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  CornerFiligree,
  CrescentMoonEmblem,
  FloralCornerBouquet,
  GeometricMandalaWatermark,
  RoyalDivider,
  ScallopedEdgeDivider,
  SectionHeading,
} from './ornaments/IslamicOrnaments';
import { GoldenParticles } from './ornaments/AmbientEffects';

const SACRED_VERSES = [
  {
    id: 'bismillah',
    arabic: 'بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
    translation: 'In the name of Allah, the Most Gracious, the Most Merciful.',
    reference: 'Al-Fatihah · Opening Invocation',
  },
  {
    id: 'surah-ar-rum',
    arabic: 'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا',
    translation:
      '“And among His signs is that He created for you spouses from among yourselves so that you may find tranquillity in them.”',
    reference: 'Quran 30:21 (excerpt)',
  },
];

export const IslamicQuotes: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="islamic-quotes"
      className="relative pt-16 sm:pt-24 pb-0 bg-royal-burgundy text-[#FFF8EE] overflow-hidden"
    >
      <GoldenParticles count={18} />

      <GeometricMandalaWatermark
        color="#DFC38B"
        opacity={0.1}
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[380px] sm:w-[540px] h-[380px] sm:h-[540px]"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 sm:pb-24">
        <div className="flex justify-center mb-3">
          <CrescentMoonEmblem size={48} />
        </div>

        <SectionHeading
          eyebrow="Sacred Reflections"
          title="Words of Divine Grace"
          subtitle="Beginning a lifelong covenant of love, mercy, and serenity under Allah’s guidance."
          light
        />

        {/* Warm Ivory Embossed Invitation Paper Cards on Burgundy Ground */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 sm:gap-9 mt-8">
          {SACRED_VERSES.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.9,
                delay: prefersReducedMotion ? 0 : idx * 0.16,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative rounded-t-[46%_14%] rounded-b-3xl stationery-card text-[#40242A] px-6 pt-14 pb-10 sm:px-10 sm:pt-16 sm:pb-12 text-center flex flex-col justify-between overflow-hidden"
            >
              {/* Double Burgundy & Gold Arched Inner Border */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-t-[44%_13%] rounded-b-2xl border border-[#511E30]/25"
              />

              <FloralCornerBouquet
                position="bottom-left"
                className="absolute bottom-0 left-0 !w-20 !h-20 opacity-65"
              />
              <FloralCornerBouquet
                position="bottom-right"
                className="absolute bottom-0 right-0 !w-20 !h-20 opacity-65"
              />
              <CornerFiligree color="#C49A50" className="opacity-70" />

              {/* Calligraphy Reveal */}
              <motion.div
                initial={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, filter: 'blur(5px)', scale: 0.97 }
                }
                whileInView={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 1.1, delay: prefersReducedMotion ? 0 : 0.14 + idx * 0.15 }}
                className="relative z-10 my-auto"
              >
                <p
                  dir="rtl"
                  lang="ar"
                  className="arabic-calligraphy text-2xl sm:text-3xl leading-[2.15] text-[#511E30] drop-shadow-[0_1px_8px_rgba(196,154,80,0.25)] px-2"
                >
                  {item.arabic}
                </p>
              </motion.div>

              <div className="relative z-10">
                <RoyalDivider variant="gold" className="my-5 opacity-90" />
                <p className="font-serif text-lg sm:text-xl italic text-[#40242A] leading-relaxed">
                  {item.translation}
                </p>
                <p className="mt-3 font-royal text-[11px] tracking-[0.26em] uppercase text-[#682B40] font-semibold">
                  — {item.reference}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Cream Scalloped Edge Transition into Warm Ivory Scratch Card */}
      <ScallopedEdgeDivider fillTop="#511E30" fillBottom="#FFF7E8" strokeColor="#C49A50" />
    </section>
  );
};
