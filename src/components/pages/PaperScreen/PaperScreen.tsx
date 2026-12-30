import { useEffect, useRef } from 'react';
import {
  NARAIN_PROFILE,
  EXPERIENCES,
  AWARDS,
  FLAGSHIP_PROJECTS,
} from '@/data/portfolio-data';
import './PaperScreen.css';

export function PaperFold() {
  const paperRef = useRef<HTMLElement>(null);

  useEffect(() => {
    paperRef.current?.focus();
  }, []);

  return (
    <main className="paper-wrapper">
      <article
        ref={paperRef}
        className="paper-fold outline-none"
        aria-label="Narain Karti Resume"
        tabIndex={-1}
      >
        <div className="paper-lines">
          <section className="paper-text" spellCheck={false}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap', marginBottom: 12 }}>
              <img
                src="/images/narain_summit.jpg"
                alt="Narain Karti"
                style={{ width: 64, height: 64, objectFit: 'cover', borderRadius: 8, border: '2px solid #0f766e' }}
              />
              <div style={{ flex: 1, minWidth: 180 }}>
                <h1 className="paper-title" style={{ marginBottom: 2 }}>{NARAIN_PROFILE.name}</h1>
                <p className="paper-intro" style={{ marginBottom: 0 }}>{NARAIN_PROFILE.role}</p>
                <p style={{ fontSize: '0.82rem', color: '#475569' }}>
                  {NARAIN_PROFILE.location} · {NARAIN_PROFILE.phone} · {NARAIN_PROFILE.email}
                </p>
              </div>
              <a
                href="/Narain_Karti_Resume.pdf"
                download="Narain_Karti_Resume.pdf"
                style={{
                  padding: '8px 14px',
                  background: '#0f766e',
                  color: '#fff',
                  borderRadius: 6,
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  textDecoration: 'none',
                }}
              >
                Download PDF ↓
              </a>
            </div>

            <div className="paper-section">
              <h2 className="paper-section-title">Summary</h2>
              <p className="paper-section-content">{NARAIN_PROFILE.bioParagraphs[0]}</p>
              <p className="paper-section-content" style={{ marginTop: 6 }}>{NARAIN_PROFILE.bioParagraphs[1]}</p>
            </div>

            <div className="paper-section">
              <h2 className="paper-section-title">Education &amp; Academic Honors</h2>
              {NARAIN_PROFILE.education.map((edu) => (
                <div key={edu.institution} className="paper-education-item">
                  <h3 className="paper-role">{edu.degree}</h3>
                  <p className="paper-company">{edu.institution} | {edu.period}</p>
                  <p className="paper-description">{edu.focus}</p>
                </div>
              ))}
              <ul style={{ marginTop: 8, paddingLeft: 18, fontSize: '0.86rem', color: '#1e293b' }}>
                {NARAIN_PROFILE.academicAchievements.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>

            <div className="paper-section">
              <h2 className="paper-section-title">Experience, Ventures &amp; Leadership</h2>
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="paper-item">
                  <h3 className="paper-role">{exp.role} — {exp.company}</h3>
                  <p className="paper-company">{exp.period} · {exp.location} · {exp.badge}</p>
                  <p className="paper-description">{exp.summary}</p>
                </div>
              ))}
            </div>

            <div className="paper-section">
              <h2 className="paper-section-title">Selected Flagship Systems ({FLAGSHIP_PROJECTS.length})</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 8 }}>
                {FLAGSHIP_PROJECTS.map((p) => (
                  <div key={p.id} style={{ padding: '6px 8px', background: 'rgba(15, 118, 110, 0.06)', borderLeft: '3px solid #0f766e' }}>
                    <strong style={{ fontSize: '0.88rem' }}>{p.number} · {p.title}</strong>
                    <p style={{ fontSize: '0.78rem', color: '#334155', marginTop: 2 }}>{p.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="paper-section">
              <h2 className="paper-section-title">Awards &amp; Recognition</h2>
              {AWARDS.map((a) => (
                <div key={a.id} className="paper-item">
                  <h3 className="paper-role">{a.title}</h3>
                  <p className="paper-company">{a.org} · {a.prize} ({a.year})</p>
                </div>
              ))}
            </div>

            <div className="paper-section">
              <h2 className="paper-section-title">Links &amp; Contact</h2>
              <p className="paper-contact-text">Email: <a href={`mailto:${NARAIN_PROFILE.email}`} className="paper-link">{NARAIN_PROFILE.email}</a></p>
              <p className="paper-contact-text">GitHub: <a href={NARAIN_PROFILE.github} className="paper-link" target="_blank" rel="noopener noreferrer">{NARAIN_PROFILE.github}</a></p>
              <p className="paper-contact-text">LinkedIn: <a href={NARAIN_PROFILE.linkedin} className="paper-link" target="_blank" rel="noopener noreferrer">{NARAIN_PROFILE.linkedin}</a></p>
              <p className="paper-contact-text">Instagram: <a href={NARAIN_PROFILE.instagram} className="paper-link" target="_blank" rel="noopener noreferrer">{NARAIN_PROFILE.instagramHandle}</a></p>
              <p className="paper-contact-text">PyPI: <a href={NARAIN_PROFILE.pypi} className="paper-link" target="_blank" rel="noopener noreferrer">pip install datadoc-cli</a></p>
              <p className="paper-contact-text">AxoWeb: <a href={NARAIN_PROFILE.axowebUrl} className="paper-link" target="_blank" rel="noopener noreferrer">{NARAIN_PROFILE.axowebUrl}</a> · Eduvia: <a href={NARAIN_PROFILE.eduviaUrl} className="paper-link" target="_blank" rel="noopener noreferrer">{NARAIN_PROFILE.eduviaUrl}</a></p>
            </div>
          </section>
        </div>

        <span className="paper-hole hole-top" aria-hidden="true" />
        <span className="paper-hole hole-middle" aria-hidden="true" />
        <span className="paper-hole hole-bottom" aria-hidden="true" />
      </article>
    </main>
  );
}
