import React, { useEffect, useRef, useState } from 'react';
import type { createArcadeSfx } from '../pixelSfx';

export interface MiniGameProps {
  onGameOver: (score: number, bestCombo: number) => void;
  sfx: ReturnType<typeof createArcadeSfx>;
  bestScore: number;
  targetScore: number;
}

interface Obstacle {
  x: number;
  y: number;
  w: number;
  h: number;
  kind: '429' | 'oom' | 'drone';
  grazed: boolean;
}

interface Coin {
  x: number;
  y: number;
  collected: boolean;
  phase: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
  size: number;
}

interface FloatText {
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
}

const W = 480;
const H = 260;
const GROUND = 212;

export const TokenDashGame: React.FC<MiniGameProps> = ({ onGameOver, sfx, bestScore, targetScore }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<'ready' | 'playing' | 'over'>('ready');
  const [hud, setHud] = useState({ score: 0, combo: 1, fever: 0, speed: 1 });
  const phaseRef = useRef(phase);
  const sfxRef = useRef(sfx);
  const onOverRef = useRef(onGameOver);
  sfxRef.current = sfx;
  onOverRef.current = onGameOver;

  const gameRef = useRef({
    py: GROUND,
    vy: 0,
    jumps: 0,
    coyote: 0,
    score: 0,
    dist: 0,
    speed: 225,
    combo: 1,
    bestCombo: 1,
    comboTimer: 0,
    fever: 0,
    obstacles: [] as Obstacle[],
    coins: [] as Coin[],
    particles: [] as Particle[],
    floats: [] as FloatText[],
    spawnTimer: 1.0,
    coinTimer: 0.7,
    shake: 0,
    hitstop: 0,
    runTick: 0,
    dead: false,
  });

  const spawnBurst = (x: number, y: number, color: string, count = 10, spd = 120) => {
    const g = gameRef.current;
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const v = (0.4 + Math.random() * 0.9) * spd;
      g.particles.push({
        x,
        y,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v - 40,
        life: 0.3 + Math.random() * 0.35,
        color,
        size: Math.random() > 0.5 ? 4 : 3,
      });
    }
  };

  const startGame = () => {
    const g = gameRef.current;
    g.py = GROUND;
    g.vy = 0;
    g.jumps = 0;
    g.coyote = 0;
    g.score = 0;
    g.dist = 0;
    g.speed = 230;
    g.combo = 1;
    g.bestCombo = 1;
    g.comboTimer = 0;
    g.fever = 0;
    g.obstacles = [];
    g.coins = [];
    g.particles = [];
    g.floats = [];
    g.spawnTimer = 0.85;
    g.coinTimer = 0.5;
    g.shake = 0;
    g.hitstop = 0;
    g.dead = false;
    phaseRef.current = 'playing';
    setPhase('playing');
    setHud({ score: 0, combo: 1, fever: 0, speed: 1 });
    sfxRef.current.jump();
  };

  const doJump = () => {
    if (phaseRef.current !== 'playing') {
      startGame();
      return;
    }
    const g = gameRef.current;
    if (g.py >= GROUND - 1 || g.coyote > 0) {
      g.vy = -410;
      g.jumps = 1;
      g.coyote = 0;
      spawnBurst(76, GROUND, '#34d399', 6, 90);
      sfxRef.current.jump();
    } else if (g.jumps < 2) {
      g.vy = -370;
      g.jumps = 2;
      spawnBurst(76, g.py, '#fde047', 10, 125);
      sfxRef.current.doubleJump();
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (['Space', 'ArrowUp', 'KeyW'].includes(e.code)) {
        e.preventDefault();
        doJump();
      } else if (e.code === 'Enter' && phaseRef.current !== 'playing') {
        e.preventDefault();
        startGame();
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
    let hudAcc = 0;

    const loop = (now: number) => {
      const rawDt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const g = gameRef.current;

      if (phaseRef.current === 'playing' && !g.dead) {
        if (g.hitstop > 0) {
          g.hitstop -= rawDt;
        } else {
          const dt = rawDt;
          g.dist += g.speed * dt;
          g.speed = Math.min(440, 230 + g.dist * 0.025);
          g.score += (g.speed * dt * 0.065) * g.combo;
          g.runTick += dt * (g.speed / 160);

          if (g.comboTimer > 0) {
            g.comboTimer -= dt;
            if (g.comboTimer <= 0 && g.combo > 1) g.combo = Math.max(1, g.combo - 1);
          }
          if (g.fever > 0) g.fever = Math.max(0, g.fever - dt * 10);

          // Physics + coyote time
          const wasGround = g.py >= GROUND - 1;
          g.vy += 1180 * dt;
          g.py += g.vy * dt;
          if (g.py >= GROUND) {
            g.py = GROUND;
            g.vy = 0;
            g.jumps = 0;
            g.coyote = 0.09;
          } else if (wasGround) {
            g.coyote = 0.09;
          } else {
            g.coyote = Math.max(0, g.coyote - dt);
          }

          // Spawners
          g.spawnTimer -= dt;
          if (g.spawnTimer <= 0) {
            const roll = Math.random();
            if (roll < 0.25 && g.dist > 300) {
              g.obstacles.push({ x: W + 20, y: GROUND - 58, w: 28, h: 18, kind: 'drone', grazed: false });
            } else if (roll < 0.55) {
              g.obstacles.push({ x: W + 20, y: GROUND - 38, w: 22, h: 38, kind: 'oom', grazed: false });
            } else {
              g.obstacles.push({ x: W + 20, y: GROUND - 26, w: 24, h: 26, kind: '429', grazed: false });
            }
            const gapBase = Math.max(0.72, 1.38 - (g.speed - 230) / 360);
            g.spawnTimer = gapBase + Math.random() * 0.45;
          }

          g.coinTimer -= dt;
          if (g.coinTimer <= 0) {
            const arcY = Math.random() > 0.45 ? GROUND - 78 : GROUND - 42;
            for (let i = 0; i < 3; i++) {
              g.coins.push({ x: W + 20 + i * 26, y: arcY - (i === 1 ? 14 : 0), collected: false, phase: i * 0.7 });
            }
            g.coinTimer = 1.65 + Math.random() * 1.1;
          }

          // Player hitbox (forgiving inner box)
          const px = 68;
          const py = g.py - 28;
          const pw = 18;
          const ph = 26;

          // Update coins
          for (const c of g.coins) {
            c.x -= g.speed * dt;
            c.phase += dt * 7;
            if (!c.collected && Math.abs(c.x - (px + pw / 2)) < 18 && Math.abs(c.y - (py + ph / 2)) < 20) {
              c.collected = true;
              g.combo = Math.min(8, g.combo + 1);
              g.bestCombo = Math.max(g.bestCombo, g.combo);
              g.comboTimer = 2.6;
              g.fever = Math.min(100, g.fever + 16);
              const pts = 25 * g.combo;
              g.score += pts;
              g.floats.push({ x: c.x, y: c.y - 8, text: `+${pts}`, color: '#fde047', life: 0.65 });
              spawnBurst(c.x, c.y, '#fde047', 7, 100);
              sfxRef.current.coin(g.combo - 1);
            }
          }
          g.coins = g.coins.filter((c) => !c.collected && c.x > -24);

          // Update obstacles & near-miss dopamine
          for (const o of g.obstacles) {
            o.x -= g.speed * dt;
            const hit = px < o.x + o.w - 3 && px + pw > o.x + 3 && py < o.y + o.h - 2 && py + ph > o.y + 3;
            if (hit) {
              g.dead = true;
              g.shake = 12;
              phaseRef.current = 'over';
              setPhase('over');
              spawnBurst(px + pw / 2, py + ph / 2, '#ef4444', 24, 180);
              sfxRef.current.boom();
              sfxRef.current.gameover();
              const finalScore = Math.round(g.score);
              setHud({ score: finalScore, combo: g.combo, fever: Math.round(g.fever), speed: +(g.speed / 230).toFixed(1) });
              onOverRef.current(finalScore, g.bestCombo);
              break;
            }
            if (!o.grazed && o.x + o.w < px) {
              const verticalClose = Math.abs((py + ph) - o.y) < 38 || Math.abs(py - (o.y + o.h)) < 38;
              if (verticalClose) {
                o.grazed = true;
                const bonus = 50 * g.combo;
                g.score += bonus;
                g.comboTimer = 2.6;
                g.hitstop = 0.03;
                g.shake = 3;
                g.floats.push({ x: px + 10, y: py - 14, text: `CLOSE! +${bonus}`, color: '#6ee7b7', life: 0.75 });
                spawnBurst(px + pw, py + ph, '#6ee7b7', 8, 130);
                sfxRef.current.nearMiss();
              }
            }
          }
          g.obstacles = g.obstacles.filter((o) => o.x > -48);
        }
      }

      // Particles & floats
      for (const p of g.particles) {
        p.x += p.vx * rawDt;
        p.y += p.vy * rawDt;
        p.vy += 320 * rawDt;
        p.life -= rawDt;
      }
      g.particles = g.particles.filter((p) => p.life > 0);
      for (const f of g.floats) {
        f.y -= 36 * rawDt;
        f.life -= rawDt;
      }
      g.floats = g.floats.filter((f) => f.life > 0);
      if (g.shake > 0) g.shake = Math.max(0, g.shake - rawDt * 28);

      // Draw
      ctx.save();
      if (g.shake > 0) {
        ctx.translate((Math.random() - 0.5) * g.shake, (Math.random() - 0.5) * g.shake);
      }

      // Sky & fever glow
      const isFever = g.combo >= 4;
      ctx.fillStyle = isFever ? '#0b1824' : '#071117';
      ctx.fillRect(0, 0, W, H);

      // Parallax speedlines
      ctx.fillStyle = isFever ? 'rgba(253, 224, 71, 0.16)' : 'rgba(52, 211, 153, 0.12)';
      for (let i = 0; i < 10; i++) {
        const lx = W - (((g.dist * 0.45) + i * 74) % (W + 80));
        const ly = 24 + (i * 19) % 145;
        ctx.fillRect(Math.floor(lx), ly, isFever ? 42 : 24, 2);
      }

      // Distant city silhouette
      ctx.fillStyle = '#0d1d26';
      for (let i = 0; i < 14; i++) {
        const bx = W - (((g.dist * 0.18) + i * 52) % (W + 60));
        const bh = 32 + ((i * 29) % 56);
        ctx.fillRect(Math.floor(bx), GROUND - bh, 34, bh);
      }

      // Ground
      ctx.fillStyle = '#0f292e';
      ctx.fillRect(0, GROUND, W, H - GROUND);
      ctx.fillStyle = isFever ? '#fde047' : '#34d399';
      ctx.fillRect(0, GROUND, W, 3);
      ctx.fillStyle = 'rgba(52,211,153,0.18)';
      for (let i = 0; i < 16; i++) {
        const gx = W - ((g.dist + i * 38) % (W + 38));
        ctx.fillRect(Math.floor(gx), GROUND + 12, 16, 3);
      }

      // Coins
      for (const c of g.coins) {
        const bob = Math.sin(c.phase) * 3;
        const cx = Math.floor(c.x);
        const cy = Math.floor(c.y + bob);
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(cx - 6, cy - 6, 12, 12);
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(cx - 4, cy - 4, 8, 8);
        ctx.fillStyle = '#b45309';
        ctx.fillRect(cx - 1, cy - 3, 2, 6);
      }

      // Obstacles
      for (const o of g.obstacles) {
        const ox = Math.floor(o.x);
        const oy = Math.floor(o.y);
        if (o.kind === 'drone') {
          ctx.fillStyle = '#a855f7';
          ctx.fillRect(ox, oy, o.w, o.h);
          ctx.fillStyle = '#fde047';
          ctx.fillRect(ox + 4, oy + 6, 6, 4);
          ctx.fillRect(ox + 18, oy + 6, 6, 4);
          ctx.fillStyle = '#581c87';
          ctx.fillRect(ox - 4, oy + 3, 4, 4);
          ctx.fillRect(ox + o.w, oy + 3, 4, 4);
        } else {
          ctx.fillStyle = o.kind === 'oom' ? '#f43f5e' : '#ef4444';
          ctx.fillRect(ox, oy, o.w, o.h);
          ctx.fillStyle = '#7f1d1d';
          ctx.fillRect(ox + 3, oy + 3, o.w - 6, o.h - 6);
          ctx.fillStyle = '#fecaca';
          ctx.fillRect(ox + 5, oy + 8, o.w - 10, 3);
          ctx.fillRect(ox + 5, oy + 14, o.w - 10, 3);
        }
      }

      // Pixel Narain character
      const px = 64;
      const py = Math.floor(g.py - 30);
      const legSwap = g.py >= GROUND - 1 ? Math.sin(g.runTick * 12) > 0 : false;
      if (isFever) {
        ctx.fillStyle = 'rgba(253, 224, 71, 0.25)';
        ctx.fillRect(px - 6, py - 4, 34, 36);
      }
      ctx.fillStyle = '#111827';
      ctx.fillRect(px + 4, py, 16, 6);
      ctx.fillStyle = '#d9a07b';
      ctx.fillRect(px + 5, py + 5, 14, 10);
      ctx.fillStyle = '#090d13';
      ctx.fillRect(px + 10, py + 8, 2, 2);
      ctx.fillRect(px + 15, py + 8, 2, 2);
      ctx.fillStyle = '#1e293b'; // hoodie
      ctx.fillRect(px + 3, py + 15, 18, 10);
      ctx.fillStyle = '#f8fafc'; // white tee stripe
      ctx.fillRect(px + 10, py + 15, 5, 10);
      ctx.fillStyle = '#0f172a'; // legs
      ctx.fillRect(px + (legSwap ? 4 : 13), py + 25, 5, 5);
      ctx.fillRect(px + (legSwap ? 13 : 4), py + 24, 5, 6);

      // Particles
      for (const p of g.particles) {
        ctx.globalAlpha = Math.max(0, p.life * 2);
        ctx.fillStyle = p.color;
        ctx.fillRect(Math.floor(p.x), Math.floor(p.y), p.size, p.size);
      }
      ctx.globalAlpha = 1;

      // Floating texts
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      for (const f of g.floats) {
        ctx.globalAlpha = Math.max(0, f.life * 1.4);
        ctx.fillStyle = f.color;
        ctx.fillText(f.text, Math.floor(f.x), Math.floor(f.y));
      }
      ctx.globalAlpha = 1;

      ctx.restore();

      hudAcc += rawDt;
      if (hudAcc > 0.08 && phaseRef.current === 'playing') {
        hudAcc = 0;
        setHud({
          score: Math.round(g.score),
          combo: g.combo,
          fever: Math.round(g.fever),
          speed: +(g.speed / 230).toFixed(1),
        });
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
        <span className={hud.combo >= 4 ? 'is-fever' : ''}>COMBO <strong>×{hud.combo}</strong></span>
        <span>SPD <strong>{hud.speed}×</strong></span>
        <span>PB <strong>{bestScore}</strong></span>
      </div>

      <div
        className="mg-stage"
        onPointerDown={(e) => {
          e.preventDefault();
          doJump();
        }}
        role="button"
        tabIndex={0}
        aria-label="Token Dash game canvas. Tap or press Space to jump."
      >
        <canvas ref={canvasRef} width={W} height={H} className="mg-canvas" />
        {phase !== 'playing' && (
          <div className="mg-overlay">
            {phase === 'ready' ? (
              <>
                <div className="mg-overlay__title">TOKEN DASH</div>
                <p>Double-jump 429 walls &amp; OOM spikes. Graze close for <strong>NEAR-MISS</strong> fever bonuses.</p>
                <span className="mg-target">Rival Bot Target: {targetScore}</span>
                <button type="button" className="mg-btn" onClick={(e) => { e.stopPropagation(); startGame(); }}>
                  TAP / SPACE TO PLAY
                </button>
              </>
            ) : (
              <>
                <div className="mg-overlay__title is-over">RUN OVER</div>
                <div className="mg-overlay__score">{hud.score}</div>
                <p>Best Combo ×{gameRef.current.bestCombo} · {hud.score >= targetScore ? 'Rival Beaten!' : `Target: ${targetScore}`}</p>
                <button type="button" className="mg-btn" onClick={(e) => { e.stopPropagation(); startGame(); }}>
                  INSTANT RETRY (SPACE)
                </button>
              </>
            )}
          </div>
        )}
      </div>

      <div className="mg-touch-hint">Tap anywhere or press Space / ↑ (double-jump enabled)</div>
    </div>
  );
};
