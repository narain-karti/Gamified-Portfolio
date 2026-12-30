import React, { useState, useEffect } from 'react';
import { useSound } from '@/context/SoundContext';
import { useOS } from '@/context/OSContext';
import { APP_IDS } from '@/data/appIds';
import { NARAIN_PROFILE, BUILDER_PRINCIPLES, RESEARCH_DIRECTIONS } from '@/data/portfolio-data';
import { PixelIcon, type PixelIconName } from '@atoms/PixelIcon/PixelIcon';
import './Welcome.css';

type Tab = 'overview' | 'story' | 'principles' | 'research';

export const Welcome: React.FC = () => {
  const { playSound } = useSound();
  const { openWindow, getAppById } = useOS();
  const [activeTab, setActiveTab] = useState<Tab>('overview');

  useEffect(() => {
    playSound('success');
  }, [playSound]);

  const launch = (id: string) => {
    const app = getAppById(id);
    if (app) openWindow(app);
  };

  return (
    <div style={{ padding: 16, background: '#0f1419', color: '#e2e8f0', minHeight: '100%', overflowY: 'auto' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center', marginBottom: 14, background: '#151c24', border: '1px solid #25333d', borderRadius: 12, padding: 14 }}>
        <img
          src="/images/narain_hoodie.jpg"
          alt="Narain Karti"
          style={{ width: 78, height: 78, borderRadius: 10, objectFit: 'cover', objectPosition: 'center 15%', border: '2px solid #6ee7b7' }}
        />
        <div style={{ flex: 1, minWidth: 200 }}>
          <div style={{ fontSize: '0.7rem', color: '#fbbf24', letterSpacing: '0.08em' }}>NARAIN.OS v2.6 · CHENNAI, INDIA</div>
          <h1 style={{ fontSize: '1.35rem', fontWeight: 700, color: '#f8fafc' }}>{NARAIN_PROFILE.name}</h1>
          <p style={{ fontSize: '0.82rem', color: '#6ee7b7' }}>{NARAIN_PROFILE.role}</p>
        </div>
        <img
          src="/assets/sticker_portrait.png"
          alt="Narain Pixel Sticker"
          style={{ width: 58, height: 58, objectFit: 'contain' }}
        />
      </div>

      {/* Quick Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 8, marginBottom: 14 }}>
        {[
          { val: '₹10L+*', label: 'AxoWeb Revenue' },
          { val: '₹3,00,000', label: 'OpenAI Runner-Up' },
          { val: '12 Builds', label: 'AI, Systems & Games' },
          { val: '2,500+*', label: 'datadoc-cli Installs' },
          { val: '9.2 CGPA', label: 'NIAT × IIT Madras' },
        ].map((s) => (
          <div key={s.label} style={{ background: '#151c24', border: '1px solid #25333d', borderRadius: 8, padding: '8px 10px', textAlign: 'center' }}>
            <div style={{ fontSize: '1rem', fontWeight: 700, color: '#6ee7b7' }}>{s.val}</div>
            <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
        {[
          { id: 'overview', label: 'Quick Launch' },
          { id: 'story', label: 'My Story' },
          { id: 'principles', label: 'Principles & Pillars' },
          { id: 'research', label: 'Research Tracks' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id as Tab)}
            style={{
              padding: '5px 12px',
              borderRadius: 6,
              fontSize: '0.8rem',
              fontWeight: 700,
              background: activeTab === tab.id ? '#34d399' : '#151c24',
              color: activeTab === tab.id ? '#090d13' : '#e2e8f0',
              border: '1px solid #25333d',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <div>
          <p style={{ fontSize: '0.9rem', color: '#cbd5e1', lineHeight: 1.55, marginBottom: 12 }}>
            {NARAIN_PROFILE.positioningStatement}
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 8 }}>
            {([
              { id: APP_IDS.PROJECTS, icon: 'rocket', label: 'Projects Vault', sub: '12 builds & games' },
              { id: APP_IDS.AWARDS, icon: 'trophy', label: 'Awards Hall', sub: '5 wins + photo gallery' },
              { id: APP_IDS.LOGS, icon: 'book', label: 'Dev Logs', sub: '10 commit journals' },
              { id: APP_IDS.TERMINAL, icon: 'terminal', label: 'Terminal', sub: 'Try `neofetch`' },
              { id: APP_IDS.EXPLORER, icon: 'globe', label: 'NarainWeb', sub: 'Full profile & stack' },
              { id: APP_IDS.HAIRLINE, icon: 'diamond', label: 'Hairline Lab', sub: 'Isometric live rigs' },
              { id: APP_IDS.MESSENGER, icon: 'chat', label: 'NarainChat', sub: 'Chat with Narain & K-Bot' },
              { id: APP_IDS.RESUME, icon: 'doc', label: 'Resume Hub', sub: 'PDF download + PyPI' },
            ] as { id: string; icon: PixelIconName; label: string; sub: string }[]).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => launch(item.id)}
                style={{ background: '#151c24', border: '1px solid #25333d', borderRadius: 8, padding: '10px 12px', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: 3 }}
              >
                <div style={{ fontWeight: 700, color: '#f8fafc', fontSize: '0.88rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <PixelIcon name={item.icon} size={14} /> {item.label}
                </div>
                <div style={{ color: '#6ee7b7', fontSize: '0.72rem' }}>{item.sub}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'story' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {NARAIN_PROFILE.bioParagraphs.map((para, i) => (
            <p key={i} style={{ background: '#151c24', border: '1px solid #25333d', borderRadius: 8, padding: 12, fontSize: '0.88rem', lineHeight: 1.6, color: '#e2e8f0' }}>
              <span style={{ color: '#fbbf24', fontWeight: 700, marginRight: 6 }}>0{i + 1}</span>
              {para}
            </p>
          ))}
        </div>
      )}

      {activeTab === 'principles' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 8 }}>
            {BUILDER_PRINCIPLES.map((p) => (
              <div key={p.number} style={{ background: '#151c24', border: '1px solid #25333d', borderRadius: 8, padding: 10 }}>
                <div style={{ fontSize: '0.7rem', color: '#fbbf24', fontWeight: 700 }}>{p.number}</div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#6ee7b7', marginBottom: 4 }}>{p.title}</div>
                <p style={{ fontSize: '0.78rem', color: '#cbd5e1', lineHeight: 1.45 }}>{p.description}</p>
              </div>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 8 }}>
            {NARAIN_PROFILE.threePillars.map((pil) => (
              <div key={pil.title} style={{ background: '#151c24', borderLeft: '3px solid #34d399', borderRadius: 6, padding: 10 }}>
                <div style={{ fontWeight: 700, fontSize: '0.84rem', color: '#f8fafc', marginBottom: 4 }}>{pil.title}</div>
                <p style={{ fontSize: '0.76rem', color: '#cbd5e1' }}>{pil.detail}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'research' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 10 }}>
          {RESEARCH_DIRECTIONS.map((dir) => (
            <div key={dir.id} style={{ background: '#151c24', border: '1px solid #25333d', borderRadius: 8, padding: 12 }}>
              <span style={{ fontSize: '0.68rem', color: dir.status === 'Validated System' ? '#6ee7b7' : '#fbbf24', fontWeight: 700 }}>{dir.status}</span>
              <h3 style={{ fontSize: '0.92rem', fontWeight: 700, color: '#f8fafc', margin: '4px 0' }}>{dir.title}</h3>
              <p style={{ fontSize: '0.78rem', color: '#cbd5e1', lineHeight: 1.45, marginBottom: 6 }}>{dir.summary}</p>
              <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>{dir.focusAreas.join(' · ')}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
