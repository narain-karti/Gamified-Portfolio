// Procedural Web Audio API chiptune SFX for ultra-responsive arcade dopamine feedback.
// Respects the app's mute/volume settings passed at call time.

let sharedCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtor) return null;
  if (!sharedCtx) sharedCtx = new AudioCtor();
  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

const PENTATONIC = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51, 1567.98];

interface ToneOpts {
  freq: number;
  endFreq?: number;
  duration: number;
  type?: OscillatorType;
  vol?: number;
  delay?: number;
}

function tone(opts: ToneOpts, masterVol = 0.5, muted = false) {
  if (muted || masterVol <= 0.01) return;
  const ctx = getCtx();
  if (!ctx) return;

  const t0 = ctx.currentTime + (opts.delay ?? 0);
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = opts.type ?? 'square';
  osc.frequency.setValueAtTime(opts.freq, t0);
  if (opts.endFreq) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, opts.endFreq), t0 + opts.duration);
  }
  const peak = Math.min(0.28, (opts.vol ?? 0.22) * masterVol);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.linearRampToValueAtTime(peak, t0 + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + opts.duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + opts.duration + 0.02);
}

export function createArcadeSfx(getConfig: () => { muted: boolean; volume: number }) {
  const play = (opts: ToneOpts) => {
    const { muted, volume } = getConfig();
    tone(opts, volume, muted);
  };

  return {
    jump: () => play({ freq: 260, endFreq: 560, duration: 0.11, type: 'square', vol: 0.16 }),
    doubleJump: () => play({ freq: 440, endFreq: 880, duration: 0.12, type: 'triangle', vol: 0.18 }),
    coin: (streak = 0) => {
      const f = PENTATONIC[Math.min(streak, PENTATONIC.length - 1)];
      play({ freq: f, duration: 0.07, type: 'square', vol: 0.15 });
      play({ freq: f * 1.5, duration: 0.09, type: 'square', vol: 0.13, delay: 0.05 });
    },
    nearMiss: () => {
      play({ freq: 720, endFreq: 1480, duration: 0.09, type: 'triangle', vol: 0.18 });
      play({ freq: 1120, duration: 0.07, type: 'square', vol: 0.1, delay: 0.04 });
    },
    laser: () => play({ freq: 920, endFreq: 260, duration: 0.07, type: 'square', vol: 0.1 }),
    boom: () => {
      play({ freq: 180, endFreq: 48, duration: 0.18, type: 'sawtooth', vol: 0.2 });
      play({ freq: 120, endFreq: 40, duration: 0.14, type: 'square', vol: 0.12, delay: 0.03 });
    },
    perfect: (streak = 0) => {
      const base = PENTATONIC[Math.min(streak, PENTATONIC.length - 1)];
      play({ freq: base, duration: 0.14, type: 'triangle', vol: 0.22 });
      play({ freq: base * 1.25, duration: 0.18, type: 'sine', vol: 0.16, delay: 0.03 });
    },
    slice: () => play({ freq: 340, endFreq: 220, duration: 0.07, type: 'square', vol: 0.13 }),
    hit: (combo = 0) => {
      const f = PENTATONIC[Math.min(combo, PENTATONIC.length - 1)];
      play({ freq: f, endFreq: f * 1.2, duration: 0.08, type: 'square', vol: 0.16 });
    },
    bad: () => {
      play({ freq: 180, endFreq: 95, duration: 0.22, type: 'sawtooth', vol: 0.22 });
    },
    merge: (tier = 1) => {
      const f = PENTATONIC[Math.min(Math.max(0, tier - 1), PENTATONIC.length - 1)];
      play({ freq: f, endFreq: f * 1.15, duration: 0.1, type: 'triangle', vol: 0.18 });
    },
    powerup: () => {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) =>
        play({ freq: f, duration: 0.08, type: 'square', vol: 0.15, delay: i * 0.05 })
      );
    },
    fanfare: () => {
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) =>
        play({ freq: f, duration: 0.16, type: 'triangle', vol: 0.2, delay: i * 0.07 })
      );
    },
    gameover: () => {
      [392, 349.23, 293.66, 220].forEach((f, i) =>
        play({ freq: f, duration: 0.13, type: 'sawtooth', vol: 0.16, delay: i * 0.08 })
      );
    },
  };
}
