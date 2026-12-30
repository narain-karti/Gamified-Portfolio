import React, { useState } from 'react';

const ARTIFACTS = [
  { id: 'rig', label: 'Terminal Rig (Isometric)', src: '/hairline-terminal-rig.html', desc: 'Interactive pointer-reactive isometric console rig built on Hairline.' },
  { id: 'quorum', label: 'Quorum Dialectic Ring', src: '/hairline-quorum-ring.html', desc: '6-persona adversarial executive debate ring representing Quorum.' },
  { id: 'svg', label: 'Terminal Telemetry SVG', src: '/assets/terminal_profile.svg', desc: 'Live-styled GitHub/systems terminal telemetry snapshot.' },
];

export const HairlineLab: React.FC = () => {
  const [active, setActive] = useState(ARTIFACTS[0]);

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#0f1419', color: '#e2e8f0' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, padding: 10, borderBottom: '1px solid #25333d', alignItems: 'center' }}>
        {ARTIFACTS.map((a) => (
          <button
            key={a.id}
            type="button"
            onClick={() => setActive(a)}
            style={{
              padding: '5px 12px',
              borderRadius: 6,
              fontSize: '0.78rem',
              fontWeight: 700,
              background: active.id === a.id ? '#34d399' : '#151c24',
              color: active.id === a.id ? '#090d13' : '#e2e8f0',
              border: '1px solid #25333d',
            }}
          >
            {a.label}
          </button>
        ))}
        <a
          href={active.src}
          target="_blank"
          rel="noopener noreferrer"
          style={{ marginLeft: 'auto', fontSize: '0.76rem', color: '#6ee7b7', textDecoration: 'none' }}
        >
          Open Fullscreen ↗
        </a>
      </div>
      <div style={{ padding: '6px 12px', fontSize: '0.76rem', color: '#94a3b8', borderBottom: '1px solid #1e293b' }}>
        {active.desc}
      </div>
      <div style={{ flex: 1, minHeight: 0, background: '#0a0d12', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {active.id === 'svg' ? (
          <img src={active.src} alt={active.label} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', padding: 12 }} />
        ) : (
          <iframe src={active.src} title={active.label} style={{ width: '100%', height: '100%', border: 0 }} />
        )}
      </div>
    </div>
  );
};
