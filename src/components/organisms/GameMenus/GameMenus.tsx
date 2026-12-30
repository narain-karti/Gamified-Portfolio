import React, { useEffect } from 'react';
import { useSound } from '@/context/SoundContext';
import { NARAIN_PROFILE } from '@/data/portfolio-data';
import { PixelIcon } from '@atoms/PixelIcon/PixelIcon';
import { MINI_GAMES } from '@/features/Arcade/arcadeData';
import { useArcadeStats } from '@/features/Arcade/arcadeStore';
import { MiniGameArt } from '@/features/Arcade/MiniGameArt';
import './GameMenus.css';

interface MenuProps {
  onStart: () => void;
  onNavigate?: (path: string) => void;
}

const CORE_SKILLS = [
  { label: 'AI & ML', detail: 'Python · Polars · Local LLMs' },
  { label: 'Computer Vision', detail: 'YOLOv8 · Edge ANPR · FFT' },
  { label: 'Game Dev', detail: 'HTML5 Canvas · Web Audio · 3D' },
  { label: 'Full-Stack', detail: 'TypeScript · React · AWS' },
];

const FEATURED_GAMES = [
  {
    id: 'vighnaharta',
    title: 'VIGHNAHARTA',
    tag: 'Playable Arcade Game',
    desc: 'Indian pixel-art game built on HTML5 Canvas & Web Audio API — 8-dir Ganesha sprites & Parashu combat.',
    image: '/images/vighnaharta_temple.jpg',
    liveUrl: 'https://vighnaharta-ganesha-game.vercel.app',
    dossierPath: '/vault/vighnaharta',
  },
  {
    id: 'gamified-portfolio',
    title: 'NARAIN.OS',
    tag: 'RPG Lab + Retro OS',
    desc: 'Walkable 2D builder lab with 9 quests, N-Station 2 project vault, terminal shell & desktop apps.',
    image: '/assets/start-bg.png',
    dossierPath: '/lab',
  },
];

