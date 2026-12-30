import React, { useRef, useMemo, Suspense } from 'react';
import { CANVAS_WIDTH, CANVAS_HEIGHT, SPRITES } from '@/interfaces/constants';
import { StartMenu } from '@organisms/GameMenus/GameMenus';
import { LevelSelectionScreen } from '@organisms/GameMenus/LevelSelectionScreen';
import { GameHUD } from '@organisms/GameHUD/GameHUD';
import { PixelIcon } from '@atoms/PixelIcon/PixelIcon';
import { useTranslation } from '@context/LanguageContext';
import { useGameLogic } from '@/hooks/game/useGameLogic';
import { NarrativeOverlay } from '@/components/molecules/NarrativeOverlay/NarrativeOverlay';
import { PaperFold } from '@/components/pages/PaperScreen/PaperScreen';
import { GameMap } from './GameMap';
import { useSound } from '@/context/SoundContext';
import { QUEST_NODES } from '@/data/questData';
import { NARAIN_PROFILE } from '@/data/portfolio-data';

import cursorHand from '@/assets/icons/cursor/cursor_hand_pointer.png';
import cursorPointer from '@/assets/icons/cursor/cursor_pointer.png';

import './GameCanvas.css';

const AwardsHall = React.lazy(() => import('@features/AwardsHall/AwardsHall').then((m) => ({ default: m.AwardsHall })));
const DevLogsApp = React.lazy(() => import('@features/DevLogs/DevLogs').then((m) => ({ default: m.DevLogs })));

interface GameCanvasProps {
  routeView?: 'start' | 'modes' | 'lab';
  onNavigate?: (path: string, replace?: boolean) => void;
  onLoginRequest: () => void;
  onVideoGameRequest: () => void;
}

