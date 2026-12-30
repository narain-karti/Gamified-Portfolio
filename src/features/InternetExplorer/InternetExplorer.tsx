import { useState } from 'react';
import {
  NARAIN_PROFILE,
  EXPERIENCES,
  TOOLKIT,
  AWARDS,
  RESEARCH_DIRECTIONS,
} from '@/data/portfolio-data';
import { PixelIcon } from '@atoms/PixelIcon/PixelIcon';
import './InternetExplorer.css';

export const InternetExplorer = () => {
  const [url, setUrl] = useState('https://narainkarti.dev');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyEmail = () => {
    navigator.clipboard?.writeText(NARAIN_PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1800);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#0f1419', color: '#e2e8f0' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 10px', background: '#1e293b', borderBottom: '1px solid #334155' }}>
        <span style={{ fontSize: '0.78rem', color: '#94a3b8' }}>Address:</span>
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          style={{ flex: 1, padding: '3px 8px', background: '#090d13', color: '#6ee7b7', border: '1px solid #334155', borderRadius: 4, fontSize: '0.8rem', fontFamily: 'var(--font-mono)' }}
        />
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: 18 }}>
        <header style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', marginBottom: 20, paddingBottom: 16, borderBottom: '1px solid #25333d' }}>
          <img
            src="/images/narain_summit.jpg"
            alt="Narain Karti"
            style={{ width: 84, height: 84, borderRadius: 12, objectFit: 'cover', objectPosition: 'center 20%', border: '2px solid #f59e0b' }}
          />
          <div style={{ flex: 1, minWidth: 220 }}>
            <div style={{ fontSize: '0.72rem', color: '#fbbf24', letterSpacing: '0.08em' }}>{NARAIN_PROFILE.location} · {NARAIN_PROFILE.availability}</div>
            <h1 style={{ fontSize: '1.6rem', fontWeight: 700, color: '#f8fafc' }}>{NARAIN_PROFILE.name}</h1>
            <p style={{ color: '#6ee7b7', fontSize: '0.9rem' }}>{NARAIN_PROFILE.role}</p>
          </div>
          <nav style={{ display: 'flex', flexWrap: 'wrap', gap: 8, fontSize: '0.8rem' }}>
            <a href="#nw-exp" style={{ color: '#6ee7b7' }}>Experience</a>
            <a href="#nw-stack" style={{ color: '#6ee7b7' }}>Toolkit</a>
            <a href="#nw-edu" style={{ color: '#6ee7b7' }}>Education</a>
            <a href="#nw-contact" style={{ color: '#6ee7b7' }}>Contact</a>
          </nav>
        </header>

        <section style={{ marginBottom: 22 }}>
          <h2 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#6ee7b7', marginBottom: 8 }}>About</h2>
          {NARAIN_PROFILE.bioParagraphs.map((p, i) => (
            <p key={i} style={{ fontSize: '0.86rem', color: '#cbd5e1', lineHeight: 1.6, marginBottom: 8 }}>{p}</p>
          ))}
        </section>

        <section id="nw-exp" style={{ marginBottom: 22 }}>
          <h2 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#6ee7b7', marginBottom: 10 }}>Experience, Ventures &amp; Leadership ({EXPERIENCES.length})</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {EXPERIENCES.map((exp) => (
              <div key={exp.id} style={{ background: '#151c24', border: '1px solid #25333d', borderRadius: 10, padding: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 6 }}>
                  <strong style={{ color: '#f8fafc', fontSize: '0.96rem' }}>{exp.company} — {exp.role}</strong>
                  <span style={{ color: '#fbbf24', fontSize: '0.74rem' }}>{exp.period} · {exp.kind}</span>
                </div>
                <div style={{ color: '#6ee7b7', fontSize: '0.74rem', margin: '3px 0 6px' }}>{exp.badge} · {exp.location}</div>
                <p style={{ color: '#cbd5e1', fontSize: '0.82rem', lineHeight: 1.5, marginBottom: 6 }}>{exp.summary}</p>
                <ul style={{ paddingLeft: 16, fontSize: '0.78rem', color: '#94a3b8', marginBottom: 6 }}>
                  {exp.highlights.map((h) => <li key={h}>• {h}</li>)}
                </ul>
                <div style={{ fontSize: '0.7rem', color: '#6ee7b7' }}>{exp.stack.join(' · ')}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="nw-stack" style={{ marginBottom: 22 }}>
          <h2 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#6ee7b7', marginBottom: 10 }}>Engineering Toolkit ({TOOLKIT.length})</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 8 }}>
            {TOOLKIT.map((t) => (
              <div key={t.name} style={{ background: '#151c24', border: '1px solid #25333d', borderRadius: 8, padding: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', fontWeight: 700, color: '#f8fafc' }}>
                  <span>{t.name}</span>
                  <span style={{ display: 'inline-flex', gap: 2 }}>
                    {Array.from({ length: t.level }).map((_, i) => (
                      <PixelIcon key={i} name="star" size={11} />
                    ))}
                  </span>
                </div>
                <div style={{ fontSize: '0.7rem', color: '#6ee7b7', margin: '2px 0' }}>{t.provenIn}</div>
                <p style={{ fontSize: '0.74rem', color: '#94a3b8' }}>{t.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="nw-edu" style={{ marginBottom: 22 }}>
          <h2 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#6ee7b7', marginBottom: 10 }}>Education, Awards &amp; Research</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 10, marginBottom: 12 }}>
            {NARAIN_PROFILE.education.map((e) => (
              <div key={e.institution} style={{ background: '#151c24', border: '1px solid #25333d', borderRadius: 8, padding: 12 }}>
                <div style={{ fontSize: '0.72rem', color: '#fbbf24' }}>{e.short} · {e.period}</div>
                <div style={{ fontWeight: 700, color: '#f8fafc', fontSize: '0.94rem' }}>{e.institution}</div>
                <div style={{ color: '#6ee7b7', fontSize: '0.8rem', margin: '2px 0 4px' }}>{e.degree}</div>
                <p style={{ fontSize: '0.76rem', color: '#cbd5e1' }}>{e.focus}</p>
              </div>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 8, marginBottom: 12 }}>
            {AWARDS.map((a) => (
              <div key={a.id} style={{ background: '#151c24', borderLeft: '3px solid #f59e0b', padding: '8px 10px', borderRadius: 6 }}>
                <div style={{ fontSize: '0.72rem', color: '#fbbf24' }}>{a.prize} ({a.year})</div>
                <div style={{ fontSize: '0.82rem', fontWeight: 700 }}>{a.title}</div>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {NARAIN_PROFILE.services.map((s) => (
              <span key={s} style={{ padding: '4px 10px', background: '#103e3c', color: '#a7f3d0', borderRadius: 999, fontSize: '0.74rem' }}>{s}</span>
            ))}
          </div>
          <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 8 }}>
            {RESEARCH_DIRECTIONS.map((r) => (
              <div key={r.id} style={{ background: '#151c24', border: '1px solid #25333d', padding: 10, borderRadius: 8 }}>
                <div style={{ fontSize: '0.68rem', color: '#6ee7b7' }}>{r.status}</div>
                <div style={{ fontSize: '0.84rem', fontWeight: 700 }}>{r.title}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="nw-contact" style={{ background: '#151c24', border: '1px solid #34d399', borderRadius: 10, padding: 14 }}>
          <h2 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#6ee7b7', marginBottom: 8 }}>Let&apos;s Build Something</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', marginBottom: 10 }}>
            <a href={`mailto:${NARAIN_PROFILE.email}`} style={{ color: '#f8fafc', fontWeight: 700 }}>{NARAIN_PROFILE.email}</a>
            <button
              type="button"
              onClick={copyEmail}
              style={{ padding: '3px 10px', background: '#34d399', color: '#090d13', borderRadius: 4, fontSize: '0.74rem', fontWeight: 700 }}
            >
              {copiedEmail ? 'Copied!' : 'Copy Email'}
            </button>
            <span style={{ color: '#94a3b8', fontSize: '0.82rem' }}>{NARAIN_PROFILE.phone}</span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, fontSize: '0.82rem' }}>
            <a href={NARAIN_PROFILE.github} target="_blank" rel="noopener noreferrer" style={{ color: '#6ee7b7' }}>GitHub ↗</a>
            <a href={NARAIN_PROFILE.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: '#6ee7b7' }}>LinkedIn ↗</a>
            <a href={NARAIN_PROFILE.instagram} target="_blank" rel="noopener noreferrer" style={{ color: '#f9a8d4' }}>Instagram ({NARAIN_PROFILE.instagramHandle}) ↗</a>
            <a href={NARAIN_PROFILE.pypi} target="_blank" rel="noopener noreferrer" style={{ color: '#6ee7b7' }}>PyPI (datadoc-cli) ↗</a>
            <a href={NARAIN_PROFILE.axowebUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#6ee7b7' }}>AxoWeb ↗</a>
            <a href={NARAIN_PROFILE.eduviaUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#6ee7b7' }}>Eduvia ↗</a>
            <a href="/Narain_Karti_Resume.pdf" download style={{ color: '#fde047' }}>Resume PDF ↓</a>
          </div>
        </section>
      </div>

      <div style={{ padding: '4px 12px', background: '#1e293b', borderTop: '1px solid #334155', fontSize: '0.72rem', color: '#94a3b8' }}>
        Connected · Chennai, IST · © 2026 Narain Karti
      </div>
    </div>
  );
};
