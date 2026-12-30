import React, { useRef, useEffect } from 'react';
import { useTranslation } from '@context/LanguageContext';
import { useSound } from '@/context/SoundContext';
import computerImage from '@/assets/images/game/computer2-Sheet.png';
import videoGameImage from '@/assets/images/game/videoGame2-Sheet.png';
import curriculumImage from '@/assets/images/game/paper2-Sheet.png';
import narainHeroImage from '@/assets/images/game/narain-hero-Sheet.png';

import { PixelIcon } from '@atoms/PixelIcon/PixelIcon';
import { MiniGameArt } from '@/features/Arcade/MiniGameArt';

import './GameMenus.css';

interface LevelSelectionScreenProps {
  onSelectGame: () => void;
  onSelectDesktop: () => void;
  onSelectVideoGame: () => void;
  onSelectCurriculum: () => void;
  onSelectArcade?: () => void;
}

export const LevelSelectionScreen: React.FC<LevelSelectionScreenProps> = ({
  onSelectGame,
  onSelectDesktop,
  onSelectVideoGame,
  onSelectCurriculum,
  onSelectArcade,
}) => {
  const { t } = useTranslation();
  const containerRef = useRef<HTMLDivElement>(null);
  const playButtonRef = useRef<HTMLButtonElement>(null);
  const { playSfx } = useSound();

  useEffect(() => {
    playSfx('game_menu_in');
  }, [playSfx]);

  useEffect(() => {
    const timer = setTimeout(() => playButtonRef.current?.focus(), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      ref={containerRef}
      className="game-menu game-menu--level-select"
      role="dialog"
      aria-modal="true"
      aria-label={t('level_select_title')}
    >
      <div className="game-menu__hero-badge">
        <span className="game-menu__dot" />
        <span>SELECT MODE · ALL DATA SYNCED FROM NARAIN-KARTI/PORTFOLIO</span>
      </div>

      <h2 className="game-menu__title game-menu__title--level-select">
        {t('level_select_title')}
      </h2>

      <div className="level-selection__grid level-selection__grid--five">
        <button
          ref={playButtonRef}
          className="level-selection__item level-selection__item--featured"
          onClick={() => {
            playSfx('game_confirm');
            onSelectGame();
          }}
          aria-label={t('level_select_game')}
        >
          <div className="level-selection__image" style={{ backgroundImage: `url(${narainHeroImage})` }} />
          <span className="level-selection__label">{t('level_select_game')}</span>
          <span className="level-selection__sub">Explore Lab · 9 Quests</span>
        </button>

        {onSelectArcade && (
          <button
            className="level-selection__item level-selection__item--arcade"
            onClick={() => {
              playSfx('game_confirm');
              onSelectArcade();
            }}
            aria-label="Pixel Arcade"
          >
            <div className="level-selection__arcade-art">
              <MiniGameArt id="token-dash" />
            </div>
            <span className="level-selection__label">
              <PixelIcon name="gamepad" size={14} /> Pixel Arcade
            </span>
            <span className="level-selection__sub">6 Mini-Games · Scoreboard</span>
          </button>
        )}

        <button
          className="level-selection__item"
          onClick={() => {
            playSfx('game_confirm');
            onSelectDesktop();
          }}
          aria-label={t('level_select_desktop')}
        >
          <div className="level-selection__image" style={{ backgroundImage: `url(${computerImage})` }} />
          <span className="level-selection__label">{t('level_select_desktop')}</span>
          <span className="level-selection__sub">Apps · Terminal · Logs</span>
        </button>

        <button
          className="level-selection__item"
          onClick={() => {
            playSfx('game_confirm');
            onSelectVideoGame();
          }}
          aria-label={t('level_select_videogame')}
        >
          <div className="level-selection__image" style={{ backgroundImage: `url(${videoGameImage})` }} />
          <span className="level-selection__label">Games &amp; Projects</span>
          <span className="level-selection__sub">VIGHNAHARTA + 11 Builds</span>
        </button>

        <button
          className="level-selection__item"
          onClick={() => {
            playSfx('game_confirm');
            onSelectCurriculum();
          }}
          aria-label={t('level_select_curriculum')}
        >
          <div className="level-selection__image" style={{ backgroundImage: `url(${curriculumImage})` }} />
          <span className="level-selection__label">{t('level_select_curriculum')}</span>
          <span className="level-selection__sub">Folded CV + PDF</span>
        </button>
      </div>
    </div>
  );
};