export const StartMenu: React.FC<MenuProps> = ({ onStart, onNavigate }) => {
  const { playSfx } = useSound();
  const { state: arcade, summary } = useArcadeStats();

  useEffect(() => {
    playSfx('game_menu_in');
  }, [playSfx]);

  const go = (path: string, fallback?: () => void) => {
    playSfx('game_confirm');
    if (onNavigate) onNavigate(path);
    else if (fallback) fallback();
  };

  return (
    <main className="home-shell" aria-label="Narain Karti Portfolio Home">
      {/* Clean top bar for instant orientation */}
      <header className="home-topbar">
        <a
          href="/"
          className="home-topbar__brand"
          onClick={(e) => {
            e.preventDefault();
            go('/');
          }}
        >
          <img src="/favicon.svg" alt="" width={22} height={22} />
          <span>NARAIN<span>.OS</span></span>
        </a>

        <nav className="home-topbar__nav" aria-label="Quick navigation">
          <button type="button" onClick={() => go('/arcade')}>Arcade</button>
          <button type="button" onClick={() => go('/vault')}>Projects</button>
          <button type="button" onClick={() => go('/awards')}>Awards</button>
          <button type="button" onClick={() => go('/desktop')}>OS</button>
          <button type="button" onClick={() => go('/resume')} className="is-accent">Resume</button>
        </nav>
      </header>

      {/* Main Centered Content — Clear 5-Second Hierarchy */}
      <div className="home-content">
        <section className="home-hero">
          <div className="home-hero__identity">
            <img
              src="/assets/narain_hoodie_pixel.png"
              alt="Narain Karti"
              className="home-hero__avatar"
              width={64}
              height={64}
            />
            <div>
              <div className="home-hero__eyebrow">
                <span className="home-hero__dot" />
                Chennai, India · IIT Madras × NIAT (9.2 CGPA)
              </div>
              <h1 className="home-hero__title">
                Narain Karti
              </h1>
            </div>
          </div>

          <p className="home-hero__headline">
            AI/ML engineer &amp; indie game developer building fast systems, open-source tools, and playable pixel-art games.
          </p>

          {/* Primary + clear secondary actions — zero guesswork */}
          <div className="home-hero__cta-row">
            <button
              id="start-title"
              type="button"
              onClick={() => go('/lab', onStart)}
              className="home-btn home-btn--primary"
            >
              <PixelIcon name="play" size={14} /> Enter Story Lab
            </button>
            <button
              type="button"
              onClick={() => go('/arcade')}
              className="home-btn home-btn--secondary"
            >
              <PixelIcon name="gamepad" size={15} /> Play 6 Mini-Games
            </button>
            <button
              type="button"
              onClick={() => go('/vault')}
              className="home-btn home-btn--ghost"
            >
              Projects (12)
            </button>
            <button
              type="button"
              onClick={() => go('/desktop')}
              className="home-btn home-btn--ghost"
            >
              <PixelIcon name="terminal" size={14} /> OS Desktop
            </button>
            <button
              type="button"
              onClick={() => go('/modes', onStart)}
              className="home-btn home-btn--ghost"
            >
              Modes
            </button>
          </div>

          {/* Crisp Proof Metrics */}
          <div className="home-proof" aria-label="Key milestones">
            <span><strong>₹3,00,000</strong> OpenAI Buildathon Runner-Up</span>
            <span><strong>Winner</strong> Marinotex Hackathon &apos;26</span>
            <span><strong>₹10L+*</strong> AxoWeb · 20+ Clients</span>
            <span><strong>PyPI</strong> datadoc-cli (0.42s / 1M rows)</span>
          </div>
        </section>

        {/* Instantly scannable Core Skills */}
        <section className="home-section" aria-label="Core skills">
          <div className="home-section__head">
            <h2>Core Skills</h2>
            <button type="button" onClick={() => go('/desktop/web')}>Full stack →</button>
          </div>
          <div className="home-skills-grid">
            {CORE_SKILLS.map((s) => (
              <div key={s.label} className="home-skill-card">
                <strong>{s.label}</strong>
                <span>{s.detail}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Flagship Game Development Projects */}
        <section className="home-section" aria-label="Featured game projects">
          <div className="home-section__head">
            <h2>
              <PixelIcon name="gamepad" size={16} /> Featured Game Projects
            </h2>
            <button type="button" onClick={() => go('/vault')}>See all 12 builds →</button>
          </div>

          <div className="home-games-grid">
            {FEATURED_GAMES.map((game) => (
              <article key={game.id} className="home-game-card">
                <button
                  type="button"
                  className="home-game-card__thumb"
                  onClick={() => go(game.dossierPath)}
                  aria-label={`Open ${game.title}`}
                >
                  <img src={game.image} alt={game.title} />
                </button>
                <div className="home-game-card__body">
                  <span className="home-game-card__tag">{game.tag}</span>
                  <h3>{game.title}</h3>
                  <p>{game.desc}</p>
                  <div className="home-game-card__actions">
                    {game.liveUrl ? (
                      <a
                        href={game.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="home-mini-btn is-amber"
                      >
                        <PixelIcon name="play" size={11} /> Play Live ↗
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => go(game.dossierPath)}
                        className="home-mini-btn is-emerald"
                      >
                        <PixelIcon name="play" size={11} /> Play Lab
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => go(game.dossierPath)}
                      className="home-mini-btn"
                    >
                      Details
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Pixel Arcade — 6 Playable Mini-Games + Live Overall Scoreboard Pointer */}
        <section className="home-section" aria-label="Playable pixel mini-games">
          <div className="home-section__head">
            <h2>
              <PixelIcon name="trophy" size={16} /> Playable Pixel Mini-Games (6)
            </h2>
            <button type="button" onClick={() => go('/arcade')}>Open Scoreboard →</button>
          </div>

          {/* Live Arcade Pointer Bar synced to localStorage */}
          <div className="home-scoreboard-bar">
            <div className="home-sb-item is-gold">
              <small>OVERALL SCORE</small>
              <strong>{summary.overallBestScore.toLocaleString()}</strong>
            </div>
            <div className="home-sb-item">
              <small>DAILY STREAK</small>
              <strong><PixelIcon name="bolt" size={12} /> {summary.dailyStreak}d</strong>
            </div>
            <div className="home-sb-item">
              <small>RANK</small>
              <strong style={{ color: summary.rank.current.color }}>{summary.rank.current.name}</strong>
            </div>
            <div className="home-sb-item">
              <small>PLAYED / BOTS KO</small>
              <strong>{summary.gamesPlayed}/6 · {summary.botsBeaten}/6</strong>
            </div>
            <button type="button" className="home-sb-cta" onClick={() => go('/arcade')}>
              Scoreboard &amp; Badges ({summary.unlockedBadges}/12) →
            </button>
          </div>

          <div className="home-arcade-grid">
            {MINI_GAMES.map((g) => {
              const rec = arcade.games[g.id];
              const pct = Math.min(100, Math.round((rec.best / g.targetScore) * 100));
              const beaten = rec.best >= g.targetScore;
              return (
                <article key={g.id} className={`home-mini-card ${beaten ? 'is-beaten' : ''}`}>
                  <button
                    type="button"
                    className="home-mini-card__art"
                    onClick={() => go(`/arcade/${g.id}`)}
                    aria-label={`Play ${g.title}`}
                  >
                    <MiniGameArt id={g.id} />
                    <span className="home-mini-card__genre" style={{ color: g.accent }}>{g.genre}</span>
                    {beaten && <span className="home-mini-card__ko">BOT KO</span>}
                  </button>
                  <div className="home-mini-card__body">
                    <div className="home-mini-card__title-row">
                      <h3>{g.title}</h3>
                      <span className="home-mini-card__pb">PB {rec.best}</span>
                    </div>
                    <p>{g.shortDesc}</p>
                    <div className="home-mini-bar">
                      <div style={{ width: `${pct}%`, background: beaten ? '#fde047' : g.accent }} />
                    </div>
                    <div className="home-mini-card__foot">
                      <small>{g.hook}</small>
                      <button
                        type="button"
                        className="home-mini-play"
                        style={{ background: g.accent }}
                        onClick={() => go(`/arcade/${g.id}`)}
                      >
                        <PixelIcon name="play" size={10} /> Play
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Simple labeled social footer */}
        <footer className="home-footer">
          <div className="home-footer__links">
            <a href={NARAIN_PROFILE.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href={NARAIN_PROFILE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href={NARAIN_PROFILE.instagram} target="_blank" rel="noopener noreferrer">Instagram ({NARAIN_PROFILE.instagramHandle}) ↗</a>
            <a href={`mailto:${NARAIN_PROFILE.email}`}>Email</a>
            <a href="/Narain_Karti_Resume.pdf" download="Narain_Karti_Resume.pdf">PDF Resume ↓</a>
          </div>
          <p className="home-footer__copy">
            © 2026 Narain Karti · Open to AI research, engineering &amp; game dev collaborations
          </p>
        </footer>
      </div>
    </main>
  );
};
