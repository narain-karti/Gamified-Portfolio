import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { GameCanvas } from '../GameCanvas';

vi.mock('@context/LanguageContext', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

vi.mock('@/context/SettingsContext', () => ({
  useSettings: () => ({ crtEnabled: true, toggleCrt: vi.fn() }),
}));

vi.mock('@/context/SoundContext', () => ({
  useSound: () => ({
    playMusic: vi.fn(),
    stopMusic: vi.fn(),
    playSfx: vi.fn(),
    toggleMute: vi.fn(),
    isMuted: false,
  }),
}));

vi.mock('@/hooks/game/useGameLogic', () => ({
  useGameLogic: () => ({
    gameStatus: 'playing',
    setGameStatus: vi.fn(),
    player: { position: { x: 0, y: 0 }, size: { x: 1, y: 1 } },
    facing: 'down',
    animationState: 'idle',
    moveQueue: [],
    gameEventMessage: null,
    setGameEventMessage: vi.fn(),
    activePrompt: null,
    clearPrompt: vi.fn(),
    discoveredIds: ['kbot'],
    xpToast: null,
    resetQuests: vi.fn(),
    triggerObjectEvent: vi.fn(),
    a11yAnnouncement: '',
    movePlayer: vi.fn(),
    handleStartGame: vi.fn(),
    handleReturnToMenu: vi.fn(),
    handleCanvasInteraction: vi.fn(),
    nearbyObject: null,
    hoverPos: null,
    handleMouseMove: vi.fn(),
    setHoverPosNull: vi.fn(),
  }),
}));

describe('GameCanvas', () => {
  it('renders without crashing', () => {
    render(<GameCanvas onLoginRequest={vi.fn()} onVideoGameRequest={vi.fn()} />);
    expect(screen.getByRole('application')).toBeInTheDocument();
    expect(screen.getByText('1/9 NODES')).toBeInTheDocument();
  });

  it('renders the game map', () => {
    render(<GameCanvas onLoginRequest={vi.fn()} onVideoGameRequest={vi.fn()} />);
    const maps = screen.getAllByLabelText('game_map_label');
    expect(maps.length).toBeGreaterThan(0);
    expect(maps[0]).toBeInTheDocument();
  });
});
