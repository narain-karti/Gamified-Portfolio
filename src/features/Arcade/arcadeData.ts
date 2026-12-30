export type MiniGameId =
  | 'token-dash'
  | 'bug-blaster'
  | 'neural-snake'
  | 'stack-drop'
  | 'glitch-whack'
  | 'tensor-match';

export interface MiniGameMeta {
  id: MiniGameId;
  title: string;
  genre: string;
  shortDesc: string;
  hook: string;
  controls: string;
  accent: string;
  accentBg: string;
  targetScore: number; // Rival benchmark ("Narain Bot")
  botName: string;
}

export const MINI_GAMES: MiniGameMeta[] = [
  {
    id: 'token-dash',
    title: 'TOKEN DASH',
    genre: 'Reflex Runner',
    shortDesc: 'Double-jump rate limits, chain API coins, and graze hazards for near-miss fever boosts.',
    hook: 'Near-miss sparks + 8× Fever',
    controls: 'Space / Tap to Jump · Double-Jump',
    accent: '#34d399',
    accentBg: 'rgba(16, 185, 129, 0.14)',
    targetScore: 1200,
    botName: 'K-Bot Runner',
  },
  {
    id: 'bug-blaster',
    title: 'BUG BLASTER',
    genre: 'Pixel Shmup',
    shortDesc: 'Blast waves of syntax bugs, snatch spread-shot upgrades, and shatter SEGFAULT bosses.',
    hook: 'Power-ups + Boss waves',
    controls: 'Arrows / Mouse / Drag · Auto-Fire',
    accent: '#f59e0b',
    accentBg: 'rgba(245, 158, 11, 0.14)',
    targetScore: 1800,
    botName: 'Debug Drone',
  },
  {
    id: 'neural-snake',
    title: 'NEURAL SNAKE',
    genre: 'Arcade Matrix',
    shortDesc: 'Grow a glowing tensor chain on a wrap grid. Race decaying Golden Epochs for huge multipliers.',
    hook: 'Portal wrap + Golden Epochs',
    controls: 'Arrows / WASD / Swipe / D-Pad',
    accent: '#38bdf8',
    accentBg: 'rgba(56, 189, 248, 0.14)',
    targetScore: 900,
    botName: 'Tensor Viper',
  },
  {
    id: 'stack-drop',
    title: 'STACK DROP',
    genre: 'Timing Stacker',
    shortDesc: 'Drop silicon GPU blades with pixel precision. Rising pentatonic chords reward perfect streaks.',
    hook: 'Musical perfects + Block grow',
    controls: 'Space / Click / Tap to Drop',
    accent: '#a78bfa',
    accentBg: 'rgba(167, 139, 250, 0.14)',
    targetScore: 600,
    botName: 'Rack Master',
  },
  {
    id: 'glitch-whack',
    title: 'GLITCH WHACK',
    genre: '30s Blitz',
    shortDesc: 'Hotfix live prod nodes in a frantic 30-second rack blitz. Chase 0-day jackpots, dodge DB bombs.',
    hook: '30s frenzy + +2s jackpots',
    controls: 'Tap / Click / Keys QWE ASD ZXC',
    accent: '#fb7185',
    accentBg: 'rgba(251, 113, 133, 0.14)',
    targetScore: 1400,
    botName: 'On-Call Hero',
  },
  {
    id: 'tensor-match',
    title: 'TENSOR 2048',
    genre: 'Merge Puzzle',
    shortDesc: 'Fuse pixel GPU chips from 2 up to AGI CORE (2048) with chain-merge multipliers and pop juice.',
    hook: 'Chain merges + Chip tiers',
    controls: 'Arrows / WASD / Swipe / D-Pad',
    accent: '#fde047',
    accentBg: 'rgba(253, 224, 71, 0.12)',
    targetScore: 2048,
    botName: 'Kernel Wizard',
  },
];

export const GAME_MAP: Record<MiniGameId, MiniGameMeta> = Object.fromEntries(
  MINI_GAMES.map((g) => [g.id, g])
) as Record<MiniGameId, MiniGameMeta>;

export interface ArcadeRank {
  name: string;
  minScore: number;
  color: string;
  tier: string;
}

export const ARCADE_RANKS: ArcadeRank[] = [
  { tier: 'I', name: 'Rookie Script', minScore: 0, color: '#94a3b8' },
  { tier: 'II', name: 'Pixel Hacker', minScore: 600, color: '#34d399' },
  { tier: 'III', name: 'Arcade Builder', minScore: 2000, color: '#38bdf8' },
  { tier: 'IV', name: 'Combo Engineer', minScore: 4500, color: '#a78bfa' },
  { tier: 'V', name: 'Silicon Ace', minScore: 8000, color: '#f59e0b' },
  { tier: 'VI', name: 'Mythic Architect', minScore: 14000, color: '#fde047' },
];

export function getRankForScore(totalBestScore: number): {
  current: ArcadeRank;
  next: ArcadeRank | null;
  progress: number;
} {
  let idx = 0;
  for (let i = 0; i < ARCADE_RANKS.length; i++) {
    if (totalBestScore >= ARCADE_RANKS[i].minScore) idx = i;
  }
  const current = ARCADE_RANKS[idx];
  const next = ARCADE_RANKS[idx + 1] ?? null;
  if (!next) return { current, next: null, progress: 1 };
  const span = next.minScore - current.minScore;
  const progress = Math.max(0, Math.min(1, (totalBestScore - current.minScore) / span));
  return { current, next, progress };
}
