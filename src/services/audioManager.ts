import { weddingConfig } from '../config/weddingConfig';

export interface AudioState {
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  isLoaded: boolean;
  hasError: boolean;
  trackTitle: string;
  trackSubtitle: string;
}

type Listener = (state: AudioState) => void;

class WeddingAudioManager {
  private audio: HTMLAudioElement | null = null;
  private fadeFrame: number | null = null;
  private listeners = new Set<Listener>();
  private userDesiredPlay = false;

  private state: AudioState = {
    isPlaying: false,
    isMuted: false,
    volume: 0.75,
    isLoaded: false,
    hasError: false,
    trackTitle: weddingConfig.backgroundMusic.title,
    trackSubtitle: weddingConfig.backgroundMusic.subtitle,
  };

  constructor() {
    if (typeof window !== 'undefined') {
      this.initAudio();
      document.addEventListener('visibilitychange', this.handleVisibilityChange);
    }
  }

  private initAudio() {
    if (this.audio) return;

    const audio = new Audio(encodeURI(weddingConfig.backgroundMusic.src));
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0;

    audio.addEventListener('canplaythrough', () => {
      this.updateState({ isLoaded: true, hasError: false });
    });

    audio.addEventListener('loadedmetadata', () => {
      this.updateState({ isLoaded: true, hasError: false });
    });

    audio.addEventListener('play', () => {
      this.updateState({ isPlaying: true });
    });

    audio.addEventListener('pause', () => {
      this.updateState({ isPlaying: false });
    });

    audio.addEventListener('error', () => {
      this.updateState({ hasError: true, isPlaying: false });
    });

    this.audio = audio;
  }

  private handleVisibilityChange = () => {
    if (!this.audio) return;
    if (document.hidden) {
      if (this.state.isPlaying) {
        this.audio.pause();
      }
    } else if (this.userDesiredPlay && !this.state.hasError) {
      this.playWithFade(600);
    }
  };

  private updateState(partial: Partial<AudioState>) {
    this.state = { ...this.state, ...partial };
    this.listeners.forEach((listener) => listener(this.state));
  }

  private cancelFade() {
    if (this.fadeFrame !== null) {
      cancelAnimationFrame(this.fadeFrame);
      this.fadeFrame = null;
    }
  }

  private rampVolume(targetVolume: number, durationMs: number, onComplete?: () => void) {
    if (!this.audio) return;
    this.cancelFade();

    const startVolume = this.audio.volume;
    const clampedTarget = Math.max(0, Math.min(1, targetVolume));
    if (durationMs <= 0 || Math.abs(clampedTarget - startVolume) < 0.01) {
      this.audio.volume = clampedTarget;
      onComplete?.();
      return;
    }

    const startTime = performance.now();
    const step = (now: number) => {
      if (!this.audio) return;
      const progress = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      this.audio.volume = Math.max(0, Math.min(1, startVolume + (clampedTarget - startVolume) * eased));

      if (progress < 1) {
        this.fadeFrame = requestAnimationFrame(step);
      } else {
        this.fadeFrame = null;
        onComplete?.();
      }
    };

    this.fadeFrame = requestAnimationFrame(step);
  }

  public async playWithFade(durationMs = 1400): Promise<void> {
    this.initAudio();
    if (!this.audio || this.state.hasError) return;

    this.userDesiredPlay = true;
    const effectiveVolume = this.state.isMuted ? 0 : this.state.volume;

    try {
      if (this.audio.paused) {
        this.audio.volume = 0;
        await this.audio.play();
      }
      this.updateState({ isPlaying: true });
      this.rampVolume(effectiveVolume, durationMs);
    } catch {
      // Browser blocked playback before user gesture; wait cleanly for next click
      this.updateState({ isPlaying: false });
    }
  }

  public pauseWithFade(durationMs = 650): void {
    if (!this.audio) return;
    this.userDesiredPlay = false;

    if (this.audio.paused) {
      this.updateState({ isPlaying: false });
      return;
    }

    this.rampVolume(0, durationMs, () => {
      this.audio?.pause();
      this.updateState({ isPlaying: false });
    });
  }

  public togglePlay(): void {
    if (this.state.isPlaying) {
      this.pauseWithFade();
    } else {
      void this.playWithFade(900);
    }
  }

  public toggleMute(): void {
    if (!this.audio) return;
    const nextMuted = !this.state.isMuted;
    this.updateState({ isMuted: nextMuted });

    if (this.state.isPlaying) {
      this.rampVolume(nextMuted ? 0 : this.state.volume, 300);
    } else {
      this.audio.volume = nextMuted ? 0 : this.state.volume;
    }
  }

  public setVolume(nextVol: number): void {
    const clamped = Math.max(0, Math.min(1, nextVol));
    const shouldUnmute = clamped > 0 && this.state.isMuted;
    const nextMuted = clamped === 0 ? true : shouldUnmute ? false : this.state.isMuted;

    this.updateState({
      volume: clamped,
      isMuted: nextMuted,
    });

    if (this.audio && this.state.isPlaying) {
      this.cancelFade();
      this.audio.volume = nextMuted ? 0 : clamped;
    }
  }

  public getState(): AudioState {
    return this.state;
  }

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener(this.state);
    return () => {
      this.listeners.delete(listener);
    };
  }
}

// Export singleton instance so multiple audio instances can never be created
export const audioManager = new WeddingAudioManager();

