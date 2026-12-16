import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Music, Pause } from 'lucide-react';
import { audioManager, AudioState } from '../services/audioManager';

interface FloatingMusicPlayerProps {
  visible: boolean;
}

export const FloatingMusicPlayer: React.FC<FloatingMusicPlayerProps> = ({ visible }) => {
  const [audioState, setAudioState] = useState<AudioState>(() => audioManager.getState());
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    return audioManager.subscribe(setAudioState);
  }, []);

  if (!visible || audioState.hasError) return null;

  const isPlaying = audioState.isPlaying;

  return (
    <div
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <div className="relative flex items-center justify-center">
        {/* Subtle Antique-Gold Ambient Pulse While Music Plays */}
        {isPlaying && !prefersReducedMotion && (
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0.35, scale: 1 }}
            animate={{ opacity: [0.35, 0.72, 0.35], scale: [1, 1.18, 1] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-0 rounded-full border border-[#DFC38B]/80 shadow-[0_0_18px_rgba(196,154,80,0.45)]"
          />
        )}

        {/* Single Compact Burgundy & Antique-Gold Circular Music Control */}
        <button
          type="button"
          onClick={() => audioManager.togglePlay()}
          aria-label={isPlaying ? 'Pause wedding background music' : 'Play wedding background music'}
          title={isPlaying ? 'Pause music' : 'Play music'}
          className="relative z-10 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-[#682B40] via-[#511E30] to-[#391421] text-[#FFF8EE] border-2 border-[#C49A50] shadow-[0_8px_24px_rgba(57,20,33,0.55),inset_0_1px_1px_rgba(223,195,139,0.45)] flex items-center justify-center hover:scale-105 active:scale-95 transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFC38B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#511E30] cursor-pointer"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-[3px] rounded-full border border-[#DFC38B]/40"
          />
          <AnimatePresence mode="wait" initial={false}>
            {isPlaying ? (
              <motion.span
                key="pause-icon"
                initial={{ opacity: 0, scale: 0.75 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.75 }}
                transition={{ duration: 0.16 }}
              >
                <Pause className="w-4 h-4 text-[#DFC38B] fill-[#DFC38B]" />
              </motion.span>
            ) : (
              <motion.span
                key="play-icon"
                initial={{ opacity: 0, scale: 0.75 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.75 }}
                transition={{ duration: 0.16 }}
              >
                <Music className="w-4 h-4 text-[#DFC38B]" />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </div>
  );
};
