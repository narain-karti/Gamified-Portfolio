import React, { useState } from 'react';
import { NARAIN_PROFILE } from '@/data/portfolio-data';
import { PixelIcon } from '@atoms/PixelIcon/PixelIcon';

export const ResumeHub: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const copyPip = () => {
    navigator.clipboard?.writeText('pip install datadoc-cli');
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#0f1419', color: '#e2e8f0', overflowY: 'auto', padding: 14, gap: 12 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'space-between', alignItems: 'center', background: '#151c24', border: '1px solid #25333d', borderRadius: 10, padding: 12 }}>
        <div>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#6ee7b7' }}>Narain Karti — Resume &amp; Resources</h2>
          <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>IIT Madras B.S. (Data Science) × NIAT B.Tech (CSE AI/ML)</p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <a
            href="/Narain_Karti_Resume.pdf"
            download="Narain_Karti_Resume.pdf"
            style={{ padding: '7px 14px', background: '#34d399', color: '#090d13', borderRadius: 6, fontWeight: 700, fontSize: '0.82rem', textDecoration: 'none' }}
          >
            Download PDF ↓
          </a>
          <button
            type="button"
            onClick={copyPip}
            style={{ padding: '7px 12px', background: '#090d13', color: '#6ee7b7', border: '1px solid #34d399', borderRadius: 6, fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}
          >
            {copied ? <><PixelIcon name="check" size={12} /> Copied!</> : '$ pip install datadoc-cli'}
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 8 }}>
        {[
          { label: 'GitHub', sub: '@narain-karti', href: NARAIN_PROFILE.github },
          { label: 'LinkedIn', sub: '/in/narainkarti', href: NARAIN_PROFILE.linkedin },
          { label: 'Instagram', sub: NARAIN_PROFILE.instagramHandle, href: NARAIN_PROFILE.instagram },
          { label: 'PyPI', sub: 'datadoc-cli', href: NARAIN_PROFILE.pypi },
          { label: 'AxoWeb', sub: 'axoweb.in', href: NARAIN_PROFILE.axowebUrl },
          { label: 'Eduvia', sub: 'Student Cohorts', href: NARAIN_PROFILE.eduviaUrl },
        ].map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            style={{ background: '#151c24', border: '1px solid #25333d', borderRadius: 8, padding: '8px 12px', textDecoration: 'none' }}
          >
            <div style={{ color: '#f8fafc', fontWeight: 700, fontSize: '0.88rem' }}>{link.label} ↗</div>
            <div style={{ color: '#6ee7b7', fontSize: '0.74rem' }}>{link.sub}</div>
          </a>
        ))}
      </div>

      <div style={{ flex: 1, minHeight: 360, border: '1px solid #25333d', borderRadius: 8, overflow: 'hidden', background: '#090d13' }}>
        <object data="/Narain_Karti_Resume.pdf" type="application/pdf" width="100%" height="100%">
          <p style={{ padding: 20, color: '#cbd5e1' }}>
            PDF preview unavailable in this browser. <a href="/Narain_Karti_Resume.pdf" download style={{ color: '#6ee7b7' }}>Download Narain_Karti_Resume.pdf</a>.
          </p>
        </object>
      </div>
    </div>
  );
};
