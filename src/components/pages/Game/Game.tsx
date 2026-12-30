import React from 'react';
import { GameCanvas } from '@organisms/GameCanvas/GameCanvas';
import './Game.css';

interface GameProps {
  routeView?: 'start' | 'modes' | 'lab';
  onNavigate?: (path: string, replace?: boolean) => void;
  onLoginRequest: () => void;
  onVideoGameRequest: () => void;
}

export const Game: React.FC<GameProps> = ({
  routeView = 'start',
  onNavigate,
  onLoginRequest,
  onVideoGameRequest,
}) => {
  return (
    <div className="game">
      <GameCanvas
        routeView={routeView}
        onNavigate={onNavigate}
        onLoginRequest={onLoginRequest}
        onVideoGameRequest={onVideoGameRequest}
      />
    </div>
  );
};

export default Game;
