import React from 'react';
import type { MemoryCardData } from '@/data/memoryCardsData';
import { getMemoryCardImage } from '@/data/memoryCardsData';

interface Props {
  card: MemoryCardData;
  isSelected: boolean;
  onSelect: () => void;
  onClick: () => void;
}

const MemoryCardItem: React.FC<Props> = ({ card, isSelected, onSelect, onClick }) => {
  return (
    <button
      type="button"
      className={`vault-card ${isSelected ? 'is-selected' : ''} ${card.type === 'empty' ? 'is-empty' : ''} ${card.type === 'game' ? 'is-game' : ''}`}
      onMouseEnter={onSelect}
      onFocus={onSelect}
      onClick={() => {
        onSelect();
        onClick();
      }}
      style={{ '--card-accent': card.color } as React.CSSProperties}
    >
      {card.type === 'empty' ? (
        <div className="vault-card__empty">+ OPEN SLOT</div>
      ) : (
        <div className="vault-card__img-wrap">
          <img src={getMemoryCardImage(card)} alt={card.title} loading="lazy" />
          {card.type === 'game' && <span className="vault-card__pill">GAME</span>}
        </div>
      )}
      <span className="vault-card__title">{card.title}</span>
      <span className="vault-card__size">{card.size}</span>
    </button>
  );
};

export default MemoryCardItem;
