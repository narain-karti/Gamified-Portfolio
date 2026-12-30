import React from 'react';
import NarainPhoto from '@assets/images/game/hud-me1.png';
import NarainPhotoWebP from '@assets/images/game/hud-me1.webp';
import { useTranslation } from '@/context/LanguageContext';
import './NarrativeOverlay.css';

interface NarrativeAction {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
}

interface NarrativeOverlayProps {
  speaker?: string;
  message: string | null;
  isVisible: boolean;
  actions?: readonly NarrativeAction[];
  onClose?: () => void;
}

export const NarrativeOverlay: React.FC<NarrativeOverlayProps> = ({
  speaker = 'Narain Karti',
  message,
  isVisible,
  actions = [],
}) => {
  const { t } = useTranslation();
  const firstButtonRef = React.useRef<HTMLButtonElement>(null);
  const [displayed, setDisplayed] = React.useState('');
  const [doneTyping, setDoneTyping] = React.useState(false);

  React.useEffect(() => {
    if (!isVisible || !message) return;
    setDisplayed('');
    setDoneTyping(false);
    let idx = 0;
    const interval = setInterval(() => {
      idx++;
      setDisplayed(message.slice(0, idx));
      if (idx >= message.length) {
        setDoneTyping(true);
        clearInterval(interval);
      }
    }, 16);
    return () => clearInterval(interval);
  }, [message, isVisible]);

  React.useEffect(() => {
    if (isVisible && actions.length > 0) {
      const timer = setTimeout(() => firstButtonRef.current?.focus(), 60);
      return () => clearTimeout(timer);
    }
  }, [isVisible, actions]);

  if (!isVisible || !message) return null;

  const revealAll = () => {
    if (!doneTyping) {
      setDisplayed(message);
      setDoneTyping(true);
    }
  };

  return (
    <div
      className="narrative-overlay"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        e.stopPropagation();
        revealAll();
      }}
    >
      <div className="narrative-overlay__wrapper">
        <div className="narrative-overlay__character-container">
          <picture>
            <source srcSet={NarainPhotoWebP} type="image/webp" />
            <img
              src={NarainPhoto}
              alt={t('narrative_avatar_alt')}
              className="narrative-overlay__character-image"
            />
          </picture>
        </div>

        <div className="narrative-overlay__dialogue-box">
          <h3 className="narrative-overlay__name">{speaker}</h3>
          <div className="narrative-overlay__content">
            <p className="narrative-overlay__text">
              {displayed}
              <span className="narrative-overlay__cursor">_</span>
            </p>

            {actions.length > 0 && (
              <div className="narrative-overlay__actions">
                {actions.map((action, index) => (
                  <button
                    key={index}
                    ref={index === 0 ? firstButtonRef : null}
                    onClick={(e) => {
                      e.stopPropagation();
                      action.onClick();
                    }}
                    className={`narrative-overlay__btn narrative-overlay__btn--${action.variant || 'primary'}`}
                  >
                    {action.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
