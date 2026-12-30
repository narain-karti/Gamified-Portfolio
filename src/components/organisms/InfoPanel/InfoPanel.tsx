import React, { useState } from 'react';
import type { MemoryCardData } from '@/data/memoryCardsData';
import { useTranslation } from '@/context/LanguageContext';
import { useSound } from '@/context/SoundContext';
import './InfoPanel.css';

interface Props {
  selectedCard: MemoryCardData;
  isGenerating: boolean;
}

export const InfoPanel: React.FC<Props> = ({ selectedCard, isGenerating }) => {
  const { t } = useTranslation();
  const { playSfx } = useSound();
  const [showDossier, setShowDossier] = useState(false);

  const project = selectedCard.project;

  return (
    <div className="info-panel">
      <div className="info-panel__container">
        <div className="info-panel__inner" style={{ gap: '1rem', flexWrap: 'wrap' }}>
          <div className="info-panel__badge">
            <span>{selectedCard.badge || t('mc_slot_1')}</span>
          </div>

          {isGenerating ? (
            <div className="info-panel__loading">
              <span className="info-panel__loading-text">{t('mc_accessing')}</span>
              <div className="info-panel__loading-bar-wrapper">
                <div className="info-panel__loading-bar"></div>
              </div>
            </div>
          ) : selectedCard.type === 'empty' ? (
            <div className="info-panel__empty">
              <h1 className="info-panel__empty-title">{t('mc_empty_slot')}</h1>
              <p className="info-panel__empty-desc" dangerouslySetInnerHTML={{ __html: t('mc_empty_desc') }} />
            </div>
          ) : (
            <>
              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'flex-start', width: '100%' }}>
                {selectedCard.image && (
                  <img
                    src={selectedCard.image}
                    alt={selectedCard.title}
                    style={{
                      width: 'clamp(150px, 24vw, 240px)',
                      aspectRatio: '16 / 10',
                      objectFit: 'cover',
                      borderRadius: 6,
                      border: `2px solid ${selectedCard.color}`,
                      flexShrink: 0,
                    }}
                  />
                )}

                <div className="info-panel__game-info" style={{ flex: 1, minWidth: 220 }}>
                  <h1 className="info-panel__title" style={{ color: '#ecfdf5' }}>
                    {selectedCard.title}
                  </h1>
                  {project && (
                    <p style={{ color: '#6ee7b7', fontSize: '0.9rem', marginBottom: 8 }}>{project.subtitle}</p>
                  )}

                  <div className="info-panel__details-grid">
                    <span className="info-panel__label">{t('mc_tags')}:</span>
                    <span>{selectedCard.tags?.join(' · ') || 'N/A'}</span>

                    <span className="info-panel__label">KEY STAT:</span>
                    <span style={{ color: '#fde047', fontWeight: 700 }}>{selectedCard.size}</span>

                    <span className="info-panel__label">{t('mc_desc')}:</span>
                    <span className="info-panel__value">{selectedCard.description}</span>
                  </div>

                  {project && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          style={{
                            padding: '4px 10px',
                            background: 'rgba(15, 23, 42, 0.8)',
                            border: '1px solid rgba(110, 231, 183, 0.35)',
                            borderRadius: 5,
                            fontSize: '0.76rem',
                          }}
                        >
                          <strong style={{ color: '#6ee7b7' }}>{m.value}</strong>{' '}
                          <span style={{ color: '#cbd5e1' }}>{m.label}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="info-panel__actions" style={{ marginTop: 12, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {project && (
                      <button
                        onClick={() => {
                          playSfx('ui_click_retro');
                          setShowDossier(true);
                        }}
                        className="info-btn info-btn--primary"
                      >
                        {t('mc_play')}
                      </button>
                    )}
                    {selectedCard.linkToCode && (
                      <button
                        onClick={() => {
                          playSfx('ui_click_retro');
                          window.open(selectedCard.linkToCode, '_blank');
                        }}
                        className="info-btn"
                      >
                        {t('mc_view_code')}
                      </button>
                    )}
                    {project?.pypiUrl && (
                      <button
                        onClick={() => {
                          playSfx('ui_click_retro');
                          window.open(project.pypiUrl, '_blank');
                        }}
                        className="info-btn"
                      >
                        PyPI
                      </button>
                    )}
                    {project?.liveUrl && (
                      <button
                        onClick={() => {
                          playSfx('ui_click_retro');
                          window.open(project.liveUrl, '_blank');
                        }}
                        className="info-btn"
                        style={selectedCard.type === 'game' ? { background: '#f59e0b', color: '#090d13', borderColor: '#fde68a' } : undefined}
                      >
                        {selectedCard.type === 'game' ? '▶ Play Game' : 'Live Site'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Full Architecture Dossier Modal inside N-Station 2 */}
      {showDossier && project && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 200,
            background: 'rgba(5, 8, 13, 0.88)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 16,
          }}
          onClick={() => setShowDossier(false)}
        >
          <div
            style={{
              width: 'min(820px, 95vw)',
              maxHeight: '88vh',
              overflow: 'auto',
              background: '#0f1419',
              border: '3px solid #6ee7b7',
              borderRadius: 10,
              padding: 20,
              color: '#e2e8f0',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h2 style={{ color: '#6ee7b7', fontSize: '1.35rem', fontWeight: 700 }}>
                {project.number} · {project.title}
              </h2>
              <button
                onClick={() => setShowDossier(false)}
                style={{ padding: '4px 12px', background: '#1e293b', color: '#fff', border: '1px solid #6ee7b7', borderRadius: 4 }}
              >
                Close ✕
              </button>
            </div>
            <p style={{ color: '#fde68a', fontSize: '0.88rem', marginBottom: 12 }}>{project.subtitle}</p>
            <img
              src={project.image}
              alt={project.title}
              style={{ width: '100%', maxHeight: 280, objectFit: 'cover', borderRadius: 8, marginBottom: 14, border: '1px solid #334155' }}
            />
            {project.pipCommand && (
              <pre style={{ background: '#05080d', padding: '8px 12px', borderRadius: 6, color: '#6ee7b7', marginBottom: 12, fontFamily: 'var(--font-mono)' }}>
                $ {project.pipCommand}
              </pre>
            )}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10, marginBottom: 14 }}>
              <div style={{ background: '#151c24', padding: 12, borderRadius: 8, border: '1px solid #25333d' }}>
                <strong style={{ color: '#f59e0b', fontSize: '0.78rem' }}>PROBLEM</strong>
                <p style={{ fontSize: '0.86rem', marginTop: 4 }}>{project.problem}</p>
              </div>
              <div style={{ background: '#151c24', padding: 12, borderRadius: 8, border: '1px solid #25333d' }}>
                <strong style={{ color: '#6ee7b7', fontSize: '0.78rem' }}>KEY INSIGHT</strong>
                <p style={{ fontSize: '0.86rem', marginTop: 4 }}>{project.insight}</p>
              </div>
            </div>
            <h3 style={{ color: '#6ee7b7', fontSize: '0.95rem', marginBottom: 8 }}>ARCHITECTURE PIPELINE</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 8, marginBottom: 14 }}>
              {project.architectureSteps.map((st, idx) => (
                <div key={st.title} style={{ background: '#151c24', padding: 10, borderRadius: 6, borderLeft: '3px solid #34d399' }}>
                  <div style={{ fontSize: '0.72rem', color: '#fbbf24' }}>0{idx + 1} · {st.tech}</div>
                  <div style={{ fontWeight: 700, fontSize: '0.86rem', marginTop: 2 }}>{st.title}</div>
                  <p style={{ fontSize: '0.78rem', color: '#cbd5e1', marginTop: 3 }}>{st.desc}</p>
                </div>
              ))}
            </div>
            <p style={{ fontSize: '0.86rem', color: '#a7f3d0', fontStyle: 'italic' }}>
              <strong>What I learned:</strong> {project.whatILearned}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default InfoPanel;
