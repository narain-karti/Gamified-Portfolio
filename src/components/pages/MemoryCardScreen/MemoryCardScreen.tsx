import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useSound } from '@/context/SoundContext';
import { MEMORY_CARDS, type MemoryCardData } from '@/data/memoryCardsData';
import { CRTShutdownEffect } from '@/components/atoms/CRTShutdownEffect/CRTShutdownEffect';
import { PixelIcon } from '@atoms/PixelIcon/PixelIcon';
import MemoryCardItem from '@/components/molecules/MemoryCardItem/MemoryCardItem';
import InfoPanel, { DossierModal } from '@/components/organisms/InfoPanel/InfoPanel';

import './MemoryCardScreen.css';

interface MemoryCardScreenProps {
  onBack?: () => void;
  initialProjectId?: string;
  onNavigate?: (path: string, replace?: boolean) => void;
}

const FILTER_TABS = [
  'ALL',
  'GAMES',
  'AI_ML',
  'DATA_ENGINE',
  'AGENTS',
  'VISION',
  'FULL_STACK',
  'SPACE',
  'REPOS',
] as const;

const MemoryCardScreen: React.FC<MemoryCardScreenProps> = ({
  onBack,
  initialProjectId,
  onNavigate,
}) => {
  const { playSfx } = useSound();
  const [filter, setFilter] = useState<string>('ALL');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [dossierCard, setDossierCard] = useState<MemoryCardData | null>(null);
  const [isExiting, setIsExiting] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const filteredCards = useMemo(() => {
    if (filter === 'ALL') return MEMORY_CARDS;
    if (filter === 'REPOS') return MEMORY_CARDS.filter((c) => c.type === 'config');
    return MEMORY_CARDS.filter((c) => c.project?.category === filter);
  }, [filter]);

  const safeIndex = Math.min(selectedIndex, Math.max(0, filteredCards.length - 1));
  const selectedCard = filteredCards[safeIndex] ?? MEMORY_CARDS[0];

  // Deep-link support: /vault/<project-id>
  useEffect(() => {
    if (!initialProjectId) return;
    const target = initialProjectId.toLowerCase();
    const idx = MEMORY_CARDS.findIndex((c) => c.id.toLowerCase() === target);
    if (idx >= 0) {
      setFilter('ALL');
      setSelectedIndex(idx);
      if (MEMORY_CARDS[idx].project) {
        setDossierCard(MEMORY_CARDS[idx]);
      }
    }
  }, [initialProjectId]);

  const handleBack = useCallback(() => {
    if (dossierCard) {
      setDossierCard(null);
      onNavigate?.('/vault', true);
      return;
    }
    if (isExiting) return;
    playSfx('system_shutdown');
    setIsExiting(true);
    setTimeout(() => {
      onBack?.();
    }, 350);
  }, [dossierCard, isExiting, onBack, onNavigate, playSfx]);

  const openDossier = useCallback(
    (card: MemoryCardData) => {
      if (!card.project) return;
      setDossierCard(card);
      onNavigate?.(`/vault/${card.id}`);
    },
    [onNavigate]
  );

  const closeDossier = useCallback(() => {
    setDossierCard(null);
    onNavigate?.('/vault', true);
  }, [onNavigate]);

  const handleCardClick = useCallback(
    (card: MemoryCardData) => {
      playSfx('click');
      if (card.type === 'empty') {
        setIsGenerating(true);
        setTimeout(() => {
          setIsGenerating(false);
          playSfx('memory_save_success');
        }, 700);
      } else if (card.project) {
        // Clicking the already-selected card opens its dossier directly
        if (card.id === selectedCard.id) {
          openDossier(card);
        }
      } else if (card.linkToPlay) {
        window.open(card.linkToPlay, '_blank');
      }
    },
    [openDossier, playSfx, selectedCard.id]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (dossierCard) return; // DossierModal owns Escape
      if (e.key === 'Escape') {
        handleBack();
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        setSelectedIndex((i) => Math.min(filteredCards.length - 1, i + 1));
        playSfx('hover');
      } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        setSelectedIndex((i) => Math.max(0, i - 1));
        playSfx('hover');
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (selectedCard.project) openDossier(selectedCard);
        else if (selectedCard.linkToPlay) window.open(selectedCard.linkToPlay, '_blank');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [dossierCard, filteredCards.length, handleBack, openDossier, playSfx, selectedCard]);

  return (
    <div className="mc-screen">
      <CRTShutdownEffect isActive={isExiting} />

      {/* Top Navigation & Filters */}
      <header className="vault-topbar">
        <div className="vault-topbar__left">
          <button type="button" className="vault-topbar__back" onClick={handleBack}>
            ← Lab
          </button>
          <span className="vault-topbar__brand">N-STATION 2 · PROJECT VAULT</span>
        </div>

        <nav className="vault-filters" aria-label="Filter projects">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => {
                setFilter(tab);
                setSelectedIndex(0);
                playSfx('ui_click_retro');
              }}
              className={`vault-filter-btn ${filter === tab ? 'is-active' : ''}`}
            >
              {tab === 'GAMES' ? <><PixelIcon name="gamepad" size={12} /> GAMES</> : tab}
            </button>
          ))}
        </nav>
      </header>

      {/* Isolated Scrollable Workspace — ZERO overlaps! */}
      <main className="vault-scroll-body">
        <div className="vault-container">
          <InfoPanel
            selectedCard={selectedCard}
            isGenerating={isGenerating}
            onOpenDossier={openDossier}
          />

          <div className="vault-grid-header">
            <span>MEMORY CARDS · {filteredCards.length} ITEMS</span>
            <span className="vault-grid-hint">Tap a card to preview · Tap again or press Enter for dossier</span>
          </div>

          <div className="vault-grid">
            {filteredCards.map((card, index) => (
              <MemoryCardItem
                key={card.id}
                card={card}
                isSelected={safeIndex === index}
                onSelect={() => setSelectedIndex(index)}
                onClick={() => handleCardClick(card)}
              />
            ))}
          </div>
        </div>
      </main>

      {/* Non-overlapping Static Bottom Control Bar */}
      <footer className="vault-footer">
        <div className="vault-footer__hints">
          <button
            type="button"
            className="vault-footer__btn"
            onClick={() => {
              if (selectedCard.project) openDossier(selectedCard);
              else if (selectedCard.linkToPlay) window.open(selectedCard.linkToPlay, '_blank');
            }}
          >
            <kbd>X</kbd> {selectedCard.project ? 'Dossier' : 'Open'}
          </button>
          <button type="button" className="vault-footer__btn" onClick={handleBack}>
            <kbd>△</kbd> Back
          </button>
          <span className="vault-footer__hint-text"><kbd>←/→</kbd> Browse</span>
        </div>
        <span className="vault-footer__count">
          {safeIndex + 1} / {filteredCards.length} · /vault
        </span>
      </footer>

      {/* Portal Dossier Modal (always on top at z-index 99999!) */}
      {dossierCard && <DossierModal card={dossierCard} onClose={closeDossier} />}
    </div>
  );
};

export default MemoryCardScreen;
