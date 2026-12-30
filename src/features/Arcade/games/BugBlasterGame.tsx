import React, { useEffect, useRef, useState } from 'react';
import type { MiniGameProps } from './TokenDashGame';

interface Bullet { x: number; y: number; vx: number; vy: number; }
interface Enemy { x: number; y: number; w: number; h: number; hp: number; maxHp: number; kind: 'bug' | 'loop' | 'boss'; vx: number; }
interface Powerup { x: number; y: number; kind: 'spread' | 'rapid' | 'shield'; }
interface Particle { x: number; y: number; vx: number; vy: number; life: number; color: string; }
interface Pop { x: number; y: number; text: string; color: string; life: number; }

const W = 420;
const H = 320;

export const BugBlasterGame: React.FC<MiniGameProps> = ({ onGameOver, sfx, bestScore, targetScore }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<'ready' | 'playing' | 'over'>('ready');
  const [hud, setHud] = useState({ score: 0, wave: 1, hp: 3, combo: 1, weapon: 'STD' });
  const phaseRef = useRef(phase);
  const sfxRef = useRef(sfx);
  const onOverRef = useRef(onGameOver);
  sfxRef.current = sfx;
  onOverRef.current = onGameOver;

  const keysRef = useRef<Record<string, boolean>>({});
  const dragXRef = useRef<number | null>(null);

  const gRef = useRef({
    px: W / 2,
    hp: 3,
    shield: 0,
    score: 0,
    wave: 1,
    combo: 1,
    bestCombo: 1,
    comboTimer: 0,
    fireTimer: 0,
    spreadTimer: 0,
    rapidTimer: 0,
    spawnTimer: 0.4,
    killedInWave: 0,
    bossActive: false,
    bullets: [] as Bullet[],
    eBullets: [] as Bullet[],
    enemies: [] as Enemy[],
    powerups: [] as Powerup[],
    particles: [] as Particle[],
    pops: [] as Pop[],
    shake: 0,
    stars: Array.from({ length: 28 }, (_, i) => ({ x: (i * 53) % W, y: (i * 97) % H, s: (i % 3) + 1 })),
  });

  const startGame = () => {
    const g = gRef.current;
    g.px = W / 2;
    g.hp = 3;
    g.shield = 0;
    g.score = 0;
    g.wave = 1;
    g.combo = 1;
    g.bestCombo = 1;
    g.comboTimer = 0;
    g.fireTimer = 0;
    g.spreadTimer = 0;
    g.rapidTimer = 0;
    g.spawnTimer = 0.25;
    g.killedInWave = 0;
    g.bossActive = false;
    g.bullets = [];
    g.eBullets = [];
    g.enemies = [];
    g.powerups = [];
    g.particles = [];
    g.pops = [];
    g.shake = 0;
    phaseRef.current = 'playing';
    setPhase('playing');
    setHud({ score: 0, wave: 1, hp: 3, combo: 1, weapon: 'STD' });
    sfxRef.current.powerup();
  };

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      keysRef.current[e.code] = true;
      if (['ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
      if ((e.code === 'Space' || e.code === 'Enter') && phaseRef.current !== 'playing') startGame();
    };
    const up = (e: KeyboardEvent) => { keysRef.current[e.code] = false; };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const burst = (x: number, y: number, color: string, n = 10) => {
      const g = gRef.current;
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2;
        const s = 50 + Math.random() * 140;
        g.particles.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 0.25 + Math.random() * 0.3, color });
      }
    };

    let raf = 0;
    let last = performance.now();
    let hudAcc = 0;

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const g = gRef.current;

      for (const st of g.stars) {
        st.y += st.s * 24 * dt;
        if (st.y > H) { st.y = 0; st.x = Math.random() * W; }
      }

      if (phaseRef.current === 'playing') {
        // Movement
        const move = (keysRef.current.ArrowRight || keysRef.current.KeyD ? 1 : 0) - (keysRef.current.ArrowLeft || keysRef.current.KeyA ? 1 : 0);
        if (move !== 0) {
          g.px += move * 265 * dt;
          dragXRef.current = null;
        } else if (dragXRef.current !== null) {
          g.px += (dragXRef.current - g.px) * Math.min(1, dt * 16);
        }
        g.px = Math.max(20, Math.min(W - 20, g.px));

        // Timers
        if (g.comboTimer > 0) {
          g.comboTimer -= dt;
          if (g.comboTimer <= 0) g.combo = Math.max(1, g.combo - 1);
        }
        if (g.spreadTimer > 0) g.spreadTimer -= dt;
        if (g.rapidTimer > 0) g.rapidTimer -= dt;
        if (g.shield > 0) g.shield -= dt;

        // Auto-fire
        g.fireTimer -= dt;
        if (g.fireTimer <= 0) {
          g.fireTimer = g.rapidTimer > 0 ? 0.1 : 0.18;
          if (g.spreadTimer > 0) {
            g.bullets.push({ x: g.px, y: H - 40, vx: 0, vy: -390 });
            g.bullets.push({ x: g.px - 6, y: H - 38, vx: -85, vy: -370 });
            g.bullets.push({ x: g.px + 6, y: H - 38, vx: 85, vy: -370 });
          } else {
            g.bullets.push({ x: g.px, y: H - 42, vx: 0, vy: -390 });
          }
          sfxRef.current.laser();
        }

        // Spawning
        g.spawnTimer -= dt;
        if (g.spawnTimer <= 0 && !g.bossActive) {
          if (g.killedInWave >= 8 + g.wave * 3) {
            g.bossActive = true;
            const bhp = 16 + g.wave * 8;
            g.enemies.push({ x: W / 2 - 28, y: -40, w: 56, h: 30, hp: bhp, maxHp: bhp, kind: 'boss', vx: 68 + g.wave * 10 });
            g.pops.push({ x: W / 2 - 54, y: 80, text: `SEGFAULT BOSS W${g.wave}!`, color: '#fde047', life: 1.4 });
          } else {
            const isLoop = Math.random() < 0.35;
            g.enemies.push({
              x: 24 + Math.random() * (W - 68),
              y: -24,
              w: isLoop ? 26 : 22,
              h: 18,
              hp: isLoop ? 2 : 1,
              maxHp: isLoop ? 2 : 1,
              kind: isLoop ? 'loop' : 'bug',
              vx: (Math.random() > 0.5 ? 1 : -1) * (35 + g.wave * 8),
            });
            g.spawnTimer = Math.max(0.32, 0.92 - g.wave * 0.08);
          }
        }

        // Move bullets
        for (const b of g.bullets) { b.x += b.vx * dt; b.y += b.vy * dt; }
        g.bullets = g.bullets.filter((b) => b.y > -16 && b.x > -10 && b.x < W + 10);

        for (const eb of g.eBullets) { eb.x += eb.vx * dt; eb.y += eb.vy * dt; }
        g.eBullets = g.eBullets.filter((b) => b.y < H + 16);

        // Enemies update & collision
        for (const e of g.enemies) {
          if (e.kind === 'boss') {
            e.y = Math.min(48, e.y + 40 * dt);
            e.x += e.vx * dt;
            if (e.x < 12 || e.x + e.w > W - 12) e.vx *= -1;
            if (Math.random() < dt * (1.2 + g.wave * 0.25)) {
              g.eBullets.push({ x: e.x + e.w / 2, y: e.y + e.h, vx: (Math.random() - 0.5) * 90, vy: 165 });
            }
          } else {
            e.y += (58 + g.wave * 9) * dt;
            e.x += e.vx * dt;
            if (e.x < 8 || e.x + e.w > W - 8) e.vx *= -1;
            if (Math.random() < dt * 0.25) {
              g.eBullets.push({ x: e.x + e.w / 2, y: e.y + e.h, vx: 0, vy: 145 + g.wave * 10 });
            }
          }

          // Hit by player bullets
          for (let i = g.bullets.length - 1; i >= 0; i--) {
            const b = g.bullets[i];
            if (b.x > e.x && b.x < e.x + e.w && b.y > e.y && b.y < e.y + e.h) {
              g.bullets.splice(i, 1);
              e.hp -= 1;
              burst(b.x, b.y, '#fde047', 4);
              if (e.hp <= 0) {
                g.combo = Math.min(10, g.combo + 1);
                g.bestCombo = Math.max(g.bestCombo, g.combo);
                g.comboTimer = 2.4;
                const basePts = e.kind === 'boss' ? 400 : e.kind === 'loop' ? 90 : 50;
                const pts = basePts * g.combo;
                g.score += pts;
                g.shake = e.kind === 'boss' ? 10 : 3;
                burst(e.x + e.w / 2, e.y + e.h / 2, e.kind === 'boss' ? '#a855f7' : '#ef4444', e.kind === 'boss' ? 28 : 11);
                g.pops.push({ x: e.x, y: e.y, text: `+${pts}`, color: e.kind === 'boss' ? '#fde047' : '#34d399', life: 0.7 });
                sfxRef.current.boom();

                if (e.kind === 'boss') {
                  g.bossActive = false;
                  g.wave += 1;
                  g.killedInWave = 0;
                  g.spawnTimer = 0.8;
                  g.powerups.push({ x: e.x + e.w / 2, y: e.y + e.h / 2, kind: 'spread' });
                  sfxRef.current.fanfare();
                } else {
                  g.killedInWave += 1;
                  if (Math.random() < 0.14) {
                    const r = Math.random();
                    g.powerups.push({ x: e.x + e.w / 2, y: e.y, kind: r < 0.4 ? 'spread' : r < 0.8 ? 'rapid' : 'shield' });
                  }
                }
                break;
              }
            }
          }

          // Crash into player or bottom
          if (e.hp > 0 && e.y + e.h > H - 40 && e.y < H - 14 && Math.abs(e.x + e.w / 2 - g.px) < 22) {
            e.hp = 0;
            if (g.shield <= 0) {
              g.hp -= 1;
              g.combo = 1;
              g.shake = 9;
              burst(g.px, H - 28, '#f43f5e', 16);
              sfxRef.current.bad();
            } else {
              burst(g.px, H - 28, '#38bdf8', 10);
              sfxRef.current.nearMiss();
            }
          }
        }
        g.enemies = g.enemies.filter((e) => e.hp > 0 && e.y < H + 30);

        // Enemy bullets hit player
        for (let i = g.eBullets.length - 1; i >= 0; i--) {
          const eb = g.eBullets[i];
          if (Math.abs(eb.x - g.px) < 13 && eb.y > H - 40 && eb.y < H - 16) {
            g.eBullets.splice(i, 1);
            if (g.shield <= 0) {
              g.hp -= 1;
              g.combo = 1;
              g.shake = 9;
              burst(g.px, H - 28, '#f43f5e', 14);
              sfxRef.current.bad();
            } else {
              burst(eb.x, eb.y, '#38bdf8', 8);
            }
          }
        }

        // Powerups
        for (const p of g.powerups) {
          p.y += 78 * dt;
          if (Math.abs(p.x - g.px) < 20 && Math.abs(p.y - (H - 28)) < 22) {
            p.y = H + 50;
            if (p.kind === 'spread') g.spreadTimer = 7;
            else if (p.kind === 'rapid') g.rapidTimer = 7;
            else g.shield = 6;
            g.score += 100;
            g.pops.push({ x: g.px - 20, y: H - 52, text: p.kind.toUpperCase() + '!', color: '#38bdf8', life: 0.9 });
            sfxRef.current.powerup();
          }
        }
        g.powerups = g.powerups.filter((p) => p.y < H + 20);

        if (g.hp <= 0) {
          phaseRef.current = 'over';
          setPhase('over');
          sfxRef.current.gameover();
          setHud({ score: g.score, wave: g.wave, hp: 0, combo: g.combo, weapon: 'STD' });
          onOverRef.current(g.score, g.bestCombo);
        }
      }

      for (const p of g.particles) { p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt; }
      g.particles = g.particles.filter((p) => p.life > 0);
      for (const p of g.pops) { p.y -= 28 * dt; p.life -= dt; }
      g.pops = g.pops.filter((p) => p.life > 0);
      if (g.shake > 0) g.shake = Math.max(0, g.shake - dt * 28);

      // Draw
      ctx.save();
      if (g.shake > 0) ctx.translate((Math.random() - 0.5) * g.shake, (Math.random() - 0.5) * g.shake);
      ctx.fillStyle = '#080713';
      ctx.fillRect(0, 0, W, H);
      for (const st of g.stars) {
        ctx.fillStyle = st.s === 3 ? '#f59e0b' : st.s === 2 ? '#64748b' : '#334155';
        ctx.fillRect(Math.floor(st.x), Math.floor(st.y), st.s, st.s);
      }

      // Enemies
      for (const e of g.enemies) {
        const ex = Math.floor(e.x), ey = Math.floor(e.y);
        if (e.kind === 'boss') {
          ctx.fillStyle = '#a855f7';
          ctx.fillRect(ex, ey, e.w, e.h);
          ctx.fillStyle = '#581c87';
          ctx.fillRect(ex + 4, ey + 4, e.w - 8, e.h - 8);
          ctx.fillStyle = '#fde047';
          ctx.fillRect(ex + 10, ey + 10, 8, 6);
          ctx.fillRect(ex + e.w - 18, ey + 10, 8, 6);
          ctx.fillStyle = '#1f2937';
          ctx.fillRect(ex, ey - 7, e.w, 4);
          ctx.fillStyle = '#f43f5e';
          ctx.fillRect(ex, ey - 7, Math.floor((e.hp / e.maxHp) * e.w), 4);
        } else {
          ctx.fillStyle = e.kind === 'loop' ? '#f97316' : '#ef4444';
          ctx.fillRect(ex, ey, e.w, e.h);
          ctx.fillStyle = '#fde047';
          ctx.fillRect(ex + 4, ey + 6, 4, 4);
          ctx.fillRect(ex + e.w - 8, ey + 6, 4, 4);
          ctx.fillStyle = '#090d13';
          ctx.fillRect(ex + 6, ey + 13, e.w - 12, 2);
        }
      }

      // Powerups
      for (const p of g.powerups) {
        ctx.fillStyle = p.kind === 'spread' ? '#f59e0b' : p.kind === 'rapid' ? '#34d399' : '#38bdf8';
        ctx.fillRect(Math.floor(p.x - 8), Math.floor(p.y - 8), 16, 16);
        ctx.fillStyle = '#090d13';
        ctx.font = 'bold 10px "JetBrains Mono", monospace';
        ctx.fillText(p.kind === 'spread' ? 'S' : p.kind === 'rapid' ? 'R' : '+', p.x - 3, p.y + 4);
      }

      // Bullets
      ctx.fillStyle = '#34d399';
      for (const b of g.bullets) ctx.fillRect(Math.floor(b.x - 2), Math.floor(b.y - 6), 4, 12);
      ctx.fillStyle = '#fb7185';
      for (const b of g.eBullets) ctx.fillRect(Math.floor(b.x - 3), Math.floor(b.y - 3), 6, 6);

      // Player ship
      const px = Math.floor(g.px);
      if (g.shield > 0) {
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.strokeRect(px - 18, H - 46, 36, 32);
      }
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(px - 3, H - 42, 6, 6);
      ctx.fillStyle = '#34d399';
      ctx.fillRect(px - 10, H - 36, 20, 10);
      ctx.fillStyle = '#059669';
      ctx.fillRect(px - 16, H - 28, 32, 6);
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(px - 4, H - 22, 8, 5);

      for (const p of g.particles) {
        ctx.globalAlpha = Math.max(0, p.life * 2.2);
        ctx.fillStyle = p.color;
        ctx.fillRect(Math.floor(p.x), Math.floor(p.y), 4, 4);
      }
      ctx.globalAlpha = 1;
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      for (const p of g.pops) {
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.fillText(p.text, Math.floor(p.x), Math.floor(p.y));
      }
      ctx.globalAlpha = 1;
      ctx.restore();

      hudAcc += dt;
      if (hudAcc > 0.08 && phaseRef.current === 'playing') {
        hudAcc = 0;
        const weapon = g.spreadTimer > 0 ? 'SPREAD' : g.rapidTimer > 0 ? 'RAPID' : g.shield > 0 ? 'SHIELD' : 'STD';
        setHud({ score: g.score, wave: g.wave, hp: g.hp, combo: g.combo, weapon });
      }
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const updatePointerX = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    dragXRef.current = ((e.clientX - rect.left) / rect.width) * W;
  };

  return (
    <div className="mg-wrap">
      <div className="mg-hud">
        <span>SCORE <strong>{hud.score}</strong></span>
        <span>W<strong>{hud.wave}</strong></span>
        <span>HP <strong>{'♥'.repeat(Math.max(0, hud.hp)) || '0'}</strong></span>
        <span className={hud.combo >= 5 ? 'is-fever' : ''}>×<strong>{hud.combo}</strong></span>
        <span>PB <strong>{bestScore}</strong></span>
      </div>

      <div
        className="mg-stage"
        onPointerMove={(e) => { if (phaseRef.current === 'playing') updatePointerX(e); }}
        onPointerDown={(e) => { if (phaseRef.current === 'playing') updatePointerX(e); }}
      >
        <canvas ref={canvasRef} width={W} height={H} className="mg-canvas" />
        {phase !== 'playing' && (
          <div className="mg-overlay">
            {phase === 'ready' ? (
              <>
                <div className="mg-overlay__title" style={{ color: '#f59e0b' }}>BUG BLASTER</div>
                <p>Auto-fire laser shmup. Collect <strong>S/R/+</strong> upgrades &amp; shatter SEGFAULT bosses.</p>
                <span className="mg-target">Rival Bot Target: {targetScore}</span>
                <button type="button" className="mg-btn" onClick={startGame}>START WAVE 1</button>
              </>
            ) : (
              <>
                <div className="mg-overlay__title is-over">SYSTEM CRASH</div>
                <div className="mg-overlay__score">{hud.score}</div>
                <p>Wave {hud.wave} · Best Combo ×{gRef.current.bestCombo}</p>
                <button type="button" className="mg-btn" onClick={startGame}>INSTANT RETRY</button>
              </>
            )}
          </div>
        )}
      </div>
      <div className="mg-touch-hint">Move with Mouse / Drag / ← → · Weapon: {hud.weapon}</div>
    </div>
  );
};
