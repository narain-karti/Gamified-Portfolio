import { useState, useEffect, useCallback } from 'react';
import { MINI_GAMES, getRankForScore, type MiniGameId } from './arcadeData';

const STORAGE_KEY = 'narain_os_arcade_v1';
const UPDATE_EVENT = 'narain-arcade-updated';

export interface GameRecord {
  best: number;
  plays: number;
  bestCombo: number;
  totalEarned: number;
  lastScore: number;
  lastPlayedAt: string;
}

export interface RunHistoryEntry {
  id: string;
  gameId: MiniGameId;
  score: number;
  combo: number;
  isNewBest: boolean;
  beatBot: boolean;
  ts: number;
}

export interface ArcadeState {
  games: Record<MiniGameId, GameRecord>;
  lifetimePoints: number;
  totalRuns: number;
  globalBestCombo: number;
  hotStreak: number; // consecutive runs beating 50% of rival or PB
  bestHotStreak: number;
  dailyStreak: number;
  lastPlayDate: string | null;
  history: RunHistoryEntry[];
}

export interface BadgeDef {
  id: string;
  title: string;
  desc: string;
  color: string;
  unlocked: boolean;
}

function emptyRecord(): GameRecord {
  return {
    best: 0,
    plays: 0,
    bestCombo: 0,
    totalEarned: 0,
    lastScore: 0,
    lastPlayedAt: '',
  };
}

function defaultState(): ArcadeState {
  return {
    games: {
      'token-dash': emptyRecord(),
      'bug-blaster': emptyRecord(),
      'neural-snake': emptyRecord(),
      'stack-drop': emptyRecord(),
      'glitch-whack': emptyRecord(),
      'tensor-match': emptyRecord(),
    },
    lifetimePoints: 0,
    totalRuns: 0,
    globalBestCombo: 0,
    hotStreak: 0,
    bestHotStreak: 0,
    dailyStreak: 0,
    lastPlayDate: null,
    history: [],
  };
}

function todayKey(now = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function yesterdayKey(now = new Date()): string {
  const prev = new Date(now.getTime() - 86400000);
  return todayKey(prev);
}

export function loadArcadeState(): ArcadeState {
  if (typeof window === 'undefined') return defaultState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw) as Partial<ArcadeState>;
    const base = defaultState();
    if (parsed.games) {
      for (const g of MINI_GAMES) {
        if (parsed.games[g.id]) {
          base.games[g.id] = { ...emptyRecord(), ...parsed.games[g.id] };
        }
      }
    }
    return {
      ...base,
      lifetimePoints: Number(parsed.lifetimePoints) || 0,
      totalRuns: Number(parsed.totalRuns) || 0,
      globalBestCombo: Number(parsed.globalBestCombo) || 0,
      hotStreak: Number(parsed.hotStreak) || 0,
      bestHotStreak: Number(parsed.bestHotStreak) || 0,
      dailyStreak: Number(parsed.dailyStreak) || 0,
      lastPlayDate: typeof parsed.lastPlayDate === 'string' ? parsed.lastPlayDate : null,
      history: Array.isArray(parsed.history) ? parsed.history.slice(0, 12) : [],
    };
  } catch {
    return defaultState();
  }
}

function saveArcadeState(next: ArcadeState) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent(UPDATE_EVENT));
  } catch {
    // ignore quota errors
  }
}

export interface RunResult {
  isNewBest: boolean;
  previousBest: number;
  beatBot: boolean;
  justBeatBot: boolean;
  state: ArcadeState;
}

export function recordArcadeRun(gameId: MiniGameId, rawScore: number, combo = 1): RunResult {
  const score = Math.max(0, Math.round(rawScore));
  const cleanCombo = Math.max(1, Math.round(combo));
  const state = loadArcadeState();
  const prev = state.games[gameId] ?? emptyRecord();
  const meta = MINI_GAMES.find((g) => g.id === gameId);
  const target = meta?.targetScore ?? 500;

  const isNewBest = score > prev.best;
  const beatBot = score >= target;
  const justBeatBot = beatBot && prev.best < target;

  // Daily streak check
  const today = todayKey();
  const yest = yesterdayKey();
  if (state.lastPlayDate === today) {
    // already counted today
  } else if (state.lastPlayDate === yest) {
    state.dailyStreak = (state.dailyStreak || 0) + 1;
  } else {
    state.dailyStreak = 1;
  }
  state.lastPlayDate = today;

  // Hot streak increments when scoring a PB or hitting >= 40% of rival target
  const hotHit = isNewBest || score >= Math.round(target * 0.4);
  state.hotStreak = hotHit ? state.hotStreak + 1 : 0;
  state.bestHotStreak = Math.max(state.bestHotStreak, state.hotStreak);

  // Update per-game record
  state.games[gameId] = {
    best: Math.max(prev.best, score),
    plays: prev.plays + 1,
    bestCombo: Math.max(prev.bestCombo, cleanCombo),
    totalEarned: prev.totalEarned + score,
    lastScore: score,
    lastPlayedAt: new Date().toISOString(),
  };

  // Global stats
  state.lifetimePoints += score;
  state.totalRuns += 1;
  state.globalBestCombo = Math.max(state.globalBestCombo, cleanCombo);

  const entry: RunHistoryEntry = {
    id: `${gameId}-${Date.now()}`,
    gameId,
    score,
    combo: cleanCombo,
    isNewBest,
    beatBot,
    ts: Date.now(),
  };
  state.history = [entry, ...state.history].slice(0, 12);

  saveArcadeState(state);
  return {
    isNewBest,
    previousBest: prev.best,
    beatBot,
    justBeatBot,
    state,
  };
}

