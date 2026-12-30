import React, { useState } from 'react';
import { FLAGSHIP_PROJECTS, OTHER_REPOS, type WorkProject } from '@/data/portfolio-data';
import { PixelIcon } from '@atoms/PixelIcon/PixelIcon';

const CATEGORIES = ['ALL', 'GAMES', 'AI_ML', 'DATA_ENGINE', 'AGENTS', 'VISION', 'FULL_STACK', 'SPACE'] as const;

export const ProjectsVault: React.FC = () => {
  const [selected, setSelected] = useState<WorkProject | null>(null);
  const [cat, setCat] = useState<string>('ALL');

  const visible = cat === 'ALL' ? FLAGSHIP_PROJECTS : FLAGSHIP_PROJECTS.filter((p) => p.category === cat);

  if (selected) {
    return (
      <div style={{ padding: 16, background: '#0f1419', color: '#e2e8f0', minHeight: '100%', overflowY: 'auto' }}>
        <button
          type="button"
          onClick={() => setSelected(null)}
          style={{ marginBottom: 12, padding: '5px 12px', background: '#151c24', color: '#6ee7b7', border: '1px solid #6ee7b7', borderRadius: 6, fontSize: '0.8rem', fontWeight: 700 }}
        >
          ← All Projects
        </button>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', marginBottom: 4 }}>
          <span style={{ color: '#fbbf24', fontSize: '0.78rem', fontWeight: 700 }}>{selected.number} · {selected.badge || selected.category}</span>
          <span style={{ color: '#94a3b8', fontSize: '0.76rem' }}>{selected.status} · {selected.year}</span>
        </div>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#f8fafc', marginBottom: 4 }}>{selected.title}</h2>
        <p style={{ color: '#6ee7b7', fontSize: '0.9rem', marginBottom: 12 }}>{selected.subtitle}</p>

        <img
          src={selected.id === 'vighnaharta' ? '/images/vighnaharta_showcase.jpg' : selected.image}
          alt={selected.title}
          style={{ width: '100%', maxHeight: 320, objectFit: selected.id === 'vighnaharta' ? 'contain' : 'cover', background: '#090d13', borderRadius: 8, marginBottom: 14, border: '1px solid #25333d' }}
        />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 8, marginBottom: 14 }}>
          {selected.metrics.map((m) => (
            <div key={m.label} style={{ background: '#151c24', border: '1px solid #25333d', borderRadius: 8, padding: 10 }}>
              <div style={{ fontSize: '1.15rem', fontWeight: 700, color: '#6ee7b7' }}>{m.value}</div>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#f8fafc' }}>{m.label}</div>
              <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>{m.note}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
          {selected.githubUrl && (
            <a href={selected.githubUrl} target="_blank" rel="noopener noreferrer" style={{ padding: '6px 12px', background: '#34d399', color: '#090d13', borderRadius: 6, fontWeight: 700, fontSize: '0.8rem', textDecoration: 'none' }}>GitHub ↗</a>
          )}
          {selected.pypiUrl && (
            <a href={selected.pypiUrl} target="_blank" rel="noopener noreferrer" style={{ padding: '6px 12px', background: '#f59e0b', color: '#090d13', borderRadius: 6, fontWeight: 700, fontSize: '0.8rem', textDecoration: 'none' }}>PyPI ↗</a>
          )}
          {selected.liveUrl && (
            <a href={selected.liveUrl} target="_blank" rel="noopener noreferrer" style={{ padding: '6px 12px', background: selected.category === 'GAMES' ? '#f59e0b' : '#151c24', color: selected.category === 'GAMES' ? '#090d13' : '#6ee7b7', border: '1px solid #6ee7b7', borderRadius: 6, fontWeight: 700, fontSize: '0.8rem', textDecoration: 'none' }}>
              {selected.category === 'GAMES' ? <><PixelIcon name="play" size={11} /> Play Live Game ↗</> : 'Live Site ↗'}
            </a>
          )}
          {selected.pressLinks?.map((pl) => (
            <a key={pl.url} href={pl.url} target="_blank" rel="noopener noreferrer" style={{ padding: '6px 12px', background: '#151c24', color: '#fbbf24', border: '1px solid #f59e0b', borderRadius: 6, fontSize: '0.78rem', textDecoration: 'none' }}>{pl.outlet} ↗</a>
          ))}
        </div>

        {selected.pipCommand && (
          <pre style={{ background: '#05080d', padding: '8px 12px', borderRadius: 6, color: '#6ee7b7', marginBottom: 14, fontFamily: 'var(--font-mono)' }}>
            $ {selected.pipCommand}
          </pre>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10, marginBottom: 14 }}>
          {[
            { label: 'PROBLEM', text: selected.problem, col: '#fbbf24' },
            { label: 'WHY IT MATTERS', text: selected.whyItMatters, col: '#60a5fa' },
            { label: 'MY CONTRIBUTION', text: selected.contribution, col: '#34d399' },
            { label: 'KEY INSIGHT', text: selected.insight, col: '#a78bfa' },
          ].map((b) => (
            <div key={b.label} style={{ background: '#151c24', border: '1px solid #25333d', borderRadius: 8, padding: 10 }}>
              <div style={{ fontSize: '0.7rem', color: b.col, fontWeight: 700, marginBottom: 4 }}>{b.label}</div>
              <p style={{ fontSize: '0.8rem', color: '#cbd5e1', lineHeight: 1.48 }}>{b.text}</p>
            </div>
          ))}
        </div>

        <h3 style={{ fontSize: '0.92rem', color: '#6ee7b7', fontWeight: 700, marginBottom: 8 }}>ARCHITECTURE PIPELINE</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 8, marginBottom: 14 }}>
          {selected.architectureSteps.map((st, idx) => (
            <div key={st.title} style={{ background: '#151c24', padding: 10, borderRadius: 6, borderLeft: '3px solid #34d399' }}>
              <div style={{ fontSize: '0.7rem', color: '#fbbf24' }}>0{idx + 1} · {st.tech}</div>
              <div style={{ fontWeight: 700, fontSize: '0.86rem', marginTop: 2 }}>{st.title}</div>
              <p style={{ fontSize: '0.76rem', color: '#cbd5e1', marginTop: 3 }}>{st.desc}</p>
            </div>
          ))}
        </div>

        {selected.videoUrl && (
          <div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', borderRadius: 8, overflow: 'hidden', marginBottom: 14 }}>
            <iframe src={selected.videoUrl} title={selected.title} allowFullScreen style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }} />
          </div>
        )}

        <p style={{ fontSize: '0.84rem', color: '#a7f3d0', fontStyle: 'italic' }}>
          <strong>What I learned:</strong> {selected.whatILearned}
        </p>
      </div>
    );
  }

  return (
    <div style={{ padding: 16, background: '#0f1419', color: '#e2e8f0', minHeight: '100%', overflowY: 'auto' }}>
      <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#6ee7b7', marginBottom: 4 }}>Flagship Projects ({FLAGSHIP_PROJECTS.length})</h2>
      <p style={{ fontSize: '0.82rem', color: '#94a3b8', marginBottom: 12 }}>Every build, metric, architecture step &amp; live link from narain-karti/Portfolio.</p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            style={{
              padding: '4px 10px',
              borderRadius: 6,
              fontSize: '0.74rem',
              fontWeight: 700,
              background: cat === c ? '#34d399' : '#151c24',
              color: cat === c ? '#090d13' : '#e2e8f0',
              border: '1px solid #25333d',
            }}
          >
            {c}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(225px, 1fr))', gap: 12, marginBottom: 20 }}>
        {visible.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setSelected(p)}
            style={{
              background: '#151c24',
              border: '1px solid #25333d',
              borderRadius: 10,
              overflow: 'hidden',
              textAlign: 'left',
              padding: 0,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <img src={p.image} alt={p.title} style={{ width: '100%', aspectRatio: '16 / 10', objectFit: 'cover' }} />
            <div style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ fontSize: '0.66rem', color: '#fbbf24' }}>{p.number} · {p.badge || p.category}</span>
              <h3 style={{ fontSize: '0.96rem', fontWeight: 700, color: '#f8fafc' }}>{p.title}</h3>
              <p style={{ fontSize: '0.75rem', color: '#94a3b8', lineHeight: 1.38 }}>{p.summary}</p>
            </div>
          </button>
        ))}
      </div>

      <h3 style={{ fontSize: '0.92rem', color: '#fbbf24', fontWeight: 700, marginBottom: 8 }}>MORE REPOSITORIES &amp; INITIATIVES</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 10 }}>
        {OTHER_REPOS.map((r) => (
          <a
            key={r.name}
            href={r.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{ background: '#151c24', border: '1px solid #25333d', borderRadius: 8, padding: 10, textDecoration: 'none' }}
          >
            <div style={{ color: '#f8fafc', fontWeight: 700, fontSize: '0.88rem', marginBottom: 4 }}>{r.name} ↗</div>
            <p style={{ color: '#94a3b8', fontSize: '0.76rem', lineHeight: 1.4, marginBottom: 6 }}>{r.desc}</p>
            <div style={{ fontSize: '0.68rem', color: '#6ee7b7' }}>{r.tech.join(' · ')}</div>
          </a>
        ))}
      </div>
    </div>
  );
};
