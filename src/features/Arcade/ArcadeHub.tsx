import React, { useMemo, useState, useEffect, useCallback } from 'react';
import { useSound } from '@/context/SoundContext';
import { PixelIcon } from '@atoms/PixelIcon/PixelIcon';
import { MINI_GAMES, GAME_MAP, type MiniGameId } from './arcadeData';
import { useArcadeStats } from './arcadeStore';
import { createArcadeSfx } from './pixelSfx';
import { MiniGameArt } from './MiniGameArt';
import { TokenDashGame } from './games/TokenDashGame';
import { BugBlasterGame } from './games/BugBlasterGame';
import { NeuralSnakeGame } from './games/NeuralSnakeGame';
import { StackDropGame } from './games/StackDropGame';
import { GlitchWhackGame } from './games/GlitchWhackGame';
import { TensorMatchGame } from './games/TensorMatchGame';
import './Arcade.css';

interface ArcadeHubProps {
  initialGameId?: string;
  onSelectGame?: (gameId: MiniGameId | null) => void;
  compact?: boolean;
}

function isValidGameId(id?: string): id is MiniGameId {
  return !!id && id in GAME_MAP;
}

export const ArcadeHub: React.FC<ArcadeHubProps> = ({ initialGameId, onSelectGame, compact = false }) => {
  const { isMuted, volume, toggleMute } = useSound();
  const { state, summary, recordRun, reset } = useArcadeStats();
  const [activeId, setActiveId] = useState<MiniGameId | null>(() =>
    isValidGameId(initialGameId) ? initialGameId : null
  );
  const [toast, setToast] = useState<{ text: string; tone: 'gold' | 'emerald' | 'sky' } | null>(null);

  useEffect(() => {
    if (isValidGameId(initialGameId)) setActiveId(initialGameId);
    else if (initialGameId === undefined) setActiveId(null);
  }, [initialGameId]);

  const sfxRef = React.useRef({ muted: isMuted, volume });
  sfxRef.current = { muted: isMuted, volume };
  const sfx = useMemo(() => createArcadeSfx(() => sfxRef.current), []);

  const selectGame = (id: MiniGameId | null) => {
    setActiveId(id);
    if (onSelectGame) onSelectGame(id);
  };

  const handleGameOver = useCallback(
    (gameId: MiniGameId, score: number, bestCombo: number) => {
      const res = recordRun(gameId, score, bestCombo);
      if (res.justBeatBot) {
        setToast({ text: `RIVAL BEATEN! +${score} pts · New PB`, tone: 'gold' });
      } else if (res.isNewBest && score > 0) {
        setToast({ text: `NEW PERSONAL BEST: ${score}!`, tone: 'emerald' });
      } else if (score > 0) {
        setToast({ text: `+${score} lifetime pts added to scoreboard`, tone: 'sky' });
      }
      window.setTimeout(() => setToast(null), 3200);
    },
    [recordRun]
  );

  const activeMeta = activeId ? GAME_MAP[activeId] : null;
  const activeRec = activeId ? state.games[activeId] : null;

  const renderActiveGame = () => {
    if (!activeId || !activeMeta || !activeRec) return null;
    const props = {
      sfx,
      bestScore: activeRec.best,
      targetScore: activeMeta.targetScore,
      onGameOver: (score: number, bestCombo: number) => handleGameOver(activeId, score, bestCombo),
    };
    switch (activeId) {
      case 'token-dash':
        return <TokenDashGame {...props} />;
      case 'bug-blaster':
        return <BugBlasterGame {...props} />;
      case 'neural-snake':
        return <NeuralSnakeGame {...props} />;
      case 'stack-drop':
        return <StackDropGame {...props} />;
      case 'glitch-whack':
        return <GlitchWhackGame {...props} />;
      case 'tensor-match':
        return <TensorMatchGame {...props} />;
    }
  };

  return (
    <div className={`arcade-shell ${compact ? 'is-compact' : ''}`}>
      {/* Persistent Scoreboard Summary Strip */}
      <section className="arcade-scorebar" aria-label="Overall Arcade Scoreboard">
        <div className="arcade-stat arcade-stat--primary">
          <span className="arcade-stat__label">OVERALL SCORE</span>
          <strong className="arcade-stat__value">{summary.overallBestScore.toLocaleString()}</strong>
          <span className="arcade-stat__sub">{summary.lifetimePoints.toLocaleString()} lifetime pts</span>
        </div>

        <div className="arcade-stat">
          <span className="arcade-stat__label">DAILY STREAK</span>
          <strong className="arcade-stat__value is-amber">
            <PixelIcon name="bolt" size={14} /> {summary.dailyStreak}d
          </strong>
          <span className="arcade-stat__sub">Hot streak: {summary.hotStreak}</span>
        </div>

        <div className="arcade-stat">
          <span className="arcade-stat__label">BEST COMBO</span>
          <strong className="arcade-stat__value is-sky">×{Math.max(1, summary.globalBestCombo)}</strong>
          <span className="arcade-stat__sub">{summary.totalRuns} total runs</span>
        </div>

        <div className="arcade-stat">
          <span className="arcade-stat__label">BOTS / BADGES</span>
          <strong className="arcade-stat__value is-emerald">
            {summary.botsBeaten}/{summary.totalGames} · {summary.unlockedBadges}/12
          </strong>
          <span className="arcade-stat__sub">{summary.gamesPlayed}/{summary.totalGames} played</span>
        </div>

        <div className="arcade-rank">
          <div className="arcade-rank__top">
            <span style={{ color: summary.rank.current.color }}>
              TIER {summary.rank.current.tier} · {summary.rank.current.name}
            </span>
            <button type="button" className="arcade-mute-btn" onClick={toggleMute}>
              {isMuted ? 'SFX OFF' : 'SFX ON'}
            </button>
          </div>
          <div className="arcade-rank__bar">
            <div
              className="arcade-rank__fill"
              style={{
                width: `${Math.round(summary.rank.progress * 100)}%`,
                background: summary.rank.current.color,
              }}
            />
          </div>
          <span className="arcade-stat__sub">
            {summary.rank.next
              ? `${(summary.rank.next.minScore - summary.overallBestScore).toLocaleString()} pts to ${summary.rank.next.name}`
              : 'Max Rank Achieved!'}
          </span>
        </div>
      </section>

      {toast && (
        <div className={`arcade-toast is-${toast.tone}`} role="status">
          <PixelIcon name="trophy" size={14} /> {toast.text}
        </div>
      )}

      {/* Active Game Stage */}
      {activeMeta ? (
        <section className="arcade-player">
          <div className="arcade-player__head">
            <button type="button" className="arcade-back-btn" onClick={() => selectGame(null)}>
              ← All Games &amp; Scoreboard
            </button>
            <div className="arcade-player__title">
              <span className="arcade-chip" style={{ color: activeMeta.accent, borderColor: activeMeta.accent }}>
                {activeMeta.genre}
              </span>
              <h2>{activeMeta.title}</h2>
            </div>
            <div className="arcade-player__meta">
              Target: <strong>{activeMeta.targetScore}</strong> ({activeMeta.botName})
            </div>
          </div>

          <div className="arcade-player__stage">{renderActiveGame()}</div>

          {/* Quick-switch strip */}
          <div className="arcade-switcher" aria-label="Switch mini-game">
            {MINI_GAMES.map((g) => (
              <button
                key={g.id}
                type="button"
                className={`arcade-switcher__btn ${g.id === activeId ? 'is-active' : ''}`}
                style={g.id === activeId ? { borderColor: g.accent, color: g.accent } : undefined}
                onClick={() => selectGame(g.id)}
              >
                <span>{g.title}</span>
                <small>PB {state.games[g.id].best}</small>
              </button>
            ))}
          </div>
        </section>
      ) : (
        <>
          {/* Cabinet Grid */}
          <section className="arcade-section">
            <div className="arcade-section__head">
              <h2>
                <PixelIcon name="gamepad" size={16} /> Pixel Arcade — 6 Playable Mini-Games
              </h2>
              <span>Every run feeds your overall scoreboard &amp; streak</span>
            </div>

            <div className="arcade-grid">
              {MINI_GAMES.map((g) => {
                const rec = state.games[g.id];
                const pct = Math.min(100, Math.round((rec.best / g.targetScore) * 100));
                const beaten = rec.best >= g.targetScore;
                return (
                  <article key={g.id} className={`arcade-card ${beaten ? 'is-beaten' : ''}`}>
                    <button
                      type="button"
                      className="arcade-card__art"
                      onClick={() => selectGame(g.id)}
                      aria-label={`Play ${g.title}`}
                    >
                      <MiniGameArt id={g.id} />
                      <span className="arcade-card__genre" style={{ color: g.accent }}>
                        {g.genre}
                      </span>
                      {beaten && <span className="arcade-card__crown">BOT KO</span>}
                    </button>

                    <div className="arcade-card__body">
                      <h3>{g.title}</h3>
                      <p>{g.shortDesc}</p>
                      <div className="arcade-card__hook">{g.hook}</div>

                      <div className="arcade-card__progress">
                        <div>
                          <span>PB: <strong>{rec.best}</strong></span>
                          <span>Target: {g.targetScore}</span>
                        </div>
                        <div className="arcade-mini-bar">
                          <div style={{ width: `${pct}%`, background: beaten ? '#fde047' : g.accent }} />
                        </div>
                      </div>

                      <div className="arcade-card__foot">
                        <small>
                          {rec.plays} plays · ×{Math.max(1, rec.bestCombo)} max
                        </small>
                        <button
                          type="button"
                          className="arcade-play-btn"
                          style={{ background: g.accent }}
                          onClick={() => selectGame(g.id)}
                        >
                          <PixelIcon name="play" size={11} /> Play
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Overall Scoreboard Table */}
          <section className="arcade-section">
            <div className="arcade-section__head">
              <h2>
                <PixelIcon name="trophy" size={16} /> Overall Scoreboard
              </h2>
              <button
                type="button"
                className="arcade-reset-btn"
                onClick={() => {
                  if (window.confirm('Reset all local mini-game scores, streaks, and badges?')) reset();
                }}
              >
                Reset Local Scores
              </button>
            </div>

            <div className="arcade-table-wrap">
              <table className="arcade-table">
                <thead>
                  <tr>
                    <th>Game</th>
                    <th>Genre</th>
                    <th>Your PB</th>
                    <th>Rival Bot</th>
                    <th>Best Combo</th>
                    <th>Runs</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {MINI_GAMES.map((g) => {
                    const rec = state.games[g.id];
                    const beaten = rec.best >= g.targetScore;
                    return (
                      <tr key={g.id}>
                        <td>
                          <button type="button" className="arcade-link-btn" onClick={() => selectGame(g.id)}>
                            {g.title}
                          </button>
                        </td>
                        <td>{g.genre}</td>
                        <td className="is-mono">{rec.best.toLocaleString()}</td>
                        <td className="is-mono is-dim">{g.targetScore.toLocaleString()} ({g.botName})</td>
                        <td className="is-mono">×{Math.max(1, rec.bestCombo)}</td>
                        <td className="is-mono">{rec.plays}</td>
                        <td>
                          {beaten ? (
                            <span className="arcade-pill is-gold">BEATEN</span>
                          ) : rec.plays > 0 ? (
                            <span className="arcade-pill is-sky">ACTIVE</span>
                          ) : (
                            <span className="arcade-pill">NEW</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {/* Badges + Recent Runs */}
          <div className="arcade-split">
            <section className="arcade-section">
              <div className="arcade-section__head">
                <h2>
                  <PixelIcon name="star" size={15} /> Badges ({summary.unlockedBadges}/12)
                </h2>
              </div>
              <div className="arcade-badges">
                {summary.badges.map((b) => (
                  <div key={b.id} className={`arcade-badge ${b.unlocked ? 'is-unlocked' : ''}`}>
                    <span
                      className="arcade-badge__dot"
                      style={{ background: b.unlocked ? b.color : '#334155' }}
                    />
                    <div>
                      <strong>{b.title}</strong>
                      <small>{b.desc}</small>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="arcade-section">
              <div className="arcade-section__head">
                <h2>
                  <PixelIcon name="bolt" size={15} /> Recent Runs
                </h2>
              </div>
              {state.history.length === 0 ? (
                <p className="arcade-empty">No runs yet — launch any mini-game above to start your streak.</p>
              ) : (
                <ul className="arcade-history">
                  {state.history.slice(0, 8).map((h) => (
                    <li key={h.id}>
                      <strong>{GAME_MAP[h.gameId].title}</strong>
                      <span className="is-mono">{h.score.toLocaleString()} pts</span>
                      <span className="is-dim">×{h.combo}</span>
                      {h.beatBot && <span className="arcade-pill is-gold">KO</span>}
                      {!h.beatBot && h.isNewBest && <span className="arcade-pill is-emerald">PB</span>}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        </>
      )}
    </div>
  );
};
