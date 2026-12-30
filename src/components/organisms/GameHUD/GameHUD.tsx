import React, { useState } from 'react';
import { IconRenderer } from '@atoms/IconRenderer/IconRenderer';
import { PixelIcon } from '@atoms/PixelIcon/PixelIcon';
import iconHome from 'pixelarticons/svg/home.svg';
import iconEye from 'pixelarticons/svg/eye.svg';
import iconFullscreen from 'pixelarticons/svg/expand.svg';
import iconSoundOn from 'pixelarticons/svg/volume-3.svg';
import iconSoundOff from 'pixelarticons/svg/volume-x.svg';
import { type Vector2 } from '@interfaces/types';
import { useTranslation } from '@context/LanguageContext';
import { useSettings } from '@/context/SettingsContext';
import { useSound } from '@/context/SoundContext';
import { QUEST_NODES, TOTAL_QUEST_XP, getRankForXP } from '@/data/questData';

import './GameHUD.css';

interface HUDProps {
  playerPos: Vector2;
  onReturnToMenu: () => void;
  discoveredIds: string[];
  onQuickJump: (nodeId: string) => void;
  onResetQuests: () => void;
}

export const GameHUD: React.FC<HUDProps> = ({
  onReturnToMenu,
  discoveredIds,
  onQuickJump,
  onResetQuests,
}) => {
  const { t } = useTranslation();
  const { crtEnabled, toggleCrt } = useSettings();
  const { toggleMute, isMuted } = useSound();
  const [questOpen, setQuestOpen] = useState(false);

  const xp = QUEST_NODES.filter((n) => discoveredIds.includes(n.id)).reduce((s, n) => s + n.xp, 0);
  const rank = getRankForXP(xp);
  const pct = Math.min(100, Math.round((xp / TOTAL_QUEST_XP) * 100));

  return (
    <div className="game-hud">
      {/* Top-Left Player Card + XP + Quest Log */}
      <div className="game-hud__player-panel">
        <button
          type="button"
          className="game-hud__player-card"
          onClick={(e) => {
            e.stopPropagation();
            setQuestOpen((v) => !v);
          }}
          title="Toggle Quest Log"
        >
          <img
            src="/assets/narain_hoodie_pixel.png"
            alt="Narain"
            className="game-hud__avatar"
          />
          <div className="game-hud__meta">
            <div className="game-hud__name-row">
              <span className="game-hud__lv">LV.{rank.level}</span>
              <span className="game-hud__rank">{rank.title}</span>
            </div>
            <div className="game-hud__xp-bar">
              <div className="game-hud__xp-fill" style={{ width: `${pct}%` }} />
            </div>
            <div className="game-hud__stats-row">
              <span>{discoveredIds.length}/{QUEST_NODES.length} NODES</span>
              <span>{xp}/{TOTAL_QUEST_XP} XP</span>
              <span className="game-hud__toggle-hint">{questOpen ? '▲' : '▼'}</span>
            </div>
          </div>
        </button>

        {questOpen && (
          <div className="game-hud__quest-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="game-hud__quest-header">
              <span>LAB DISCOVERIES</span>
              <button
                type="button"
                className="game-hud__reset-btn"
                onClick={() => onResetQuests()}
              >
                Reset
              </button>
            </div>
            <ul className="game-hud__quest-list">
              {QUEST_NODES.map((node) => {
                const done = discoveredIds.includes(node.id);
                return (
                  <li key={node.id}>
                    <button
                      type="button"
                      className={`game-hud__quest-item ${done ? 'is-done' : ''}`}
                      onClick={() => {
                        onQuickJump(node.id);
                        setQuestOpen(false);
                      }}
                    >
                      <PixelIcon name={done ? 'check' : node.icon} size={14} />
                      <span className="game-hud__quest-label">{node.label}</span>
                      <span className="game-hud__quest-xp">+{node.xp}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>

      {/* Top-Right Controls */}
      <div className="game-hud__controls">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onReturnToMenu();
          }}
          className="game-hud__control-btn"
          title={t('game_menu')}
          aria-label={t('game_menu')}
        >
          <IconRenderer icon={iconHome} />
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleCrt();
          }}
          className={`game-hud__control-btn ${!crtEnabled ? 'is-disabled' : ''}`}
          title={crtEnabled ? 'Disable CRT Effect' : 'Enable CRT Effect'}
          aria-label={crtEnabled ? 'Disable CRT Effect' : 'Enable CRT Effect'}
        >
          <IconRenderer icon={iconEye} />
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleMute();
          }}
          className="game-hud__control-btn"
          title={isMuted ? 'Unmute' : 'Mute'}
          aria-label={isMuted ? 'Unmute' : 'Mute'}
        >
          <IconRenderer icon={isMuted ? iconSoundOff : iconSoundOn} />
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            if (!document.fullscreenElement) {
              document.documentElement.requestFullscreen?.();
            } else {
              document.exitFullscreen?.();
            }
          }}
          className="game-hud__control-btn"
          title={t('game_fullscreen')}
          aria-label={t('game_fullscreen')}
        >
          <IconRenderer icon={iconFullscreen} />
        </button>
      </div>
    </div>
  );
};
