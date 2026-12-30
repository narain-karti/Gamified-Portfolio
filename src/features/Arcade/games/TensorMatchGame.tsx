import React, { useEffect, useRef, useState } from 'react';
import type { MiniGameProps } from './TokenDashGame';

type Grid = number[][];
type Dir = 'left' | 'right' | 'up' | 'down';

const TILE_COLORS: Record<number, { bg: string; fg: string; label?: string }> = {
  0: { bg: '#151c24', fg: 'transparent' },
  2: { bg: '#1e293b', fg: '#e2e8f0' },
  4: { bg: '#0c4a6e', fg: '#bae6fd' },
  8: { bg: '#0284c7', fg: '#ffffff' },
  16: { bg: '#059669', fg: '#ecfdf5' },
  32: { bg: '#10b981', fg: '#071115' },
  64: { bg: '#7c3aed', fg: '#f3e8ff' },
  128: { bg: '#a855f7', fg: '#ffffff' },
  256: { bg: '#d97706', fg: '#fef3c7' },
  512: { bg: '#f59e0b', fg: '#090d13' },
  1024: { bg: '#e11d48', fg: '#ffe4e6' },
  2048: { bg: '#fde047', fg: '#090d13', label: 'AGI' },
  4096: { bg: '#34d399', fg: '#090d13', label: 'MAX' },
};

function emptyGrid(): Grid {
  return Array.from({ length: 4 }, () => [0, 0, 0, 0]);
}

function addRandom(grid: Grid): Grid {
  const g = grid.map((r) => [...r]);
  const empties: [number, number][] = [];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (g[r][c] === 0) empties.push([r, c]);
    }
  }
  if (empties.length > 0) {
    const [r, c] = empties[Math.floor(Math.random() * empties.length)];
    g[r][c] = Math.random() < 0.85 ? 2 : 4;
  }
  return g;
}

function slideRow(row: number[]): { next: number[]; gained: number; merges: number; maxVal: number } {
  const vals = row.filter((v) => v !== 0);
  const out: number[] = [];
  let gained = 0;
  let merges = 0;
  let maxVal = 0;
  for (let i = 0; i < vals.length; i++) {
    if (vals[i] === vals[i + 1]) {
      const merged = vals[i] * 2;
      out.push(merged);
      gained += merged;
      merges += 1;
      maxVal = Math.max(maxVal, merged);
      i++;
    } else {
      out.push(vals[i]);
    }
  }
  while (out.length < 4) out.push(0);
  return { next: out, gained, merges, maxVal };
}

function moveGrid(grid: Grid, dir: Dir): { next: Grid; changed: boolean; gained: number; merges: number; maxVal: number } {
  const g = emptyGrid();
  let gained = 0;
  let merges = 0;
  let maxVal = 0;
  let changed = false;

  for (let i = 0; i < 4; i++) {
    let line: number[] = [];
    if (dir === 'left') line = grid[i];
    if (dir === 'right') line = [...grid[i]].reverse();
    if (dir === 'up') line = [grid[0][i], grid[1][i], grid[2][i], grid[3][i]];
    if (dir === 'down') line = [grid[3][i], grid[2][i], grid[1][i], grid[0][i]];

    const res = slideRow(line);
    gained += res.gained;
    merges += res.merges;
    maxVal = Math.max(maxVal, res.maxVal);

    const finalLine = dir === 'right' || dir === 'down' ? [...res.next].reverse() : res.next;
    for (let j = 0; j < 4; j++) {
      if (dir === 'left' || dir === 'right') {
        g[i][j] = finalLine[j];
        if (g[i][j] !== grid[i][j]) changed = true;
      } else {
        g[j][i] = finalLine[j];
        if (g[j][i] !== grid[j][i]) changed = true;
      }
    }
  }
  return { next: g, changed, gained, merges, maxVal };
}

function hasMoves(grid: Grid): boolean {
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (grid[r][c] === 0) return true;
      if (c < 3 && grid[r][c] === grid[r][c + 1]) return true;
      if (r < 3 && grid[r][c] === grid[r + 1][c]) return true;
    }
  }
  return false;
}

