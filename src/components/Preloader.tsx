import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CrescentMoonEmblem } from './ornaments/IslamicOrnaments';

interface PreloaderProps {
  visible: boolean;
}

export const Preloader: React.FC<PreloaderProps> = ({ visible }) => {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="wedding-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-[#391421] px-6 text-center"
          role="status"
          aria-live="polite"
        >
          <div className="relative flex items-center justify-center mb-6">
            <div className="w-24 h-24 rounded-full border border-[#C49A50]/35 animate-spin-slow" />
            <div className="absolute inset-2 rounded-full border border-dashed border-[#DFC38B]/45" />
            <CrescentMoonEmblem size={46} className="absolute" />
          </div>

          <p
            dir="rtl"
            lang="ar"
            className="arabic-calligraphy text-2xl sm:text-3xl text-[#FFF8EE] mb-2"
          >
            بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
          </p>
          <p className="font-royal text-[11px] sm:text-xs tracking-[0.35em] uppercase text-[#DFC38B]">
            Preparing Your Royal Invitation
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
