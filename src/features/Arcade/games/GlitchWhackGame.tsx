import React, { useEffect, useRef, useState } from 'react';
import type { MiniGameProps } from './TokenDashGame';

type SlotKind = 'empty' | 'bug' | 'gold' | 'bomb';
interface Slot { kind: SlotKind; ttl: number; pop: number; }

const KEYS = ['Q', 'W', 'E', 'A', 'S', 'D', 'Z', 'X', 'C'];
const KEY_CODES = ['KeyQ', 'KeyW', 'KeyE', 'KeyA', 'KeyS', 'KeyD', 'KeyZ', 'KeyX', 'KeyC'];

export const GlitchWhackGame: React.FC<MiniGameProps> = ({ onGameOver, sfx, bestScore, targetScore }) => {
  const [phase, setPhase] = useState<'ready' | 'playing' | 'over'>('ready');
  const [slots, setSlots] = useState<Slot[]>(() => Array.from({ length: 9 }, () => ({ kind: 'empty', ttl: 0, pop: 0 })));
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [combo, setCombo] = useState(1);
  const [flash, setFlash] = useState<{ idx: number; text: string; color: string } | null>(null);
  const [shake, setShake] = useState(false);

  const stateRef = useRef({ score: 0, timeLeft: 30, combo: 1, bestCombo: 1, spawnAcc: 0 });
  const phaseRef = useRef(phase);
  const sfxRef = useRef(sfx);
  const onOverRef = useRef(onGameOver);
  sfxRef.current = sfx;
  onOverRef.current = onGameOver;

  const startGame = () => {
    stateRef.current = { score: 0, timeLeft: 30, combo: 1, bestCombo: 1, spawnAcc: 0 };
    setSlots(Array.from({ length: 9 }, () => ({ kind: 'empty', ttl: 0, pop: 0 })));
    setScore(0);
    setTimeLeft(30);
    setCombo(1);
    setFlash(null);
    phaseRef.current = 'playing';
    setPhase('playing');
    sfxRef.current.powerup();
  };

  const slotsRef = useRef(slots);
  slotsRef.current = slots;

  const whack = (idx: number) => {
    if (phaseRef.current !== 'playing') return;
    const slot = slotsRef.current[idx];
    if (!slot || slot.kind === 'empty') {
      stateRef.current.combo = 1;
      setCombo(1);
      return;
    }
    const st = stateRef.current;
    if (slot.kind === 'bug') {
      const pts = 60 * st.combo;
      st.score += pts;
      st.combo = Math.min(8, st.combo + 1);
      st.bestCombo = Math.max(st.bestCombo, st.combo);
      setScore(st.score);
      setCombo(st.combo);
      setFlash({ idx, text: `+${pts}`, color: '#34d399' });
      sfxRef.current.hit(st.combo - 1);
    } else if (slot.kind === 'gold') {
      const pts = 200 * st.combo;
      st.score += pts;
      st.timeLeft = Math.min(35, st.timeLeft + 2);
      st.combo = Math.min(8, st.combo + 2);
      st.bestCombo = Math.max(st.bestCombo, st.combo);
      setScore(st.score);
      setTimeLeft(Math.ceil(st.timeLeft));
      setCombo(st.combo);
      setFlash({ idx, text: `+${pts} +2s`, color: '#fde047' });
      sfxRef.current.fanfare();
    } else if (slot.kind === 'bomb') {
      st.score = Math.max(0, st.score - 120);
      st.combo = 1;
      setScore(st.score);
      setCombo(1);
      setShake(true);
      setTimeout(() => setShake(false), 260);
      setFlash({ idx, text: '-120', color: '#fb7185' });
      sfxRef.current.bad();
    }

    setSlots((prev) => {
      const next = [...prev];
      next[idx] = { kind: 'empty', ttl: 0, pop: 0 };
      return next;
    });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const idx = KEY_CODES.indexOf(e.code);
      if (idx !== -1 && phaseRef.current === 'playing') {
        e.preventDefault();
        whack(idx);
      } else if ((e.code === 'Space' || e.code === 'Enter') && phaseRef.current !== 'playing') {
        e.preventDefault();
        startGame();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (phase !== 'playing') return;
    const interval = window.setInterval(() => {
      const dt = 0.08;
      const st = stateRef.current;
      st.timeLeft -= dt;
      if (st.timeLeft <= 0) {
        st.timeLeft = 0;
        setTimeLeft(0);
        phaseRef.current = 'over';
        setPhase('over');
        sfxRef.current.gameover();
        onOverRef.current(st.score, st.bestCombo);
        return;
      }
      setTimeLeft(Math.ceil(st.timeLeft));

      setSlots((prev) => {
        const next = prev.map((s) =>
          s.kind === 'empty' ? s : s.ttl - dt <= 0 ? { kind: 'empty' as SlotKind, ttl: 0, pop: 0 } : { ...s, ttl: s.ttl - dt }
        );
        const activeCount = next.filter((s) => s.kind !== 'empty').length;
        st.spawnAcc += dt;
        const rate = st.timeLeft < 10 ? 0.34 : 0.48;
        if (st.spawnAcc >= rate && activeCount < 4) {
          st.spawnAcc = 0;
          const empties = next.map((s, i) => (s.kind === 'empty' ? i : -1)).filter((i) => i >= 0);
          if (empties.length > 0) {
            const pick = empties[Math.floor(Math.random() * empties.length)];
            const roll = Math.random();
            if (roll < 0.16) next[pick] = { kind: 'gold', ttl: 1.05, pop: Date.now() };
            else if (roll < 0.36) next[pick] = { kind: 'bomb', ttl: 1.45, pop: Date.now() };
            else next[pick] = { kind: 'bug', ttl: st.timeLeft < 10 ? 1.15 : 1.5, pop: Date.now() };
          }
        }
        return next;
      });
    }, 80);

    return () => window.clearInterval(interval);
  }, [phase]);

  return (
    <div className="mg-wrap">
      <div className="mg-hud">
        <span>SCORE <strong>{score}</strong></span>
        <span className={timeLeft <= 7 ? 'is-danger' : ''}>TIME <strong>{timeLeft}s</strong></span>
        <span className={combo >= 4 ? 'is-fever' : ''}>COMBO <strong>×{combo}</strong></span>
        <span>PB <strong>{bestScore}</strong></span>
      </div>

      <div className={`mg-stage mg-stage--rack ${shake ? 'is-shake' : ''}`}>
        <div className="mg-rack">
          {slots.map((s, i) => (
            <button
              key={i}
              type="button"
              className={`mg-rack__cell is-${s.kind}`}
              onPointerDown={(e) => {
                e.preventDefault();
                whack(i);
              }}
              aria-label={`Node ${KEYS[i]} ${s.kind}`}
            >
              <span className="mg-rack__key">{KEYS[i]}</span>
              {s.kind === 'bug' && <span className="mg-rack__sprite is-bug">BUG</span>}
              {s.kind === 'gold' && <span className="mg-rack__sprite is-gold">0DAY</span>}
              {s.kind === 'bomb' && <span className="mg-rack__sprite is-bomb">PROD!</span>}
              {flash?.idx === i && (
                <span className="mg-rack__flash" style={{ color: flash.color }}>{flash.text}</span>
              )}
            </button>
          ))}
        </div>

        {phase !== 'playing' && (
          <div className="mg-overlay">
            {phase === 'ready' ? (
              <>
                <div className="mg-overlay__title" style={{ color: '#fb7185' }}>GLITCH WHACK</div>
                <p>Smash green <strong>BUG</strong> nodes &amp; golden <strong>0DAY (+2s)</strong>. Never click red <strong>PROD!</strong></p>
                <span className="mg-target">Rival Bot Target: {targetScore}</span>
                <button type="button" className="mg-btn" onClick={startGame}>START 30s BLITZ</button>
              </>
            ) : (
              <>
                <div className="mg-overlay__title is-over">DEPLOY CLOSED</div>
                <div className="mg-overlay__score">{score}</div>
                <p>Best Combo ×{stateRef.current.bestCombo} · {score >= targetScore ? 'Rival Beaten!' : `Target: ${targetScore}`}</p>
                <button type="button" className="mg-btn" onClick={startGame}>BLITZ AGAIN</button>
              </>
            )}
          </div>
        )}
      </div>
      <div className="mg-touch-hint">Tap nodes rapidly or press QWE / ASD / ZXC</div>
    </div>
  );
};