export function resetArcadeStats() {
  saveArcadeState(defaultState());
}

export function computeSummary(state: ArcadeState) {
  let overallBestScore = 0;
  let gamesPlayed = 0;
  let botsBeaten = 0;
  for (const g of MINI_GAMES) {
    const rec = state.games[g.id];
    overallBestScore += rec?.best ?? 0;
    if ((rec?.plays ?? 0) > 0) gamesPlayed++;
    if ((rec?.best ?? 0) >= g.targetScore) botsBeaten++;
  }

  const rank = getRankForScore(overallBestScore);

  const badges: BadgeDef[] = [
    { id: 'first-run', title: 'First Coin', desc: 'Complete any mini-game run', color: '#34d399', unlocked: state.totalRuns >= 1 },
    { id: 'genre-hopper', title: 'Genre Hopper', desc: 'Play 3 different mini-games', color: '#38bdf8', unlocked: gamesPlayed >= 3 },
    { id: 'completionist', title: 'Full Cabinet', desc: 'Play all 6 mini-games', color: '#fde047', unlocked: gamesPlayed >= 6 },
    { id: 'combo-5', title: 'Heat Check', desc: 'Reach a 5× combo in any game', color: '#fb923c', unlocked: state.globalBestCombo >= 5 },
    { id: 'combo-10', title: 'Fever State', desc: 'Reach a 10× combo in any game', color: '#f43f5e', unlocked: state.globalBestCombo >= 10 },
    { id: 'hot-3', title: 'On Fire', desc: 'Hit a 3-run hot streak', color: '#f59e0b', unlocked: state.bestHotStreak >= 3 },
    { id: 'bot-1', title: 'Bot Breaker', desc: 'Beat any rival bot score', color: '#a78bfa', unlocked: botsBeaten >= 1 },
    { id: 'bot-3', title: 'Apex Player', desc: 'Beat 3 rival bot scores', color: '#f59e0b', unlocked: botsBeaten >= 3 },
    { id: 'score-2k', title: '2K Club', desc: 'Reach 2,000 overall PB score', color: '#34d399', unlocked: overallBestScore >= 2000 },
    { id: 'score-5k', title: '5K Legend', desc: 'Reach 5,000 overall PB score', color: '#fde047', unlocked: overallBestScore >= 5000 },
    { id: 'stack-200', title: 'Skyline Dev', desc: 'Score 200+ in Stack Drop', color: '#c4b5fd', unlocked: state.games['stack-drop'].best >= 200 },
    { id: 'bug-1k', title: 'Zero Defects', desc: 'Score 1,000+ in Bug Blaster', color: '#fbbf24', unlocked: state.games['bug-blaster'].best >= 1000 },
  ];

  const unlockedBadges = badges.filter((b) => b.unlocked).length;

  return {
    overallBestScore,
    lifetimePoints: state.lifetimePoints,
    gamesPlayed,
    totalGames: MINI_GAMES.length,
    botsBeaten,
    rank,
    badges,
    unlockedBadges,
    dailyStreak: state.dailyStreak,
    hotStreak: state.hotStreak,
    bestHotStreak: state.bestHotStreak,
    globalBestCombo: state.globalBestCombo,
    totalRuns: state.totalRuns,
  };
}

export function useArcadeStats() {
  const [state, setState] = useState<ArcadeState>(() => loadArcadeState());

  useEffect(() => {
    const sync = () => setState(loadArcadeState());
    window.addEventListener(UPDATE_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(UPDATE_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const recordRun = useCallback((gameId: MiniGameId, score: number, combo = 1) => {
    const res = recordArcadeRun(gameId, score, combo);
    setState(res.state);
    return res;
  }, []);

  const reset = useCallback(() => {
    resetArcadeStats();
    setState(loadArcadeState());
  }, []);

  return {
    state,
    summary: computeSummary(state),
    recordRun,
    reset,
  };
}
