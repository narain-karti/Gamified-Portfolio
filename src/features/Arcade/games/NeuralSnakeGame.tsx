import React, { useEffect, useRef, useState } from 'react';
import type { MiniGameProps } from './TokenDashGame';

type Pt = { x: number; y: number };
const COLS = 18;
const ROWS = 14;
const CELL = 22;

export const NeuralSnakeGame: React.FC<MiniGameProps> = ({ onGameOver, sfx, bestScore, targetScore }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<'ready' | 'playing' | 'over'>('ready');
  const [hud, setHud] = useState({ score: 0, len: 3, combo: 1, epoch: 0 });
  const phaseRef = useRef(phase);
  const sfxRef = useRef(sfx);
  const onOverRef = useRef(onGameOver);
  sfxRef.current = sfx;
  onOverRef.current = onGameOver;

  const gRef = useRef({
    snake: [{ x: 8, y: 7 }, { x: 7, y: 7 }, { x: 6, y: 7 }] as Pt[],
    dir: { x: 1, y: 0 },
    queue: [] as Pt[],
    food: { x: 12, y: 7 },
    gold: null as (Pt & { ttl: number }) | null,
    poison: null as (Pt & { ttl: number }) | null,
    score: 0,
    combo: 1,
    bestCombo: 1,
    comboTimer: 0,
    stepAcc: 0,
  });

  const randFree = (): Pt => {
    const g = gRef.current;
    for (let t = 0; t < 80; t++) {
      const p = { x: Math.floor(Math.random() * COLS), y: Math.floor(Math.random() * ROWS) };
      if (!g.snake.some((s) => s.x === p.x && s.y === p.y)) return p;
    }
    return { x: 0, y: 0 };
  };

  const turn = (dx: number, dy: number) => {
    const g = gRef.current;
    const base = g.queue.length > 0 ? g.queue[g.queue.length - 1] : g.dir;
    if (base.x === -dx && base.y === -dy) return;
    if (base.x === dx && base.y === dy) return;
    if (g.queue.length < 3) g.queue.push({ x: dx, y: dy });
  };

  const startGame = () => {
    const g = gRef.current;
    g.snake = [{ x: 8, y: 7 }, { x: 7, y: 7 }, { x: 6, y: 7 }];
    g.dir = { x: 1, y: 0 };
    g.queue = [];
    g.food = randFree();
    g.gold = null;
    g.poison = null;
    g.score = 0;
    g.combo = 1;
    g.bestCombo = 1;
    g.comboTimer = 0;
    g.stepAcc = 0;
    phaseRef.current = 'playing';
    setPhase('playing');
    setHud({ score: 0, len: 3, combo: 1, epoch: 0 });
    sfxRef.current.jump();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const map: Record<string, [number, number]> = {
        ArrowUp: [0, -1], KeyW: [0, -1],
        ArrowDown: [0, 1], KeyS: [0, 1],
        ArrowLeft: [-1, 0], KeyA: [-1, 0],
        ArrowRight: [1, 0], KeyD: [1, 0],
      };
      if (map[e.code]) {
        e.preventDefault();
        if (phaseRef.current === 'playing') turn(map[e.code][0], map[e.code][1]);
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
        if (g.comboTimer > 0) {
          g.comboTimer -= dt;
          if (g.comboTimer <= 0) g.combo = 1;
        }
        if (g.gold) {
          g.gold.ttl -= dt;
          if (g.gold.ttl <= 0) g.gold = null;
        }
        if (g.poison) {
          g.poison.ttl -= dt;
          if (g.poison.ttl <= 0) g.poison = null;
        }

        const speed = Math.max(0.068, 0.138 - g.snake.length * 0.0025);
        g.stepAcc += dt;
        if (g.stepAcc >= speed) {
          g.stepAcc -= speed;
          if (g.queue.length > 0) g.dir = g.queue.shift()!;
          const head = g.snake[0];
          const next = {
            x: (head.x + g.dir.x + COLS) % COLS,
            y: (head.y + g.dir.y + ROWS) % ROWS,
          };

          const hitSelf = g.snake.some((s) => s.x === next.x && s.y === next.y);
          const hitPoison = g.poison && g.poison.x === next.x && g.poison.y === next.y;
          if (hitSelf || hitPoison) {
            phaseRef.current = 'over';
            setPhase('over');
            sfxRef.current.boom();
            sfxRef.current.gameover();
            onOverRef.current(g.score, g.bestCombo);
          } else {
            g.snake.unshift(next);
            let grew = false;
            if (next.x === g.food.x && next.y === g.food.y) {
              grew = true;
              g.combo = Math.min(8, g.combo + 1);
              g.bestCombo = Math.max(g.bestCombo, g.combo);
              g.comboTimer = 3.2;
              g.score += 30 * g.combo;
              g.food = randFree();
              sfxRef.current.coin(g.combo - 1);
              if (!g.gold && Math.random() < 0.36) g.gold = { ...randFree(), ttl: 5.5 };
              if (!g.poison && g.snake.length > 6 && Math.random() < 0.3) g.poison = { ...randFree(), ttl: 7 };
            } else if (g.gold && next.x === g.gold.x && next.y === g.gold.y) {
              grew = true;
              const bonus = Math.round((80 + g.gold.ttl * 25) * g.combo);
              g.score += bonus;
              g.combo = Math.min(8, g.combo + 1);
              g.bestCombo = Math.max(g.bestCombo, g.combo);
              g.comboTimer = 3.8;
              g.gold = null;
              sfxRef.current.powerup();
            }
            if (!grew) g.snake.pop();
            setHud({
              score: g.score,
              len: g.snake.length,
              combo: g.combo,
              epoch: g.gold ? Math.ceil(g.gold.ttl) : 0,
            });
          }
        }
      }

      // Draw
      ctx.fillStyle = '#060d18';
      ctx.fillRect(0, 0, COLS * CELL, ROWS * CELL);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
      for (let x = 0; x <= COLS; x++) {
        ctx.beginPath(); ctx.moveTo(x * CELL, 0); ctx.lineTo(x * CELL, ROWS * CELL); ctx.stroke();
      }
      for (let y = 0; y <= ROWS; y++) {
        ctx.beginPath(); ctx.moveTo(0, y * CELL); ctx.lineTo(COLS * CELL, y * CELL); ctx.stroke();
      }

      // Food
      ctx.fillStyle = '#34d399';
      ctx.fillRect(g.food.x * CELL + 3, g.food.y * CELL + 3, CELL - 6, CELL - 6);
      ctx.fillStyle = '#ecfdf5';
      ctx.fillRect(g.food.x * CELL + 7, g.food.y * CELL + 7, CELL - 14, CELL - 14);

      // Golden Epoch
      if (g.gold) {
        const pulse = Math.sin(now * 0.015) > 0;
        ctx.fillStyle = pulse ? '#fde047' : '#f59e0b';
        ctx.fillRect(g.gold.x * CELL + 2, g.gold.y * CELL + 2, CELL - 4, CELL - 4);
        ctx.fillStyle = '#090d13';
        ctx.font = 'bold 10px "JetBrains Mono", monospace';
        ctx.fillText(String(Math.ceil(g.gold.ttl)), g.gold.x * CELL + 8, g.gold.y * CELL + 15);
      }

      // Poison glitch
      if (g.poison) {
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(g.poison.x * CELL + 3, g.poison.y * CELL + 3, CELL - 6, CELL - 6);
        ctx.fillStyle = '#090d13';
        ctx.fillRect(g.poison.x * CELL + 6, g.poison.y * CELL + 6, 3, 3);
        ctx.fillRect(g.poison.x * CELL + 13, g.poison.y * CELL + 6, 3, 3);
      }

      // Snake
      const fever = g.combo >= 4;
      const feverCols = ['#34d399', '#38bdf8', '#a78bfa', '#fde047', '#fb7185'];
      g.snake.forEach((s, i) => {
        ctx.fillStyle = i === 0 ? '#fde047' : fever ? feverCols[i % feverCols.length] : i % 2 === 0 ? '#38bdf8' : '#0284c7';
        ctx.fillRect(s.x * CELL + 2, s.y * CELL + 2, CELL - 4, CELL - 4);
        if (i === 0) {
          ctx.fillStyle = '#090d13';
          ctx.fillRect(s.x * CELL + 6, s.y * CELL + 6, 3, 3);
          ctx.fillRect(s.x * CELL + 13, s.y * CELL + 6, 3, 3);
        }
      });

      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="mg-wrap">
      <div className="mg-hud">
        <span>SCORE <strong>{hud.score}</strong></span>
        <span>LEN <strong>{hud.len}</strong></span>
        <span className={hud.combo >= 4 ? 'is-fever' : ''}>COMBO <strong>×{hud.combo}</strong></span>
        {hud.epoch > 0 && <span className="is-fever">GOLD <strong>{hud.epoch}s</strong></span>}
        <span>PB <strong>{bestScore}</strong></span>
      </div>

      <div className="mg-stage">
        <canvas ref={canvasRef} width={COLS * CELL} height={ROWS * CELL} className="mg-canvas" />
        {phase !== 'playing' && (
          <div className="mg-overlay">
            {phase === 'ready' ? (
              <>
                <div className="mg-overlay__title" style={{ color: '#38bdf8' }}>NEURAL SNAKE</div>
                <p>Walls wrap around! Snatch decaying <strong>Golden Epochs</strong> for massive combo multipliers.</p>
                <span className="mg-target">Rival Bot Target: {targetScore}</span>
                <button type="button" className="mg-btn" onClick={startGame}>START MATRIX</button>
              </>
            ) : (
              <>
                <div className="mg-overlay__title is-over">NODE COLLISION</div>
                <div className="mg-overlay__score">{hud.score}</div>
                <p>Length {hud.len} · Best Combo ×{gRef.current.bestCombo}</p>
                <button type="button" className="mg-btn" onClick={startGame}>INSTANT RETRY</button>
              </>
            )}
          </div>
        )}
      </div>

      <div className="mg-dpad" aria-label="Snake controls">
        <button type="button" onClick={() => turn(0, -1)}>▲</button>
        <div className="mg-dpad__row">
          <button type="button" onClick={() => turn(-1, 0)}>◀</button>
          <button type="button" onClick={() => turn(0, 1)}>▼</button>
          <button type="button" onClick={() => turn(1, 0)}>▶</button>
        </div>
      </div>
    </div>
  );
};
