import React, { useEffect, useRef, useState } from 'react';
import type { MiniGameProps } from './TokenDashGame';

interface Block { x: number; w: number; y: number; hue: number; }
interface Debri { x: number; y: number; w: number; h: number; vy: number; vx: number; color: string; }

const W = 380;
const H = 320;
const BH = 22;

export const StackDropGame: React.FC<MiniGameProps> = ({ onGameOver, sfx, bestScore, targetScore }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<'ready' | 'playing' | 'over'>('ready');
  const [hud, setHud] = useState({ score: 0, floors: 0, streak: 0 });
  const phaseRef = useRef(phase);
  const sfxRef = useRef(sfx);
  const onOverRef = useRef(onGameOver);
  sfxRef.current = sfx;
  onOverRef.current = onGameOver;

  const gRef = useRef({
    stack: [] as Block[],
    mover: { x: 20, w: 160, dir: 1, spd: 160 },
    debris: [] as Debri[],
    score: 0,
    floors: 0,
    streak: 0,
    bestStreak: 1,
    flash: 0,
    camY: 0,
    popText: '',
    popLife: 0,
  });

  const startGame = () => {
    const g = gRef.current;
    g.stack = [{ x: W / 2 - 85, w: 170, y: 0, hue: 255 }];
    g.mover = { x: 10, w: 170, dir: 1, spd: 155 };
    g.debris = [];
    g.score = 0;
    g.floors = 0;
    g.streak = 0;
    g.bestStreak = 1;
    g.flash = 0;
    g.camY = 0;
    g.popText = '';
    g.popLife = 0;
    phaseRef.current = 'playing';
    setPhase('playing');
    setHud({ score: 0, floors: 0, streak: 0 });
    sfxRef.current.jump();
  };

  const drop = () => {
    if (phaseRef.current !== 'playing') {
      startGame();
      return;
    }
    const g = gRef.current;
    const top = g.stack[g.stack.length - 1];
    const m = g.mover;
    const diff = m.x - top.x;
    const absDiff = Math.abs(diff);

    if (absDiff <= 6) {
      // PERFECT!
      g.streak += 1;
      g.bestStreak = Math.max(g.bestStreak, g.streak);
      let newW = top.w;
      if (g.streak >= 4 && newW < 185) newW = Math.min(185, newW + 10);
      const newX = top.x - (newW - top.w) / 2;
      g.stack.push({ x: newX, w: newW, y: g.stack.length, hue: (255 + g.stack.length * 14) % 360 });
      g.score += 20 + g.streak * 15;
      g.floors += 1;
      g.flash = 1;
      g.popText = g.streak >= 3 ? `PERFECT ×${g.streak}!` : 'PERFECT!';
      g.popLife = 0.9;
      sfxRef.current.perfect(g.streak - 1);
      m.w = newW;
    } else {
      const left = Math.max(top.x, m.x);
      const right = Math.min(top.x + top.w, m.x + m.w);
      const overlap = right - left;
      if (overlap <= 0) {
        // Missed completely
        g.debris.push({ x: m.x, y: g.stack.length * BH, w: m.w, h: BH, vy: 20, vx: m.dir * 40, color: '#ef4444' });
        phaseRef.current = 'over';
        setPhase('over');
        sfxRef.current.boom();
        sfxRef.current.gameover();
        onOverRef.current(g.score, g.bestStreak);
        return;
      }
      g.streak = 0;
      const cutW = m.w - overlap;
      const cutX = diff > 0 ? right : m.x;
      g.debris.push({
        x: cutX,
        y: g.stack.length * BH,
        w: cutW,
        h: BH,
        vy: -30,
        vx: diff > 0 ? 55 : -55,
        color: `hsl(${(255 + g.stack.length * 14) % 360}, 70%, 62%)`,
      });
      g.stack.push({ x: left, w: overlap, y: g.stack.length, hue: (255 + g.stack.length * 14) % 360 });
      g.score += 10;
      g.floors += 1;
      m.w = overlap;
      sfxRef.current.slice();
    }

    m.spd = Math.min(340, 155 + g.floors * 6.5);
    m.dir = g.floors % 2 === 0 ? 1 : -1;
    m.x = m.dir === 1 ? 0 : W - m.w;
    setHud({ score: g.score, floors: g.floors, streak: g.streak });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        drop();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let last = performance.now();

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const g = gRef.current;

      if (phaseRef.current === 'playing') {
        const m = g.mover;
        m.x += m.dir * m.spd * dt;
        if (m.x <= 0) { m.x = 0; m.dir = 1; }
        if (m.x + m.w >= W) { m.x = W - m.w; m.dir = -1; }
      }

      const targetCam = Math.max(0, (g.stack.length - 7) * BH);
      g.camY += (targetCam - g.camY) * Math.min(1, dt * 8);
      if (g.flash > 0) g.flash = Math.max(0, g.flash - dt * 3.2);
      if (g.popLife > 0) g.popLife = Math.max(0, g.popLife - dt);

      for (const d of g.debris) {
        d.x += d.vx * dt;
        d.y -= d.vy * dt;
        d.vy -= 480 * dt;
      }
      g.debris = g.debris.filter((d) => d.y > g.camY - 220);

      // Sky gradient shifts with height
      const grad = ctx.createLinearGradient(0, 0, 0, H);
      const skyHue = (250 + g.floors * 3) % 360;
      grad.addColorStop(0, `hsl(${skyHue}, 38%, 11%)`);
      grad.addColorStop(1, '#090d13');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      const baseY = H - 28 + g.camY;

      // Stack blocks
      for (const b of g.stack) {
        const by = baseY - (b.y + 1) * BH;
        if (by > H + 30 || by < -40) continue;
        ctx.fillStyle = `hsl(${b.hue}, 58%, 42%)`;
        ctx.fillRect(Math.floor(b.x), Math.floor(by), Math.floor(b.w), BH - 1);
        ctx.fillStyle = `hsl(${b.hue}, 80%, 72%)`;
        ctx.fillRect(Math.floor(b.x), Math.floor(by), Math.floor(b.w), 4);
      }

      // Active mover
      if (phaseRef.current === 'playing') {
        const my = baseY - (g.stack.length + 1) * BH;
        ctx.fillStyle = g.streak >= 2 ? '#f59e0b' : '#34d399';
        ctx.fillRect(Math.floor(g.mover.x), Math.floor(my), Math.floor(g.mover.w), BH - 1);
        ctx.fillStyle = g.streak >= 2 ? '#fef08a' : '#ecfdf5';
        ctx.fillRect(Math.floor(g.mover.x), Math.floor(my), Math.floor(g.mover.w), 4);
      }

      // Debris
      for (const d of g.debris) {
        const dy = baseY - d.y - BH;
        ctx.fillStyle = d.color;
        ctx.fillRect(Math.floor(d.x), Math.floor(dy), Math.floor(d.w), d.h - 1);
      }

      // Perfect flash edge
      if (g.flash > 0) {
        ctx.strokeStyle = `rgba(253, 224, 71, ${g.flash})`;
        ctx.lineWidth = 6;
        ctx.strokeRect(3, 3, W - 6, H - 6);
      }

      if (g.popLife > 0) {
        ctx.globalAlpha = Math.min(1, g.popLife * 1.6);
        ctx.font = 'bold 16px "Pixelify Sans", sans-serif';
        ctx.fillStyle = '#fde047';
        ctx.textAlign = 'center';
        ctx.fillText(g.popText, W / 2, 54);
        ctx.textAlign = 'left';
        ctx.globalAlpha = 1;
      }

      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="mg-wrap">
      <div className="mg-hud">
        <span>SCORE <strong>{hud.score}</strong></span>
        <span>FLOOR <strong>{hud.floors}</strong></span>
        <span className={hud.streak >= 2 ? 'is-fever' : ''}>STREAK <strong>×{hud.streak}</strong></span>
        <span>PB <strong>{bestScore}</strong></span>
      </div>

      <div
        className="mg-stage"
        onPointerDown={(e) => {
          e.preventDefault();
          drop();
        }}
        role="button"
        tabIndex={0}
        aria-label="Stack Drop canvas. Tap or press Space to drop block."
      >
        <canvas ref={canvasRef} width={W} height={H} className="mg-canvas" />
        {phase !== 'playing' && (
          <div className="mg-overlay">
            {phase === 'ready' ? (
              <>
                <div className="mg-overlay__title" style={{ color: '#a78bfa' }}>STACK DROP</div>
                <p>Drop silicon blades on beat. <strong>PERFECT</strong> streaks chime higher and widen your tower.</p>
                <span className="mg-target">Rival Bot Target: {targetScore}</span>
                <button type="button" className="mg-btn" onClick={(e) => { e.stopPropagation(); startGame(); }}>
                  TAP / SPACE TO DROP
                </button>
              </>
            ) : (
              <>
                <div className="mg-overlay__title is-over">TOWER TOPPLED</div>
                <div className="mg-overlay__score">{hud.score}</div>
                <p>{hud.floors} Floors · Best Streak ×{gRef.current.bestStreak}</p>
                <button type="button" className="mg-btn" onClick={(e) => { e.stopPropagation(); startGame(); }}>
                  STACK AGAIN
                </button>
              </>
            )}
          </div>
        )}
      </div>
      <div className="mg-touch-hint">Tap anywhere or press Space to lock each GPU blade</div>
    </div>
  );
};
