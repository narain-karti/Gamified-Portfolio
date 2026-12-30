import React, { useEffect } from 'react';
import { useSound } from '@/context/SoundContext';
import { NARAIN_PROFILE } from '@/data/portfolio-data';
import { PixelIcon } from '@atoms/PixelIcon/PixelIcon';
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
          <img src="/favicon.svg" alt="" width={24} height={24} />
          <span>NARAIN<span>.OS</span></span>
        </a>

        <nav className="home-topbar__nav" aria-label="Quick navigation">
          <button type="button" onClick={() => go('/vault')}>Projects</button>
          <button type="button" onClick={() => go('/awards')}>Awards</button>
          <button type="button" onClick={() => go('/desktop')}>Desktop OS</button>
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
              onClick={() => go('/vault')}
              className="home-btn home-btn--secondary"
            >
              <PixelIcon name="gamepad" size={15} /> Games &amp; Projects (12)
            </button>
            <button
              type="button"
              onClick={() => go('/desktop')}
              className="home-btn home-btn--ghost"
            >
              <PixelIcon name="terminal" size={14} /> Open OS Desktop
            </button>
            <button
              type="button"
              onClick={() => go('/modes', onStart)}
              className="home-btn home-btn--ghost"
            >
              All Modes
            </button>
          </div>

          {/* Crisp Proof Metrics (readable geometric numbers!) */}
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

        {/* Featured Game Development Spotlight */}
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
