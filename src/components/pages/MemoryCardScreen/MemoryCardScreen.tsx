import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from '@/context/LanguageContext';
import { useSound } from '@/context/SoundContext';
import { MEMORY_CARDS } from '@/data/memoryCardsData';
import { useMemoryCardNavigation } from '@/hooks/useMemoryCardNavigation';
import { CRTShutdownEffect } from '@/components/atoms/CRTShutdownEffect/CRTShutdownEffect';
import MemoryCardItem from '@/components/molecules/MemoryCardItem/MemoryCardItem';
import InfoPanel from '@/components/organisms/InfoPanel/InfoPanel';
import RetroControls from '@/components/molecules/RetroControls/RetroControls';

import './MemoryCardScreen.css';

interface MemoryCardScreenProps {
    onBack?: () => void;
}

const MemoryCardScreen: React.FC<MemoryCardScreenProps> = ({ onBack }) => {
    const { language } = useTranslation();
    const { playSfx } = useSound();
    const [selectedIndex, setSelectedIndex] = useState(0);
    const isHandlingRef = useRef(false);

    const [isExiting, setIsExiting] = useState(false);

    const [viewMode, setViewMode] = useState<'grid' | 'detail'>('grid');
    const [isGenerating, setIsGenerating] = useState(false);


    const gridRef = useRef<HTMLDivElement>(null);

    const handleBack = () => {
        if (isExiting) return;
        playSfx('system_shutdown');
        setIsExiting(true);
        setTimeout(() => {
            if (onBack) onBack();
        }, 700);
    };

    const filteredCards = React.useMemo(() => {
        void language;
        return MEMORY_CARDS;
    }, [language]);

    // Reset selection if out of bounds (when filtering changes list size, though it shouldn't ideally)
    useEffect(() => {
        if (selectedIndex >= filteredCards.length) {
            setSelectedIndex(0);
        }
    }, [filteredCards.length, selectedIndex]);

    useMemoryCardNavigation({
        cards: filteredCards,
        selectedIndex,
        setSelectedIndex,
        viewMode,
        setViewMode,
        onBack: handleBack,
    });


    const handleInteraction = () => {
        playSfx('click');
        const card = filteredCards[selectedIndex];

        if (card.type === 'empty') {
            if (isHandlingRef.current) return;
            isHandlingRef.current = true;
            setIsGenerating(true);

            setTimeout(() => {
                setIsGenerating(false);
                isHandlingRef.current = false;
                playSfx('memory_save_success');
            }, 1000);
        }
    };

    const handleEnter = () => {
        const card = filteredCards[selectedIndex];
        if (card.linkToPlay) {
            playSfx('click');
            window.open(card.linkToPlay, '_blank');
        } else {
            handleInteraction();
        }
    };


    useEffect(() => {
        const handleActionKey = (e: KeyboardEvent) => {
            if (e.key === 'Enter' || e.key === ' ') {
                handleEnter();
            }
        };

        window.addEventListener('keydown', handleActionKey);
        return () => window.removeEventListener('keydown', handleActionKey);
    }, [selectedIndex, filteredCards]); // Added filteredCards dependency


    return (
        <div className="mc-screen">
            <CRTShutdownEffect isActive={isExiting} />

            <div className="mc-screen__bg" />

            <div className="mc-screen__info-wrapper">
                <InfoPanel
                    selectedCard={filteredCards[selectedIndex]}
                    isGenerating={isGenerating}
                />
            </div>

            <div className="mc-screen__content">
                <div
                    ref={gridRef}
                    className="mc-grid"
                >
                    {filteredCards.map((card, index) => (
                        <MemoryCardItem
                            key={card.id}
                            card={card}
                            isSelected={selectedIndex === index}
                            onSelect={() => setSelectedIndex(index)}
                            onClick={handleInteraction}
                        />
                    ))}
                </div>
            </div>

            <RetroControls
                onSelect={handleEnter}
                onBack={handleBack}
            />
        </div>
    );
};

export default MemoryCardScreen;