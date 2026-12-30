import React from 'react';
import type { MemoryCardData } from '@/data/memoryCardsData';
import { getMemoryCardImage } from '@/data/memoryCardsData';
import './MemoryCardItem.css';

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
      className={`mc-card ${isSelected ? 'mc-card--selected' : ''} ${card.type === 'empty' ? 'mc-card--empty' : ''}`}
      onMouseEnter={onSelect}
      onFocus={onSelect}
      onClick={() => {
        onSelect();
        onClick();
      }}
      style={{
        borderColor: isSelected ? '#6ee7b7' : card.color,
        padding: 6,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 4,
        background: card.type === 'empty' ? 'rgba(15, 23, 42, 0.5)' : 'rgba(15, 20, 25, 0.92)',
        borderRadius: 6,
        overflow: 'hidden',
      }}
    >
      {card.type === 'empty' ? (
        <div style={{ width: '100%', aspectRatio: '16/10', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b', fontSize: 11 }}>
          + EMPTY
        </div>
      ) : (
        <img
          src={getMemoryCardImage(card)}
          alt={card.title}
          style={{ width: '100%', aspectRatio: '16 / 10', objectFit: 'cover', borderRadius: 4 }}
        />
      )}
      <span style={{ fontSize: 11, fontWeight: 700, color: isSelected ? '#6ee7b7' : '#e2e8f0', textAlign: 'center', lineHeight: 1.15 }}>
        {card.title}
      </span>
      <span style={{ fontSize: 9, color: '#fbbf24' }}>{card.size}</span>
    </button>
  );
};

export default MemoryCardItem;
