// ============================================
// AGENT DESIGNER - SYSTÈME DE SON ADAPTATIF
// ============================================

import { useRef, useCallback } from 'react';
import { type ThemeType } from '../themes';

// Synthèse sonore simple pour les effets
export const useSound = (enabled: boolean) => {
  const audioContextRef = useRef<AudioContext | null>(null);

  const getAudioContext = () => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    return audioContextRef.current;
  };

  const playTone = useCallback((frequency: number, duration: number, type: OscillatorType = 'sine', volume: number = 0.3) => {
    if (!enabled) return;
    
    try {
      const ctx = getAudioContext();
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.frequency.value = frequency;
      oscillator.type = type;
      
      gainNode.gain.setValueAtTime(volume, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

      oscillator.start(ctx.currentTime);
      oscillator.stop(ctx.currentTime + duration);
    } catch (e) {
      console.log('Audio not available');
    }
  }, [enabled]);

  const playClick = useCallback((theme: ThemeType) => {
    const sounds: Record<ThemeType, () => void> = {
      fire: () => playTone(800, 0.1, 'sawtooth', 0.2),
      ice: () => playTone(1200, 0.15, 'sine', 0.2),
      summer: () => playTone(600, 0.1, 'sine', 0.25),
      spring: () => playTone(1000, 0.12, 'triangle', 0.2),
      pokemon: () => playTone(880, 0.08, 'square', 0.2),
      dinosaur: () => playTone(200, 0.2, 'sawtooth', 0.3),
      neon: () => playTone(1500, 0.05, 'square', 0.15),
      magic: () => playTone(1400, 0.15, 'sine', 0.2),
    };
    sounds[theme]();
  }, [playTone]);

  const playComplete = useCallback((theme: ThemeType) => {
    const sounds: Record<ThemeType, () => void> = {
      fire: () => {
        playTone(400, 0.1, 'sawtooth', 0.3);
        setTimeout(() => playTone(600, 0.15, 'sawtooth', 0.3), 100);
        setTimeout(() => playTone(800, 0.2, 'sawtooth', 0.3), 200);
      },
      ice: () => {
        playTone(2000, 0.2, 'sine', 0.3);
        setTimeout(() => playTone(1500, 0.3, 'sine', 0.25), 100);
      },
      summer: () => {
        playTone(500, 0.15, 'sine', 0.3);
        setTimeout(() => playTone(700, 0.2, 'sine', 0.3), 150);
        setTimeout(() => playTone(900, 0.25, 'sine', 0.3), 300);
      },
      spring: () => {
        playTone(800, 0.1, 'triangle', 0.25);
        setTimeout(() => playTone(1000, 0.15, 'triangle', 0.25), 100);
        setTimeout(() => playTone(1200, 0.2, 'triangle', 0.25), 200);
      },
      pokemon: () => {
        playTone(900, 0.05, 'square', 0.3);
        setTimeout(() => playTone(1100, 0.05, 'square', 0.3), 50);
        setTimeout(() => playTone(1300, 0.1, 'square', 0.3), 100);
        setTimeout(() => playTone(1600, 0.2, 'square', 0.3), 150);
      },
      dinosaur: () => {
        playTone(150, 0.3, 'sawtooth', 0.4);
        setTimeout(() => playTone(100, 0.4, 'sawtooth', 0.4), 200);
      },
      neon: () => {
        playTone(2000, 0.05, 'square', 0.25);
        setTimeout(() => playTone(2500, 0.05, 'square', 0.25), 50);
        setTimeout(() => playTone(3000, 0.1, 'square', 0.25), 100);
      },
      magic: () => {
        playTone(600, 0.1, 'sine', 0.25);
        setTimeout(() => playTone(800, 0.1, 'sine', 0.25), 100);
        setTimeout(() => playTone(1000, 0.15, 'sine', 0.25), 200);
        setTimeout(() => playTone(1400, 0.3, 'sine', 0.25), 300);
      },
    };
    sounds[theme]();
  }, [playTone]);

  const playVictory = useCallback((theme: ThemeType) => {
    const sounds: Record<ThemeType, () => void> = {
      fire: () => {
        [400, 500, 600, 700, 800, 900, 1000].forEach((freq, i) => {
          setTimeout(() => playTone(freq, 0.15, 'sawtooth', 0.35), i * 80);
        });
      },
      ice: () => {
        [2000, 1800, 1600, 1400, 1200, 1000].forEach((freq, i) => {
          setTimeout(() => playTone(freq, 0.2, 'sine', 0.3), i * 100);
        });
      },
      summer: () => {
        [500, 600, 750, 900, 1100, 1300].forEach((freq, i) => {
          setTimeout(() => playTone(freq, 0.15, 'sine', 0.3), i * 100);
        });
      },
      spring: () => {
        [800, 1000, 1200, 1400, 1600, 1800, 2000].forEach((freq, i) => {
          setTimeout(() => playTone(freq, 0.12, 'triangle', 0.25), i * 80);
        });
      },
      pokemon: () => {
        [880, 1100, 1320, 1540, 1760, 1980, 2200].forEach((freq, i) => {
          setTimeout(() => playTone(freq, 0.08, 'square', 0.3), i * 60);
        });
      },
      dinosaur: () => {
        playTone(100, 0.5, 'sawtooth', 0.5);
        setTimeout(() => playTone(80, 0.6, 'sawtooth', 0.5), 300);
        setTimeout(() => playTone(60, 0.8, 'sawtooth', 0.5), 600);
      },
      neon: () => {
        [2000, 2200, 2400, 2600, 2800, 3000, 3200, 3400].forEach((freq, i) => {
          setTimeout(() => playTone(freq, 0.06, 'square', 0.25), i * 50);
        });
      },
      magic: () => {
        [523, 659, 784, 1047, 1319, 1568].forEach((freq, i) => {
          setTimeout(() => playTone(freq, 0.2, 'sine', 0.3), i * 120);
        });
      },
    };
    sounds[theme]();
  }, [playTone]);

  const playError = useCallback((theme: ThemeType) => {
    const sounds: Record<ThemeType, () => void> = {
      fire: () => playTone(150, 0.3, 'sawtooth', 0.3),
      ice: () => playTone(300, 0.4, 'sine', 0.25),
      summer: () => playTone(200, 0.3, 'sine', 0.25),
      spring: () => playTone(400, 0.3, 'triangle', 0.2),
      pokemon: () => playTone(200, 0.2, 'square', 0.3),
      dinosaur: () => playTone(80, 0.4, 'sawtooth', 0.35),
      neon: () => playTone(100, 0.2, 'square', 0.25),
      magic: () => playTone(300, 0.3, 'sine', 0.25),
    };
    sounds[theme]();
  }, [playTone]);

  const playHint = useCallback((theme: ThemeType) => {
    const sounds: Record<ThemeType, () => void> = {
      fire: () => {
        playTone(1000, 0.1, 'sine', 0.2);
        setTimeout(() => playTone(1200, 0.1, 'sine', 0.2), 100);
      },
      ice: () => {
        playTone(1500, 0.15, 'sine', 0.2);
        setTimeout(() => playTone(2000, 0.2, 'sine', 0.2), 150);
      },
      summer: () => {
        playTone(800, 0.1, 'sine', 0.25);
        setTimeout(() => playTone(1000, 0.15, 'sine', 0.25), 100);
      },
      spring: () => {
        playTone(1200, 0.1, 'triangle', 0.2);
        setTimeout(() => playTone(1400, 0.15, 'triangle', 0.2), 100);
      },
      pokemon: () => {
        playTone(1320, 0.08, 'square', 0.25);
        setTimeout(() => playTone(1760, 0.12, 'square', 0.25), 80);
      },
      dinosaur: () => {
        playTone(300, 0.15, 'sawtooth', 0.3);
        setTimeout(() => playTone(400, 0.2, 'sawtooth', 0.3), 150);
      },
      neon: () => {
        playTone(2500, 0.05, 'square', 0.2);
        setTimeout(() => playTone(3000, 0.08, 'square', 0.2), 50);
      },
      magic: () => {
        playTone(1000, 0.1, 'sine', 0.2);
        setTimeout(() => playTone(1400, 0.15, 'sine', 0.2), 100);
        setTimeout(() => playTone(1800, 0.2, 'sine', 0.2), 200);
      },
    };
    sounds[theme]();
  }, [playTone]);

  return {
    playClick,
    playComplete,
    playVictory,
    playError,
    playHint,
  };
};