export const GameCanvas: React.FC<GameCanvasProps> = ({
  routeView = 'start',
  onNavigate,
  onLoginRequest,
  onVideoGameRequest,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { t } = useTranslation();
  const [showLevelSelection, setShowLevelSelection] = React.useState(routeView === 'modes');
  const [isPaperScreenOpen, setIsPaperScreenOpen] = React.useState(false);
  const [isAwardsOpen, setIsAwardsOpen] = React.useState(false);
  const [isLogsOpen, setIsLogsOpen] = React.useState(false);
  const [dismissedVictory, setDismissedVictory] = React.useState(false);

  const {
    gameStatus,
    setGameStatus,
    player,
    facing,
    animationState,
    moveQueue,
    gameEventMessage,
    setGameEventMessage,
    activePrompt,
    clearPrompt,
    discoveredIds,
    xpToast,
    resetQuests,
    triggerObjectEvent,
    a11yAnnouncement,
    movePlayer,
    handleStartGame,
    handleReturnToMenu,
    handleCanvasInteraction,
    nearbyObject,
    hoverPos,
    handleMouseMove,
    setHoverPosNull,
    cursorType,
  } = useGameLogic();

  // Keep GameCanvas state synchronized with URL route (/ vs /modes vs /lab)
  React.useEffect(() => {
    if (routeView === 'lab') {
      setShowLevelSelection(false);
      if (gameStatus !== 'playing') {
        setGameStatus('playing');
      }
    } else if (routeView === 'modes') {
      setShowLevelSelection(true);
      if (gameStatus !== 'start') {
        setGameStatus('start');
      }
    } else {
      setShowLevelSelection(false);
      if (gameStatus !== 'start') {
        setGameStatus('start');
      }
    }
  }, [routeView, gameStatus, setGameStatus]);

  const { playMusic, stopMusic, playSfx } = useSound();

  React.useEffect(() => {
    playMusic('game_bgm_cozy');
    return () => stopMusic();
  }, [playMusic, stopMusic]);

  const aspectRatio = CANVAS_WIDTH / CANVAS_HEIGHT;

  const currentSprite = useMemo(() => {
    if (animationState === 'idle') return SPRITES.player;
    switch (facing) {
      case 'up':
        return SPRITES.walkUp;
      case 'down':
        return SPRITES.walkDown;
      case 'left':
        return SPRITES.walkLeft;
      case 'right':
        return SPRITES.walkRight;
    }
  }, [animationState, facing]);

  const allSynced = discoveredIds.length >= QUEST_NODES.length;

  const speaker =
    activePrompt === 'kbot'
      ? 'K-Bot (Edge Rover)'
      : activePrompt === 'trophy'
        ? 'Hall of Fame'
        : activePrompt === 'picture'
          ? 'NASA Beyond Earth'
          : activePrompt === 'picture2'
            ? 'IIT Madras × NIAT'
            : activePrompt === 'coffee'
              ? 'Chennai Fuel'
              : 'Narain Karti';

  const getOverlayActions = () => {
    if (gameEventMessage === t('game_intro_welcome')) {
      return [
        {
          label: t('game_continue'),
          onClick: () => {
            playSfx('game_click');
            setGameEventMessage(t('game_intro_context'));
          },
          variant: 'primary' as const,
        },
        {
          label: 'Skip Intro',
          onClick: () => {
            playSfx('game_cancel');
            clearPrompt();
          },
          variant: 'secondary' as const,
        },
      ];
    }
    if (gameEventMessage === t('game_intro_context')) {
      return [
        {
          label: t('game_continue'),
          onClick: () => {
            playSfx('game_click');
            setGameEventMessage(t('game_intro_controls_fun'));
          },
          variant: 'primary' as const,
        },
        {
          label: 'Skip Intro',
          onClick: () => {
            playSfx('game_cancel');
            clearPrompt();
          },
          variant: 'secondary' as const,
        },
      ];
    }
    if (gameEventMessage === t('game_intro_controls_fun')) {
      return [
        {
          label: 'Start Exploring',
          onClick: () => {
            playSfx('game_confirm');
            clearPrompt();
          },
          variant: 'primary' as const,
        },
      ];
    }

    if (activePrompt === 'computer') {
      return [
        {
          label: t('game_login_action'),
          onClick: () => {
            playSfx('game_confirm');
            clearPrompt();
            onLoginRequest();
          },
          variant: 'primary' as const,
        },
        {
          label: t('game_cancel_action'),
          onClick: () => {
            playSfx('game_cancel');
            clearPrompt();
          },
          variant: 'secondary' as const,
        },
      ];
    }
    if (activePrompt === 'videoGame') {
      return [
        {
          label: t('game_play_action'),
          onClick: () => {
            playSfx('game_confirm');
            clearPrompt();
            onVideoGameRequest();
          },
          variant: 'primary' as const,
        },
        {
          label: t('game_cancel_action'),
          onClick: () => {
            playSfx('game_cancel');
            clearPrompt();
          },
          variant: 'secondary' as const,
        },
      ];
    }
    if (activePrompt === 'trophy') {
      return [
        {
          label: 'Open Hall of Fame',
          onClick: () => {
            playSfx('game_confirm');
            clearPrompt();
            setIsAwardsOpen(true);
          },
          variant: 'primary' as const,
        },
        {
          label: t('game_cancel_action'),
          onClick: () => {
            playSfx('game_cancel');
            clearPrompt();
          },
          variant: 'secondary' as const,
        },
      ];
    }
    if (activePrompt === 'logbook') {
      return [
        {
          label: 'Open Dev Logs',
          onClick: () => {
            playSfx('game_confirm');
            clearPrompt();
            setIsLogsOpen(true);
          },
          variant: 'primary' as const,
        },
        {
          label: t('game_cancel_action'),
          onClick: () => {
            playSfx('game_cancel');
            clearPrompt();
          },
          variant: 'secondary' as const,
        },
      ];
    }
    if (activePrompt === 'backpack') {
      return [
        {
          label: t('game_read_action'),
          onClick: () => {
            playSfx('game_confirm');
            clearPrompt();
            setIsPaperScreenOpen(true);
          },
          variant: 'primary' as const,
        },
        {
          label: t('game_cancel_action'),
          onClick: () => {
            playSfx('game_cancel');
            clearPrompt();
          },
          variant: 'secondary' as const,
        },
      ];
    }
    return [
      {
        label: t('game_close_action'),
        onClick: () => {
          playSfx('game_cancel');
          clearPrompt();
        },
        variant: 'secondary' as const,
      },
    ];
  };

  return (
    <div className="game-canvas">
      <div className="game-canvas__sr-text" role="status" aria-live="polite">
        {a11yAnnouncement}
      </div>
      <div className="game-canvas__sr-text">{t('game_sr_description')}</div>

      <div
        ref={containerRef}
        role="application"
        aria-label={t('game_map_label')}
        className="game-canvas__viewport"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            clearPrompt();
            setIsPaperScreenOpen(false);
            setIsAwardsOpen(false);
            setIsLogsOpen(false);
          }
          if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
            e.preventDefault();
          }
        }}
        style={{
          width: `min(92vw, 88vh * ${aspectRatio})`,
          height: `min(88vh, 92vw / ${aspectRatio})`,
          maxWidth: '720px',
          maxHeight: '800px',
          cursor: cursorType === 'pointer' ? `url('${cursorHand}'), pointer` : `url('${cursorPointer}'), auto`,
        }}
      >
        <div className="game-canvas__focus-hint">{t('game_keyboard_hint')}</div>

        <GameMap
          player={player}
          facing={facing}
          animationState={animationState}
          currentSprite={currentSprite}
          moveQueue={moveQueue}
          nearbyObject={nearbyObject}
          hoverPos={hoverPos}
          onInteraction={handleCanvasInteraction}
          onMouseMove={handleMouseMove}
          onMouseLeave={setHoverPosNull}
          mapLabel={t('game_map_label')}
          isNarrativeActive={!!gameEventMessage}
          discoveredIds={discoveredIds}
        />

        {xpToast && <div className="game-canvas__xp-toast">{xpToast}</div>}

        {gameStatus === 'start' && !showLevelSelection && (
          <div className="game-canvas__overlay game-canvas__overlay--start">
            <StartMenu
              onNavigate={onNavigate}
              onStart={() => {
                setShowLevelSelection(true);
                onNavigate?.('/modes');
              }}
            />
          </div>
        )}

        {gameStatus === 'start' && showLevelSelection && (
          <div className="game-canvas__overlay game-canvas__overlay--menu">
            <LevelSelectionScreen
              onSelectGame={() => {
                handleStartGame();
                onNavigate?.('/lab');
                setTimeout(() => setGameEventMessage(t('game_intro_controls_fun')), 250);
              }}
              onSelectDesktop={onLoginRequest}
              onSelectVideoGame={onVideoGameRequest}
              onSelectArcade={() => {
                playSfx('game_confirm');
                onNavigate?.('/arcade');
              }}
              onSelectCurriculum={() => {
                playSfx('game_confirm');
                if (onNavigate) onNavigate('/resume');
                else setIsPaperScreenOpen(true);
              }}
            />
          </div>
        )}

        {isPaperScreenOpen && (
          <div
            className="game-canvas__modal-backdrop"
            onClick={() => {
              playSfx('game_cancel');
              setIsPaperScreenOpen(false);
            }}
          >
            <div className="game-canvas__modal-inner" onClick={(e) => e.stopPropagation()}>
              <button
                className="game-canvas__modal-close"
                onClick={() => {
                  playSfx('game_cancel');
                  setIsPaperScreenOpen(false);
                }}
                aria-label="Close Resume"
              >
                <PixelIcon name="close" size={14} />
              </button>
              <PaperFold />
            </div>
          </div>
        )}

        {isAwardsOpen && (
          <div
            className="game-canvas__modal-backdrop"
            onClick={() => {
              playSfx('game_cancel');
              setIsAwardsOpen(false);
            }}
          >
            <div className="game-canvas__modal-window" onClick={(e) => e.stopPropagation()}>
              <div className="game-canvas__modal-titlebar">
                <span><PixelIcon name="trophy" size={14} /> HALL OF FAME — National Awards &amp; Photo Gallery</span>
                <button onClick={() => setIsAwardsOpen(false)} aria-label="Close"><PixelIcon name="close" size={12} /></button>
              </div>
              <div className="game-canvas__modal-body">
                <Suspense fallback={<p style={{ padding: 20, color: '#a7f3d0' }}>Loading Trophy Hall...</p>}>
                  <AwardsHall />
                </Suspense>
              </div>
            </div>
          </div>
        )}

        {isLogsOpen && (
          <div
            className="game-canvas__modal-backdrop"
            onClick={() => {
              playSfx('game_cancel');
              setIsLogsOpen(false);
            }}
          >
            <div className="game-canvas__modal-window" onClick={(e) => e.stopPropagation()}>
              <div className="game-canvas__modal-titlebar">
                <span><PixelIcon name="book" size={14} /> ENGINEERING LOGS — 10 Build Journals &amp; Field Notes</span>
                <button onClick={() => setIsLogsOpen(false)} aria-label="Close"><PixelIcon name="close" size={12} /></button>
              </div>
              <div className="game-canvas__modal-body">
                <Suspense fallback={<p style={{ padding: 20, color: '#a7f3d0' }}>Loading Logs...</p>}>
                  <DevLogsApp />
                </Suspense>
              </div>
            </div>
          </div>
        )}

        {gameStatus === 'playing' && allSynced && !dismissedVictory && !gameEventMessage && !isAwardsOpen && !isLogsOpen && !isPaperScreenOpen && (
          <div className="game-canvas__victory-banner" role="dialog" aria-label="100% Lab Synced">
            <div className="game-canvas__victory-title"><PixelIcon name="star" size={16} /> 100% LAB SYNCED — ALL 9 NODES DISCOVERED!</div>
            <p className="game-canvas__victory-desc">
              You unlocked Narain Karti’s entire Chennai builder lab. Open NARAIN.OS for Terminal &amp; Hairline rigs, or connect directly:
            </p>
            <div className="game-canvas__victory-actions">
              <a href={`mailto:${NARAIN_PROFILE.email}`} className="game-canvas__victory-btn is-primary">Email Narain</a>
              <a href={NARAIN_PROFILE.instagram} target="_blank" rel="noopener noreferrer" className="game-canvas__victory-btn">Instagram</a>
              <a href="/Narain_Karti_Resume.pdf" download className="game-canvas__victory-btn">Resume PDF</a>
              <button onClick={onLoginRequest} className="game-canvas__victory-btn">Boot NARAIN.OS</button>
              <button onClick={() => setDismissedVictory(true)} className="game-canvas__victory-btn">Close</button>
            </div>
          </div>
        )}

        {gameStatus === 'playing' && (
          <>
            {gameEventMessage && (
              <NarrativeOverlay
                key={gameEventMessage}
                speaker={speaker}
                isVisible={true}
                message={gameEventMessage}
                onClose={clearPrompt}
                actions={getOverlayActions()}
              />
            )}

            <GameHUD
              playerPos={player.position}
              discoveredIds={discoveredIds}
              onQuickJump={(nodeId) => triggerObjectEvent(nodeId)}
              onResetQuests={() => {
                setDismissedVictory(false);
                resetQuests();
              }}
              onReturnToMenu={() => {
                handleReturnToMenu();
                setShowLevelSelection(false);
                onNavigate?.('/modes');
              }}
            />

            {/* Touch D-Pad for mobile & tablet visitors */}
            {!gameEventMessage && !isAwardsOpen && !isLogsOpen && !isPaperScreenOpen && (
              <div className="game-canvas__touch-controls" aria-label="Touch controls">
                <div className="game-canvas__dpad">
                  <button type="button" onClick={() => movePlayer(0, -1)} aria-label="Move up">▲</button>
                  <div className="game-canvas__dpad-mid">
                    <button type="button" onClick={() => movePlayer(-1, 0)} aria-label="Move left">◀</button>
                    <button type="button" onClick={() => movePlayer(1, 0)} aria-label="Move right">▶</button>
                  </div>
                  <button type="button" onClick={() => movePlayer(0, 1)} aria-label="Move down">▼</button>
                </div>
                {nearbyObject && nearbyObject.isInteractive !== false && (
                  <button
                    type="button"
                    className="game-canvas__inspect-fab"
                    onClick={() => triggerObjectEvent(nearbyObject.id)}
                  >
                    Inspect {nearbyObject.label || nearbyObject.id}
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
