import React from 'react';
import type { WorldEntityConfig, SpriteAsset } from '@/interfaces/constants';
import { PixelIcon } from '@atoms/PixelIcon/PixelIcon';
import { CANVAS_WIDTH, CANVAS_HEIGHT, SPRITES } from '@/interfaces/constants';
import './WorldEntity.css';

interface WorldEntityProps {
  object: WorldEntityConfig;
  sprite: string | SpriteAsset;
  isDiscovered?: boolean;
  isNearby?: boolean;
}

const SHEET_TYPES = new Set(['kbot', 'trophy', 'coffee', 'logbook', 'backpack']);

export const WorldEntity: React.FC<WorldEntityProps> = ({
  object,
  sprite,
  isDiscovered = false,
  isNearby = false,
}) => {
  const isSpriteSheet = SHEET_TYPES.has(object.type);
  const [showLoveIcon, setShowLoveIcon] = React.useState(false);

  const handleInteraction = () => {
    if (showLoveIcon || (object.type !== 'kbot' && object.type !== 'coffee')) return;
    setShowLoveIcon(true);
    setTimeout(() => setShowLoveIcon(false), 1800);
  };

  const getBgStyle = (s: string | SpriteAsset | undefined) => {
    if (!s) return {};
    if (typeof s === 'string') return { backgroundImage: `url(${s})` };
    if (s.webp) {
      return {
        backgroundImage: `image-set(url("${s.webp}") type("image/webp"), url("${s.png}") type("image/png"))`,
      };
    }
    return { backgroundImage: `url(${s.png})` };
  };

  const loveIconSprite = SPRITES.loveIcon as SpriteAsset;

  return (
    <div
      className={`world-entity world-entity--${object.id} world-entity--${object.type} ${isNearby ? 'world-entity--nearby' : ''}`}
      onClick={isSpriteSheet ? handleInteraction : undefined}
      style={{
        left: `${(object.position.x / CANVAS_WIDTH) * 100}%`,
        top: `${(object.position.y / CANVAS_HEIGHT) * 100}%`,
        width: `${(object.size.x / CANVAS_WIDTH) * 100}%`,
        height: `${(object.size.y / CANVAS_HEIGHT) * 100}%`,
        zIndex: object.zIndex ?? 20,
        pointerEvents: object.isInteractive === false ? 'none' : 'auto',
      }}
    >
      {/* Floating quest status marker above interactive stations */}
      {object.isInteractive !== false && object.label && (
        <div
          className={`world-entity__badge ${isNearby ? 'world-entity__badge--nearby' : ''} ${isDiscovered ? 'world-entity__badge--done' : ''}`}
        >
          {isNearby ? `[E] ${object.label}` : isDiscovered ? <><PixelIcon name="check" size={9} /> {object.label}</> : <><PixelIcon name="diamond" size={8} /> {object.label}</>}
        </div>
      )}

      {showLoveIcon && (
        <div className="world-entity__love-icon" style={getBgStyle(loveIconSprite)} />
      )}

      {sprite &&
        (isSpriteSheet ? (
          <div
            className="world-entity__sprite"
            style={getBgStyle(sprite)}
            role="img"
            aria-label={object.label || object.type}
          />
        ) : typeof sprite === 'string' ? (
          <img src={sprite} alt={object.label || object.type} className="world-entity__image" />
        ) : (
          <picture>
            {sprite.webp && <source srcSet={sprite.webp} type="image/webp" />}
            <img src={sprite.png} alt={object.label || object.type} className="world-entity__image" />
          </picture>
        ))}
    </div>
  );
};
