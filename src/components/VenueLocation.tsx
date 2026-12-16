import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  MapPin,
  Navigation,
} from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import {
  CornerFiligree,
  FloralCornerBouquet,
  RoyalDivider,
  RoyalWaxSeal,
  ScallopedEdgeDivider,
  SectionHeading,
} from './ornaments/IslamicOrnaments';

/** Antique-Gold Turned Roller Bar with Burgundy & Champagne-Gold Silk Tassel */
const AntiqueGoldRoller: React.FC<{
  position: 'top' | 'bottom';
  showTassel?: boolean;
}> = ({ position, showTassel = false }) => {
  return (
    <div className="relative z-20 flex items-center justify-center w-full select-none" aria-hidden="true">
      {/* Left Turned Brass Lotus Finial */}
      <div className="flex items-center shrink-0">
        <div className="w-3 h-4 rounded-l-full bg-gradient-to-b from-[#FFF8EE] via-[#C49A50] to-[#9A7432] border border-[#9A7432]" />
        <div className="w-4 sm:w-5 h-8 sm:h-9 rounded-md bg-gradient-to-b from-[#FFF8EE] via-[#C49A50] to-[#7A5922] border border-[#9A7432] shadow-md" />
      </div>

      {/* Main Brushed Antique-Gold Cylindrical Roller */}
      <div
        className="relative flex-1 h-5 sm:h-6 rounded-sm border-y border-[#FFF8EE]/70 shadow-[0_8px_18px_rgba(57,20,33,0.32)]"
        style={{
          background:
            'linear-gradient(180deg, #8A6424 0%, #FFF8EE 28%, #DFC38B 56%, #9A7432 86%, #6B4B17 100%)',
        }}
      >
        <span className="absolute left-4 inset-y-0 w-1.5 bg-[#511E30]/75 border-x border-[#FFF8EE]/60" />
        <span className="absolute right-4 inset-y-0 w-1.5 bg-[#511E30]/75 border-x border-[#FFF8EE]/60" />
        {position === 'top' && (
          <div className="absolute inset-x-0 -bottom-2 h-2 bg-gradient-to-b from-[#6B4B17]/35 to-transparent pointer-events-none" />
        )}
        {position === 'bottom' && (
          <div className="absolute inset-x-0 -top-2 h-2 bg-gradient-to-t from-[#6B4B17]/35 to-transparent pointer-events-none" />
        )}
      </div>

      {/* Right Turned Brass Lotus Finial + Burgundy & Gold Silk Tassel */}
      <div className="relative flex items-center shrink-0">
        <div className="w-4 sm:w-5 h-8 sm:h-9 rounded-md bg-gradient-to-b from-[#FFF8EE] via-[#C49A50] to-[#7A5922] border border-[#9A7432] shadow-md" />
        <div className="w-3 h-4 rounded-r-full bg-gradient-to-b from-[#FFF8EE] via-[#C49A50] to-[#9A7432] border border-[#9A7432]" />

        {showTassel && (
          <div className="hidden sm:flex flex-col items-center absolute top-7 right-2.5 z-30 animate-lantern">
            <div className="w-[2px] h-7 bg-gradient-to-b from-[#FFF8EE] to-[#C49A50]" />
            <div className="w-4 h-3 rounded-t-full bg-gradient-to-b from-[#FFF8EE] to-[#9A7432] border border-[#7A5922]" />
            <svg viewBox="0 0 28 48" className="w-6 h-11 drop-shadow-md">
              <path d="M7 0 H21 L26 46 Q20 42 14 47 Q8 42 2 46 Z" fill="#511E30" />
              <path d="M10 0 H18 L20 45 Q14 43 8 45 Z" fill="#391421" />
              <line x1="14" y1="2" x2="14" y2="45" stroke="#DFC38B" strokeWidth="1.1" strokeOpacity="0.72" />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
};

export const VenueLocation: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [isUnrolled, setIsUnrolled] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);

  const fullAddressText = `${weddingConfig.venueName}, ${weddingConfig.venueAddress}`;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(fullAddressText);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2400);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section
      id="venue"
      className="relative pt-16 sm:pt-24 pb-0 bg-stationery-ivory overflow-hidden"
    >
      {/* Warm Golden Light Aura Behind the Royal Scroll */}
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? { opacity: 0.45 } : { opacity: 0, scale: 0.88 }}
        whileInView={{ opacity: 0.58, scale: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 1.35, ease: 'easeOut' }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] sm:w-[780px] h-[420px] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(223,195,139,0.7) 0%, rgba(196,154,80,0.2) 50%, transparent 75%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 pb-20 sm:pb-24">
        <SectionHeading
          eyebrow="Where We Gather"
          title="Wedding Venue & Location"
          subtitle="Unroll the parchment invitation scroll for directions to our celebration hall."
        />

        {/* Interactive Royal Parchment Scroll Assembly */}
        <div className="relative max-w-5xl mx-auto">
          <AntiqueGoldRoller position="top" showTassel />

          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={isUnrolled ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 1.05, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden mx-3 sm:mx-6"
          >
            <div className="relative parchment-scroll-surface px-4 py-8 sm:px-10 sm:py-11">
              <CornerFiligree color="#C49A50" className="opacity-70 z-10" />
              <FloralCornerBouquet
                position="top-left"
                className="hidden sm:block absolute top-1 left-1 opacity-75 z-10"
              />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-stretch">
                {/* Left Venue Details */}
                <div className="lg:col-span-6 flex flex-col justify-center text-center lg:text-left px-1 sm:px-2">
                  <div className="inline-flex items-center justify-center lg:justify-start mb-4">
                    <div className="relative flex items-center justify-center">
                      {!prefersReducedMotion && (
                        <motion.span
                          aria-hidden="true"
                          initial={{ scale: 0.9, opacity: 0.55 }}
                          animate={{ scale: [0.95, 1.45, 0.95], opacity: [0.55, 0, 0.55] }}
                          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                          className="pointer-events-none absolute inset-0 rounded-2xl border border-[#C49A50]/75"
                        />
                      )}
                      <div className="relative w-13 h-13 p-3 rounded-2xl bg-gradient-to-br from-[#511E30] to-[#391421] border border-[#C49A50]/80 flex items-center justify-center shadow-gold-glow">
                        <motion.div
                          animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
                          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                        >
                          <MapPin className="w-6 h-6 text-[#DFC38B]" />
                        </motion.div>
                      </div>
                    </div>
                  </div>

                  <p className="font-royal text-xs tracking-[0.3em] uppercase text-[#682B40] font-semibold mb-2">
                    Celebration Hall
                  </p>

                  <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-wide text-[#511E30] uppercase leading-snug">
                    {weddingConfig.venueName.toUpperCase()}
                  </h3>

                  <div className="my-4 flex justify-center lg:justify-start">
                    <RoyalDivider variant="gold" className="lg:-ml-6" />
                  </div>

                  <address className="not-italic font-serif text-xl sm:text-2xl text-[#40242A] leading-relaxed space-y-1">
                    <p>Sithanur, Mallamooppampatti,</p>
                    <p>Salem, Tamil Nadu, India.</p>
                  </address>

                  {/* Action Buttons: Exact Google Maps Destination + Copy Address */}
                  <div className="mt-7 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-3">
                    <a
                      href={weddingConfig.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full font-royal text-xs font-semibold tracking-[0.18em] uppercase text-[#FFF8EE] bg-gradient-to-r from-[#511E30] via-[#682B40] to-[#511E30] border border-[#C49A50]/80 shadow-md hover:shadow-gold-glow hover:scale-[1.02] active:scale-[0.98] transition-all"
                    >
                      <Navigation className="w-4 h-4 text-[#DFC38B]" />
                      <span>GET DIRECTIONS</span>
                    </a>

                    <a
                      href={weddingConfig.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full font-royal text-xs font-semibold tracking-[0.18em] uppercase text-[#511E30] bg-[#F8EEDC] hover:bg-[#DFC38B]/35 border border-[#511E30]/35 transition-all hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <ExternalLink className="w-4 h-4 text-[#511E30]" />
                      <span>OPEN GOOGLE MAPS</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => void handleCopyAddress()}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full font-royal text-xs font-semibold tracking-[0.18em] uppercase text-[#40242A] bg-[#FFF8EE] hover:bg-[#F8EEDC] border border-[#C49A50]/65 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                    >
                      {copiedAddress ? (
                        <>
                          <Check className="w-4 h-4 text-[#511E30]" />
                          <span>Address Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 text-[#9A7432]" />
                          <span>Copy Address</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Right Delicate Map Illustration Header + Interactive Google Maps Embed */}
                <div className="lg:col-span-6 flex flex-col">
                  <div className="relative flex-1 min-h-[290px] sm:min-h-[340px] rounded-2xl overflow-hidden border-2 border-[#C49A50]/70 shadow-inner bg-[#F8EEDC]">
                    <iframe
                      title="Google Map Location — Shri Saravanaa Kalyana Mahal, Salem"
                      src={weddingConfig.googleMapsEmbedUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="absolute inset-0 w-full h-full border-0"
                      allowFullScreen
                    />
                  </div>
                  <p className="mt-2.5 text-center font-sans text-xs text-[#40242A]/75 tracking-wide">
                    Shri Saravanaa Kalyana Mahal · Sithanur, Mallamooppampatti, Salem
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <AntiqueGoldRoller position="bottom" />

          {/* Interactive Wax-Seal Scroll Clasp Toggle */}
          <div className="mt-5 flex justify-center">
            <button
              type="button"
              onClick={() => setIsUnrolled((prev) => !prev)}
              aria-expanded={isUnrolled}
              className="group inline-flex items-center gap-2.5 pl-2 pr-5 py-1.5 rounded-full bg-[#FFF8EE] border border-[#C49A50]/70 shadow-md hover:shadow-gold-glow hover:bg-[#F8EEDC] transition-all cursor-pointer"
            >
              <RoyalWaxSeal size={30} monogram="AS" variant="burgundy" />
              <span className="font-royal text-[11px] tracking-[0.2em] uppercase text-[#511E30] font-semibold">
                {isUnrolled ? 'Roll Up Scroll' : 'Unroll Royal Scroll'}
              </span>
              {isUnrolled ? (
                <ChevronUp className="w-4 h-4 text-[#C49A50] group-hover:-translate-y-0.5 transition-transform" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[#C49A50] group-hover:translate-y-0.5 transition-transform" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Seamless Cream Transition into Minimal Ivory RSVP Section */}
      <ScallopedEdgeDivider fillTop="#FFF7E8" fillBottom="#EAE1CE" strokeColor="#C49A50" />
    </section>
  );
};
