import React, { useEffect, useMemo, useState } from 'react';
import { weddingConfig } from './config/weddingConfig';
import { Preloader } from './components/Preloader';
import { InvitationEnvelopeReveal } from './components/InvitationEnvelopeReveal';
import { HeroInvitation } from './components/HeroInvitation';
import { IslamicQuotes } from './components/IslamicQuotes';
import { ScratchDateReveal } from './components/ScratchDateReveal';
import { LiveCountdown } from './components/LiveCountdown';
import { VenueLocation } from './components/VenueLocation';
import { RsvpSection } from './components/RsvpSection';
import { FinalBlessings } from './components/FinalBlessings';
import { FloatingMusicPlayer } from './components/FloatingMusicPlayer';
import { FlowerShowerSystem } from './components/ornaments/FlowerShowerSystem';
import { triggerFlowerShower } from './services/flowerShowerBus';

export const App: React.FC = () => {
  const [isLoadingAssets, setIsLoadingAssets] = useState(true);
  const [isInvitationOpened, setIsInvitationOpened] = useState(false);
  const [isHeroAwake, setIsHeroAwake] = useState(false);
  const [isGateMounted, setIsGateMounted] = useState(true);

  // Optional personalized guest greeting via ?guest=Name on WhatsApp links
  const guestName = useMemo(() => {
    if (typeof window === 'undefined') return null;
    const raw = new URLSearchParams(window.location.search).get('guest');
    return raw ? raw.trim().slice(0, 60) : null;
  }, []);

  // Preload primary hero couple image + web fonts cleanly without artificial delay
  useEffect(() => {
    let finished = false;
    const complete = () => {
      if (finished) return;
      finished = true;
      setIsLoadingAssets(false);
    };

    const img = new Image();
    img.src = weddingConfig.heroCoupleImage;

    const imageReady = new Promise<void>((resolve) => {
      img.onload = () => resolve();
      img.onerror = () => resolve();
    });

    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();

    Promise.all([imageReady, fontsReady]).then(() => {
      window.setTimeout(complete, 380);
    });

    const safetyTimeout = window.setTimeout(complete, 1800);
    return () => window.clearTimeout(safetyTimeout);
  }, []);

  // Lock body scroll while the full-screen InvitationEnvelopeReveal covers the viewport
  useEffect(() => {
    if (!isInvitationOpened) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isInvitationOpened]);

  const handleInvitationOpened = () => {
    setIsInvitationOpened(true);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleReplayOpening = () => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setIsInvitationOpened(false);
    setIsHeroAwake(false);
    setIsGateMounted(true);
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#FFF7E8] text-[#40242A]">
      {/* Asset Preloader */}
      <Preloader visible={isLoadingAssets} />

      {/* Section 1: Wrought-Iron & Floral Gate Entrance */}
      {isGateMounted && (
        <InvitationEnvelopeReveal
          isReady={!isLoadingAssets}
          onStartOpening={() => {
            setIsHeroAwake(true);
            triggerFlowerShower({ type: 'gate-open' });
          }}
          onOpened={handleInvitationOpened}
          onComplete={() => setIsGateMounted(false)}
          guestName={guestName}
        />
      )}

      {/* Global Smooth Flower, Petal & Golden Sparkle Canvas Overlay */}
      <FlowerShowerSystem active={isInvitationOpened} />

      {/* Main Wedding Invitation Storytelling Journey */}
      <main className="relative z-10">
        {/* Section 2: Sunset Couple Hero Invitation */}
        <HeroInvitation isRevealed={isHeroAwake || isInvitationOpened} />

        {/* Section 3: Authentic Islamic Quotes (Royal Burgundy Chapter) */}
        <IslamicQuotes />

        {/* Section 4: Interactive Scratch-Card Date Reveal (Warm Ivory Chapter) */}
        <ScratchDateReveal />

        {/* Section 5: Live Asia/Kolkata Wedding Countdown (Royal Burgundy Chapter) */}
        <LiveCountdown />

        {/* Section 6: Wedding Venue & Google Maps Location (Warm Ivory Chapter) */}
        <VenueLocation />

        {/* Section 7: Minimal RSVP Response (Warm Ivory Chapter) */}
        <RsvpSection guestName={guestName} />
      </main>

      {/* Final Blessings & Dua Footer (Royal Burgundy Chapter) */}
      <FinalBlessings onReplayOpening={handleReplayOpening} />

      {/* Floating Background Music Player with Visualizer */}
      <FloatingMusicPlayer visible={isInvitationOpened} />
    </div>
  );
};

export default App;
