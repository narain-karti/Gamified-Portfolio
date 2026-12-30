import React from 'react';
import type { MiniGameId } from './arcadeData';

export const MiniGameArt: React.FC<{ id: MiniGameId; className?: string }> = ({ id, className }) => {
  return (
    <svg
      viewBox="0 0 120 72"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      {id === 'token-dash' && (
        <>
          <rect width="120" height="72" fill="#071318" />
          <rect x="0" y="54" width="120" height="18" fill="#0f292e" />
          <rect x="0" y="54" width="120" height="2" fill="#34d399" />
          {/* Speed lines */}
          <rect x="8" y="14" width="22" height="2" fill="#134e4a" />
          <rect x="74" y="20" width="32" height="2" fill="#134e4a" />
          <rect x="40" y="10" width="14" height="2" fill="#0d9488" />
          {/* Pixel Narain jumping */}
          <rect x="26" y="24" width="10" height="9" fill="#d9a07b" />
          <rect x="25" y="21" width="12" height="4" fill="#111827" />
          <rect x="28" y="27" width="2" height="2" fill="#090d13" />
          <rect x="33" y="27" width="2" height="2" fill="#090d13" />
          <rect x="24" y="33" width="14" height="12" fill="#0f172a" />
          <rect x="29" y="33" width="4" height="12" fill="#f8fafc" />
          <rect x="25" y="45" width="4" height="5" fill="#1e293b" />
          <rect x="33" y="43" width="4" height="5" fill="#1e293b" />
          {/* Jump spark */}
          <rect x="22" y="48" width="3" height="2" fill="#34d399" />
          <rect x="36" y="49" width="3" height="2" fill="#6ee7b7" />
          {/* 429 obstacle */}
          <rect x="66" y="36" width="16" height="18" fill="#ef4444" />
          <rect x="68" y="38" width="12" height="14" fill="#7f1d1d" />
          <rect x="70" y="42" width="8" height="2" fill="#fca5a5" />
          <rect x="70" y="46" width="8" height="2" fill="#fca5a5" />
          {/* Golden API coins */}
          <rect x="52" y="16" width="8" height="8" fill="#f59e0b" />
          <rect x="54" y="18" width="4" height="4" fill="#fef08a" />
          <rect x="92" y="24" width="8" height="8" fill="#f59e0b" />
          <rect x="94" y="26" width="4" height="4" fill="#fef08a" />
          <rect x="104" y="36" width="6" height="18" fill="#ef4444" />
        </>
      )}

      {id === 'bug-blaster' && (
        <>
          <rect width="120" height="72" fill="#090713" />
          {/* Stars */}
          <rect x="12" y="10" width="2" height="2" fill="#475569" />
          <rect x="98" y="14" width="2" height="2" fill="#f59e0b" />
          <rect x="44" y="8" width="2" height="2" fill="#64748b" />
          <rect x="82" y="34" width="2" height="2" fill="#475569" />
          <rect x="18" y="48" width="2" height="2" fill="#94a3b8" />
          {/* Enemy bugs */}
          <rect x="26" y="14" width="12" height="8" fill="#ef4444" />
          <rect x="28" y="16" width="2" height="2" fill="#fef08a" />
          <rect x="34" y="16" width="2" height="2" fill="#fef08a" />
          <rect x="24" y="16" width="2" height="6" fill="#dc2626" />
          <rect x="38" y="16" width="2" height="6" fill="#dc2626" />
          {/* Boss bug center */}
          <rect x="52" y="10" width="20" height="12" fill="#a855f7" />
          <rect x="54" y="12" width="16" height="8" fill="#6b21a8" />
          <rect x="56" y="14" width="4" height="3" fill="#fde047" />
          <rect x="64" y="14" width="4" height="3" fill="#fde047" />
          <rect x="84" y="16" width="12" height="8" fill="#f97316" />
          <rect x="86" y="18" width="2" height="2" fill="#fef08a" />
          <rect x="92" y="18" width="2" height="2" fill="#fef08a" />
          {/* Explosion debris */}
          <rect x="58" y="28" width="3" height="3" fill="#fde047" />
          <rect x="64" y="30" width="2" height="2" fill="#fb923c" />
          <rect x="54" y="33" width="2" height="2" fill="#ef4444" />
          {/* Lasers */}
          <rect x="59" y="36" width="2" height="12" fill="#34d399" />
          <rect x="49" y="42" width="2" height="8" fill="#fde047" />
          <rect x="69" y="42" width="2" height="8" fill="#fde047" />
          {/* Player ship */}
          <rect x="58" y="50" width="4" height="4" fill="#e2e8f0" />
          <rect x="54" y="54" width="12" height="6" fill="#34d399" />
          <rect x="50" y="58" width="20" height="4" fill="#059669" />
          <rect x="57" y="62" width="6" height="4" fill="#f59e0b" />
        </>
      )}

      {id === 'neural-snake' && (
        <>
          <rect width="120" height="72" fill="#060d18" />
          {/* Subtle grid */}
          {Array.from({ length: 12 }).map((_, i) => (
            <rect key={`v${i}`} x={i * 10} y="0" width="1" height="72" fill="#0c1d33" />
          ))}
          {Array.from({ length: 8 }).map((_, i) => (
            <rect key={`h${i}`} x="0" y={i * 10} width="120" height="1" fill="#0c1d33" />
          ))}
          {/* Glowing rainbow tensor snake */}
          <rect x="20" y="40" width="9" height="9" fill="#0284c7" />
          <rect x="30" y="40" width="9" height="9" fill="#0ea5e9" />
          <rect x="40" y="40" width="9" height="9" fill="#38bdf8" />
          <rect x="50" y="40" width="9" height="9" fill="#34d399" />
          <rect x="50" y="30" width="9" height="9" fill="#6ee7b7" />
          <rect x="50" y="20" width="9" height="9" fill="#a7f3d0" />
          <rect x="60" y="20" width="9" height="9" fill="#34d399" />
          <rect x="70" y="20" width="9" height="9" fill="#10b981" />
          {/* Head eyes */}
          <rect x="75" y="22" width="2" height="2" fill="#090d13" />
          <rect x="75" y="26" width="2" height="2" fill="#090d13" />
          {/* Golden Epoch orb */}
          <rect x="92" y="20" width="9" height="9" fill="#f59e0b" />
          <rect x="94" y="22" width="5" height="5" fill="#fef08a" />
          <rect x="91" y="18" width="2" height="2" fill="#fde047" />
          <rect x="100" y="29" width="2" height="2" fill="#fde047" />
          {/* Poison glitch */}
          <rect x="80" y="50" width="9" height="9" fill="#ef4444" />
          <rect x="82" y="52" width="2" height="2" fill="#090d13" />
          <rect x="85" y="52" width="2" height="2" fill="#090d13" />
        </>
      )}

      {id === 'stack-drop' && (
        <>
          <rect width="120" height="72" fill="#110b24" />
          <rect x="0" y="58" width="120" height="14" fill="#1e1b4b" />
          {/* Tower blocks */}
          <rect x="30" y="52" width="60" height="8" fill="#4c1d95" />
          <rect x="30" y="52" width="60" height="2" fill="#8b5cf6" />
          <rect x="32" y="44" width="56" height="8" fill="#5b21b6" />
          <rect x="32" y="44" width="56" height="2" fill="#a78bfa" />
          <rect x="34" y="36" width="52" height="8" fill="#6d28d9" />
          <rect x="34" y="36" width="52" height="2" fill="#c4b5fd" />
          <rect x="34" y="28" width="52" height="8" fill="#059669" />
          <rect x="34" y="28" width="52" height="2" fill="#fde047" />
          {/* Perfect spark flash */}
          <rect x="28" y="26" width="4" height="2" fill="#fde047" />
          <rect x="88" y="26" width="4" height="2" fill="#fde047" />
          {/* Falling sliced piece */}
          <rect x="92" y="38" width="10" height="7" fill="#a855f7" opacity="0.7" />
          <rect x="98" y="48" width="8" height="6" fill="#7c3aed" opacity="0.5" />
          {/* Moving next block */}
          <rect x="44" y="12" width="52" height="8" fill="#34d399" />
          <rect x="44" y="12" width="52" height="2" fill="#ecfdf5" />
        </>
      )}

      {id === 'glitch-whack' && (
        <>
          <rect width="120" height="72" fill="#18080f" />
          {/* 3x3 server rack */}
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => {
              const x = 24 + c * 26;
              const y = 8 + r * 20;
              const isGold = r === 0 && c === 2;
              const isBug = (r === 1 && c === 0) || (r === 2 && c === 1);
              const isBomb = r === 1 && c === 2;
              return (
                <React.Fragment key={`${r}-${c}`}>
                  <rect x={x} y={y} width="20" height="16" fill="#2a111c" />
                  <rect x={x} y={y} width="20" height="2" fill="#4c1d2e" />
                  {isGold && (
                    <>
                      <rect x={x + 4} y={y + 4} width="12" height="10" fill="#f59e0b" />
                      <rect x={x + 6} y={y + 6} width="8" height="6" fill="#fef08a" />
                    </>
                  )}
                  {isBug && (
                    <>
                      <rect x={x + 4} y={y + 4} width="12" height="10" fill="#34d399" />
                      <rect x={x + 6} y={y + 7} width="3" height="2" fill="#090d13" />
                      <rect x={x + 11} y={y + 7} width="3" height="2" fill="#090d13" />
                    </>
                  )}
                  {isBomb && (
                    <>
                      <rect x={x + 5} y={y + 4} width="10" height="10" fill="#ef4444" />
                      <rect x={x + 9} y={y + 2} width="2" height="2" fill="#fde047" />
                      <rect x={x + 7} y={y + 7} width="6" height="4" fill="#090d13" />
                    </>
                  )}
                </React.Fragment>
              );
            })
          )}
        </>
      )}

      {id === 'tensor-match' && (
        <>
          <rect width="120" height="72" fill="#141108" />
          <rect x="24" y="6" width="72" height="60" fill="#262010" />
          {[
            ['#334155', '#e2e8f0'],
            ['#0284c7', '#e0f2fe'],
            ['#059669', '#ecfdf5'],
            ['#7c3aed', '#f3e8ff'],
            ['#d97706', '#fef3c7'],
            ['#e11d48', '#ffe4e6'],
            ['#f59e0b', '#fef08a'],
            ['#fde047', '#090d13'],
          ].map(([bg], idx) => {
            const c = idx % 4;
            const r = Math.floor(idx / 4);
            const x = 28 + c * 17;
            const y = 10 + r * 26;
            return (
              <React.Fragment key={idx}>
                <rect x={x} y={y} width="14" height="22" fill={bg} />
                <rect x={x + 3} y={y + 9} width="8" height="4" fill={idx === 7 ? '#090d13' : '#ffffff'} opacity={idx === 7 ? 0.8 : 0.75} />
              </React.Fragment>
            );
          })}
        </>
      )}
    </svg>
  );
};
