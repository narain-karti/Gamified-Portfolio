import React from 'react';
import { createPortal } from 'react-dom';
import type { MemoryCardData } from '@/data/memoryCardsData';
import { useSound } from '@/context/SoundContext';
import { PixelIcon } from '@atoms/PixelIcon/PixelIcon';

interface Props {
  selectedCard: MemoryCardData;
  isGenerating: boolean;
  onOpenDossier: (card: MemoryCardData) => void;
}

export const InfoPanel: React.FC<Props> = ({ selectedCard, isGenerating, onOpenDossier }) => {
  const { playSfx } = useSound();
  const project = selectedCard.project;
  const isGame = selectedCard.type === 'game';

  return (
    <section className="vault-preview" aria-label="Selected project preview">
      <div className="vault-preview__badge" style={{ borderColor: selectedCard.color, color: isGame ? '#fde047' : '#a7f3d0' }}>
        {selectedCard.badge || (isGame ? 'PLAYABLE GAME' : 'MEMORY BLOCK')}
      </div>

      {isGenerating ? (
        <div className="vault-preview__loading">
          <span>READING SAVE BLOCK...</span>
          <div className="vault-preview__loading-bar"><div /></div>
        </div>
      ) : selectedCard.type === 'empty' ? (
        <div className="vault-preview__empty">
          <h2>EMPTY SLOT — NEXT BUILD</h2>
          <p>Got an ambitious AI, systems, or game idea? Reach Narain at <strong>studyusage2008@gmail.com</strong> to fill this slot.</p>
        </div>
      ) : (
        <div className="vault-preview__body">
          {selectedCard.image && (
            <button
              type="button"
              onClick={() => project && onOpenDossier(selectedCard)}
              className="vault-preview__media"
              aria-label={`Inspect ${selectedCard.title}`}
              style={{ borderColor: selectedCard.color }}
            >
              <img src={selectedCard.image} alt={selectedCard.title} />
            </button>
          )}

          <div className="vault-preview__details">
            <div className="vault-preview__title-row">
              <h2>
                {isGame && <PixelIcon name="gamepad" size={20} />} {selectedCard.title}
              </h2>
              <span className="vault-preview__stat">{selectedCard.size}</span>
            </div>

            {project && <p className="vault-preview__subtitle">{project.subtitle}</p>}

            <p className="vault-preview__desc">{selectedCard.description}</p>

            {selectedCard.tags && selectedCard.tags.length > 0 && (
              <div className="vault-preview__tags">
                {selectedCard.tags.slice(0, 6).map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            )}

            {project && (
              <div className="vault-preview__metrics">
                {project.metrics.map((m) => (
                  <div key={m.label} className="vault-preview__metric">
                    <strong>{m.value}</strong>
                    <span>{m.label}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="vault-preview__actions">
              {project && (
                <button
                  type="button"
                  onClick={() => {
                    playSfx('ui_click_retro');
                    onOpenDossier(selectedCard);
                  }}
                  className="vault-btn vault-btn--emerald"
                >
                  View Dossier
                </button>
              )}
              {project?.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSfx('ui_click_retro')}
                  className={`vault-btn ${isGame ? 'vault-btn--amber' : 'vault-btn--slate'}`}
                >
                  {isGame ? <><PixelIcon name="play" size={12} /> Play Game ↗</> : 'Live Site ↗'}
                </a>
              )}
              {selectedCard.linkToCode && (
                <a
                  href={selectedCard.linkToCode}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSfx('ui_click_retro')}
                  className="vault-btn vault-btn--slate"
                >
                  GitHub ↗
                </a>
              )}
              {project?.pypiUrl && (
                <a
                  href={project.pypiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSfx('ui_click_retro')}
                  className="vault-btn vault-btn--slate"
                >
                  PyPI ↗
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

interface DossierModalProps {
  card: MemoryCardData;
  onClose: () => void;
}

export const DossierModal: React.FC<DossierModalProps> = ({ card, onClose }) => {
  const [copiedPip, setCopiedPip] = React.useState(false);
  const project = card.project;

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  if (!project) return null;
  const isGame = project.category === 'GAMES';

  const copyPip = () => {
    if (!project.pipCommand) return;
    navigator.clipboard?.writeText(project.pipCommand);
    setCopiedPip(true);
    setTimeout(() => setCopiedPip(false), 1800);
  };

  return createPortal(
    <div
      className="vault-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} Dossier`}
      onClick={onClose}
    >
      <article className="vault-modal" onClick={(e) => e.stopPropagation()}>
        <header className="vault-modal__header">
          <div className="vault-modal__head-text">
            <span className="vault-modal__eyebrow">
              {project.number} · {project.badge || project.category} · {project.year}
            </span>
            <h2>{project.title}</h2>
          </div>
          <button type="button" className="vault-modal__close" onClick={onClose} aria-label="Close dossier">
            <PixelIcon name="close" size={12} /> Close
          </button>
        </header>

        <div className="vault-modal__scroll">
          <p className="vault-modal__subtitle">{project.subtitle}</p>

          <div className="vault-modal__hero">
            <img
              src={project.id === 'vighnaharta' ? '/images/vighnaharta_showcase.jpg' : project.image}
              alt={project.title}
              style={project.id === 'vighnaharta' ? { objectFit: 'contain', background: '#05080d', maxHeight: 360 } : undefined}
            />
          </div>

          <div className="vault-modal__actions">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`vault-btn ${isGame ? 'vault-btn--amber' : 'vault-btn--emerald'}`}
              >
                {isGame ? <><PixelIcon name="play" size={12} /> Play Live Game ↗</> : 'Live Site ↗'}
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="vault-btn vault-btn--emerald">
                GitHub ↗
              </a>
            )}
            {project.pypiUrl && (
              <a href={project.pypiUrl} target="_blank" rel="noopener noreferrer" className="vault-btn vault-btn--amber">
                PyPI ↗
              </a>
            )}
            {project.pressLinks?.map((pl) => (
              <a key={pl.url} href={pl.url} target="_blank" rel="noopener noreferrer" className="vault-btn vault-btn--slate">
                {pl.outlet} ↗
              </a>
            ))}
          </div>

          {project.pipCommand && (
            <button type="button" onClick={copyPip} className="vault-modal__pip">
              <span>$ {project.pipCommand}</span>
              <strong>{copiedPip ? <><PixelIcon name="check" size={12} /> Copied</> : 'Copy'}</strong>
            </button>
          )}

          <div className="vault-modal__metrics">
            {project.metrics.map((m) => (
              <div key={m.label} className="vault-modal__metric-card">
                <div className="vault-modal__metric-val">{m.value}</div>
                <div className="vault-modal__metric-lbl">{m.label}</div>
                <div className="vault-modal__metric-note">{m.note}</div>
              </div>
            ))}
          </div>

          <div className="vault-modal__grid">
            <div className="vault-modal__box">
              <h3 style={{ color: '#fbbf24' }}>PROBLEM</h3>
              <p>{project.problem}</p>
            </div>
            <div className="vault-modal__box">
              <h3 style={{ color: '#60a5fa' }}>WHY IT MATTERS</h3>
              <p>{project.whyItMatters}</p>
            </div>
            <div className="vault-modal__box">
              <h3 style={{ color: '#6ee7b7' }}>MY CONTRIBUTION</h3>
              <p>{project.contribution}</p>
            </div>
            <div className="vault-modal__box">
              <h3 style={{ color: '#c4b5fd' }}>KEY INSIGHT</h3>
              <p>{project.insight}</p>
            </div>
          </div>

          <h3 className="vault-modal__section-title">ARCHITECTURE PIPELINE</h3>
          <div className="vault-modal__pipeline">
            {project.architectureSteps.map((st, idx) => (
              <div key={st.title} className="vault-modal__step">
                <span className="vault-modal__step-num">0{idx + 1} · {st.tech}</span>
                <strong>{st.title}</strong>
                <p>{st.desc}</p>
              </div>
            ))}
          </div>

          {project.videoUrl && (
            <div className="vault-modal__video">
              <iframe src={project.videoUrl} title={project.title} allowFullScreen />
            </div>
          )}

          <div className="vault-modal__lesson">
            <strong>What I Learned:</strong> {project.whatILearned}
          </div>
        </div>
      </article>
    </div>,
    document.body
  );
};

export default InfoPanel;
