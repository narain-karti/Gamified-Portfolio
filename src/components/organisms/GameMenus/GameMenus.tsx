import React, { useEffect, useRef } from 'react';
import { useTranslation } from '@context/LanguageContext';
import { useSound } from '@/context/SoundContext';
import { NARAIN_PROFILE } from '@/data/portfolio-data';
import logoGame from '@assets/images/game/PortfolioWebXP.png';
import logoGameWebP from '@assets/images/game/PortfolioWebXP.webp';
import iconEmail from '@assets/icons/socials_email-Sheet.png';
import iconGithub from '@assets/icons/socials_github-Sheet.png';
import iconLinkedin from '@assets/icons/socials_linkedin-Sheet.png';
import iconInstagram from '@assets/icons/socials_instagram-Sheet.png';
import { PixelIcon } from '@atoms/PixelIcon/PixelIcon';
import './GameMenus.css';

interface MenuProps {
  onStart: () => void;
}

export const StartMenu: React.FC<MenuProps> = ({ onStart }) => {
  const { t } = useTranslation();
  const { playSfx } = useSound();
  const containerRef = useRef<HTMLDivElement>(null);
  const [canStart, setCanStart] = React.useState(false);

  useEffect(() => {
    playSfx('game_menu_in');
    return () => {
      playSfx('game_menu_out');
    };
  }, [playSfx]);

  useEffect(() => {
    const timer = setTimeout(() => setCanStart(true), 450);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!canStart) return;

    const handleStart = (event: KeyboardEvent | MouseEvent) => {
      const activeElement = document.activeElement as HTMLElement;
      const interactiveTags = ['BUTTON', 'A', 'INPUT', 'SELECT', 'TEXTAREA'];
      if (activeElement && interactiveTags.includes(activeElement.tagName)) return;

      const target = event.target as HTMLElement | null;
      if (target && target.closest('a, button')) return;

      if (event instanceof KeyboardEvent) {
        const ignoredKeys = ['Tab', 'Shift', 'Escape', 'Alt', 'Control', 'Meta'];
        if (ignoredKeys.includes(event.key)) return;
      }

      onStart();
      playSfx('game_confirm');
    };

    window.addEventListener('keydown', handleStart);
    window.addEventListener('click', handleStart);

    return () => {
      window.removeEventListener('keydown', handleStart);
      window.removeEventListener('click', handleStart);
    };
  }, [onStart, canStart, playSfx]);

  return (
    <main
      ref={containerRef}
      className="game-menu game-menu--start"
      role="dialog"
      aria-modal="true"
      aria-labelledby="start-title"
    >
      <div className="game-menu__hero-badge">
        <span className="game-menu__dot" />
        <span>CHENNAI, INDIA · IIT MADRAS × NIAT · AI / ML &amp; SYSTEMS</span>
      </div>

      <section className="game-menu__header">
        <picture>
          <source srcSet={logoGameWebP} type="image/webp" />
          <img
            src={logoGame}
            alt={t('game_menu_logo_alt')}
            width={531}
            height={135}
            className="game-menu__logo"
          />
        </picture>

        <p className="game-menu__tagline">
          {NARAIN_PROFILE.name} — {NARAIN_PROFILE.headline}
        </p>

        <div className="game-menu__avatar-strip">
          <img
            src="/assets/narain_hoodie_pixel.png"
            alt="Narain Karti avatar"
            className="game-menu__avatar-thumb"
          />
          <div className="game-menu__stat-pills">
            <span><PixelIcon name="gamepad" size={13} /> VIGHNAHARTA Game</span>
            <span>₹10L+ AxoWeb*</span>
            <span>₹3L OpenAI Runner-Up</span>
            <span>12 Shipped Builds</span>
          </div>
        </div>

        <button
          id="start-title"
          type="button"
          onClick={() => {
            playSfx('game_confirm');
            onStart();
          }}
          className="game-menu__start-btn game-menu__title-text"
        >
          <PixelIcon name="play" size={18} /> {t('start_prompt')}
        </button>

        <footer className="game-menu__footer">
          <ul>
            <li>
              <a
                href={`mailto:${NARAIN_PROFILE.email}`}
                target="_blank"
                rel="noopener noreferrer"
                title={t('social_email')}
                aria-label={t('social_email')}
                className="game-menu__social-link"
              >
                <div className="game-menu__social-sprite" style={{ backgroundImage: `url(${iconEmail})` }} />
              </a>
            </li>
            <li>
              <a
                href={NARAIN_PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                title={t('social_linkedin')}
                aria-label={t('social_linkedin')}
                className="game-menu__social-link"
              >
                <div className="game-menu__social-sprite" style={{ backgroundImage: `url(${iconLinkedin})` }} />
              </a>
            </li>
            <li>
              <a
                href={NARAIN_PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                title={t('social_github')}
                aria-label={t('social_github')}
                className="game-menu__social-link"
              >
                <div className="game-menu__social-sprite" style={{ backgroundImage: `url(${iconGithub})` }} />
              </a>
            </li>
            <li>
              <a
                href={NARAIN_PROFILE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                title={`Instagram (${NARAIN_PROFILE.instagramHandle})`}
                aria-label={`Instagram ${NARAIN_PROFILE.instagramHandle}`}
                className="game-menu__social-link"
              >
                <div className="game-menu__social-sprite" style={{ backgroundImage: `url(${iconInstagram})` }} />
              </a>
            </li>
          </ul>
        </footer>
        <p className="game-menu__credits-text">{t('credits_developed_by')}</p>
      </section>
    </main>
  );
};