export const TensorMatchGame: React.FC<MiniGameProps> = ({ onGameOver, sfx, bestScore, targetScore }) => {
  const [grid, setGrid] = useState<Grid>(() => addRandom(addRandom(emptyGrid())));
  const [score, setScore] = useState(0);
  const [chain, setChain] = useState(1);
  const [bestChain, setBestChain] = useState(1);
  const [over, setOver] = useState(false);
  const [popMsg, setPopMsg] = useState('');
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const sfxRef = useRef(sfx);
  const onOverRef = useRef(onGameOver);
  sfxRef.current = sfx;
  onOverRef.current = onGameOver;

  const restart = () => {
    setGrid(addRandom(addRandom(emptyGrid())));
    setScore(0);
    setChain(1);
    setBestChain(1);
    setOver(false);
    setPopMsg('');
    sfxRef.current.jump();
  };

  const gridRef = useRef(grid);
  gridRef.current = grid;

  const applyMove = (dir: Dir) => {
    if (over) return;
    const res = moveGrid(gridRef.current, dir);
    if (!res.changed) return;
    const withNew = addRandom(res.next);
    gridRef.current = withNew;
    setGrid(withNew);

    const bonus = res.merges > 1 ? res.merges * 24 : 0;
    const delta = res.merges > 0 ? res.gained + bonus : 0;
    const nextScore = score + delta;
    const nextChain = res.merges > 0 ? Math.min(8, chain + res.merges) : 1;
    const nextBestChain = Math.max(bestChain, nextChain);

    if (res.merges > 0) {
      setScore(nextScore);
      setChain(nextChain);
      setBestChain(nextBestChain);
      setPopMsg(res.merges > 1 ? `CHAIN ×${res.merges}! +${delta}` : `+${delta}`);
      sfxRef.current.merge(Math.log2(res.maxVal || 2));
    } else {
      setChain(1);
      setPopMsg('');
    }

    if (!hasMoves(withNew)) {
      setOver(true);
      sfxRef.current.gameover();
      onOverRef.current(nextScore, nextBestChain);
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const map: Record<string, Dir> = {
        ArrowLeft: 'left', KeyA: 'left',
        ArrowRight: 'right', KeyD: 'right',
        ArrowUp: 'up', KeyW: 'up',
        ArrowDown: 'down', KeyS: 'down',
      };
      if (map[e.code]) {
        e.preventDefault();
        applyMove(map[e.code]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [over, score, chain, bestChain]);

  const maxTile = Math.max(...grid.flat());

  return (
    <div className="mg-wrap">
      <div className="mg-hud">
        <span>SCORE <strong>{score}</strong></span>
        <span>MAX <strong>{maxTile}</strong></span>
        <span className={chain >= 3 ? 'is-fever' : ''}>CHAIN <strong>×{chain}</strong></span>
        <span>PB <strong>{bestScore}</strong></span>
      </div>

      <div
        className="mg-stage mg-stage--2048"
        onTouchStart={(e) => {
          const t = e.touches[0];
          touchStart.current = { x: t.clientX, y: t.clientY };
        }}
        onTouchEnd={(e) => {
          if (!touchStart.current) return;
          const t = e.changedTouches[0];
          const dx = t.clientX - touchStart.current.x;
          const dy = t.clientY - touchStart.current.y;
          touchStart.current = null;
          if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
          if (Math.abs(dx) > Math.abs(dy)) applyMove(dx > 0 ? 'right' : 'left');
          else applyMove(dy > 0 ? 'down' : 'up');
        }}
      >
        <div className="mg-2048">
          {grid.flat().map((val, i) => {
            const theme = TILE_COLORS[val] ?? { bg: '#fde047', fg: '#090d13' };
            return (
              <div
                key={i}
                className={`mg-2048__tile ${val > 0 ? 'has-val' : ''}`}
                style={{ background: theme.bg, color: theme.fg }}
              >
                {val > 0 ? (theme.label ? `${val}` : val) : ''}
              </div>
            );
          })}
        </div>

        {popMsg && <div className="mg-2048__pop">{popMsg}</div>}

        {over && (
          <div className="mg-overlay">
            <div className="mg-overlay__title is-over">OUT OF MEMORY</div>
            <div className="mg-overlay__score">{score}</div>
            <p>Max Chip {maxTile} · Target {targetScore}</p>
            <button type="button" className="mg-btn" onClick={restart}>MERGE AGAIN</button>
          </div>
        )}
      </div>

      <div className="mg-dpad">
        <button type="button" onClick={() => applyMove('up')}>▲</button>
        <div className="mg-dpad__row">
          <button type="button" onClick={() => applyMove('left')}>◀</button>
          <button type="button" onClick={() => applyMove('down')}>▼</button>
          <button type="button" onClick={() => applyMove('right')}>▶</button>
        </div>
      </div>
      <div className="mg-touch-hint">
        <button type="button" className="mg-reset-link" onClick={restart}>↻ New Board</button> · Arrows / WASD / Swipe
      </div>
    </div>
  );
};
