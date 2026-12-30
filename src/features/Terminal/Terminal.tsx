import React, { useState, useRef, useEffect } from 'react';
import {
  NARAIN_PROFILE,
  FLAGSHIP_PROJECTS,
  EXPERIENCES,
  AWARDS,
  TOOLKIT,
  RESEARCH_DIRECTIONS,
} from '@/data/portfolio-data';
import { BLOG_POSTS } from '@/data/blogs';

const HELP_TEXT = `Available commands:
  neofetch    System specs & Narain Karti snapshot
  whoami      Bio & dual degrees
  projects    List all 12 flagship builds & games
  games       Spotlight playable games & 3D sims
  datadoc     Show DATADOC PyPI details
  awards      National awards & academic honors
  experience  Ventures, internships & leadership
  stack       Core toolkit & proven builds
  blogs       List all 10 engineering logs
  research    Current research directions
  contact     Email, phone & public links
  clear       Clear terminal screen`;

function runCommand(raw: string): string {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return '';
  if (cmd === 'help' || cmd === '?') return HELP_TEXT;
  if (cmd === 'neofetch') {
    return `  _   _    _    ____      _    ___ _   _   ___  ____
 | \\ | |  / \\  |  _ \\    / \\  |_ _| \\ | | / _ \\/ ___|
 |  \\| | / _ \\ | |_) |  / _ \\  | ||  \\| || | | \\___ \\
 | |\\  |/ ___ \\|  _ <  / ___ \\ | || |\\  || |_| |___) |
 |_| \\_/_/   \\_\\_| \\_\\/_/   \\_\\___|_| \\_(_)___/|____/

User:      ${NARAIN_PROFILE.name} (${NARAIN_PROFILE.location})
Education: IIT Madras B.S. Data Science × NIAT B.Tech AI/ML (9.2 CGPA)
Venture:   AxoWeb Technologies (20+ clients, 15+ builds, ₹10L+*)
Grants:    ₹3,00,000 OpenAI Academy × NxtWave First Runner-Up
Wins:      Marinotex '26 Winner · BRAVE '26 x2 · TakeOver '26 · NASA Zonal
PyPI:      pip install datadoc-cli (0.42s / 1M rows)
Status:    ${NARAIN_PROFILE.availability}`;
  }
  if (cmd === 'whoami') {
    return `${NARAIN_PROFILE.name} — ${NARAIN_PROFILE.role}\n\n${NARAIN_PROFILE.bioParagraphs.join('\n\n')}`;
  }
  if (cmd === 'projects' || cmd === 'ls') {
    return FLAGSHIP_PROJECTS.map(
      (p) => `${p.number}. ${p.title.padEnd(16)} [${p.metrics[0]?.value}] — ${p.subtitle}`
    ).join('\n');
  }
  if (cmd === 'games') {
    return `Playable Games & Interactive 3D Simulations:
• VIGHNAHARTA — The Obstacle Breaker (Indian Pixel-Art Arcade Game)
  Play:   https://vighnaharta-ganesha-game.vercel.app
  GitHub: https://github.com/narain-karti/VIGHNAHARTA---Ganesha-Game
• NARAIN.OS — Gamified RPG & Retro OS Portfolio (You are here!)
  GitHub: https://github.com/narain-karti/Gamified-Portfolio
• Project K & Project-MELV — React Three Fiber 3D Traffic Digital Twins
  GitHub: https://github.com/narain-karti/Project-K
  GitHub: https://github.com/narain-karti/Project-MELV`;
  }
  if (cmd === 'datadoc') {
    return `DATADOC v0.6.1 — Polars-backed leakage-safe dataset engine
Install:  pip install datadoc-cli
Speed:    0.42s to profile 1,000,000 rows (-65% RAM)
PyPI:     ${NARAIN_PROFILE.pypi}
GitHub:   https://github.com/narain-karti/DATADOC`;
  }
  if (cmd === 'awards') {
    return [
      ...AWARDS.map((a) => `[WIN] ${a.title} (${a.prize} · ${a.year})`),
      '',
      'Academic Honors:',
      ...NARAIN_PROFILE.academicAchievements.map((x) => `  [*] ${x}`),
    ].join('\n');
  }
  if (cmd === 'experience') {
    return EXPERIENCES.map((e) => `• ${e.company} — ${e.role} (${e.period})\n  ${e.badge}`).join('\n\n');
  }
  if (cmd === 'stack') {
    return TOOLKIT.map((t) => `${t.name.padEnd(32)} ${'█'.repeat(t.level)}${'░'.repeat(5 - t.level)}  (${t.provenIn})`).join('\n');
  }
  if (cmd === 'blogs') {
    return BLOG_POSTS.map((b, i) => `${String(i + 1).padStart(2, '0')}. [${b.projectTitle}] ${b.title} (${b.readTime})`).join('\n');
  }
  if (cmd === 'research') {
    return RESEARCH_DIRECTIONS.map((r) => `• [${r.status}] ${r.title}\n  ${r.summary}`).join('\n\n');
  }
  if (cmd === 'contact' || cmd === 'links') {
    return `Email:    ${NARAIN_PROFILE.email}
Phone:    ${NARAIN_PROFILE.phone}
GitHub:    ${NARAIN_PROFILE.github}
LinkedIn:  ${NARAIN_PROFILE.linkedin}
Instagram: ${NARAIN_PROFILE.instagram} (${NARAIN_PROFILE.instagramHandle})
PyPI:      ${NARAIN_PROFILE.pypi}
AxoWeb:   ${NARAIN_PROFILE.axowebUrl}
Eduvia:   ${NARAIN_PROFILE.eduviaUrl}`;
  }
  return `Command not found: "${raw}". Type \`help\` to list commands.`;
}

export const TerminalApp: React.FC = () => {
  const [history, setHistory] = useState<{ cmd: string; out: string }[]>([
    { cmd: 'neofetch', out: runCommand('neofetch') },
  ]);
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = input.trim();
    if (val.toLowerCase() === 'clear') {
      setHistory([]);
    } else if (val) {
      setHistory((prev) => [...prev, { cmd: val, out: runCommand(val) }]);
    }
    setInput('');
  };

  return (
    <div
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: '#090d13',
        color: '#a7f3d0',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.82rem',
        padding: 12,
      }}
    >
      <div style={{ flex: 1, overflowY: 'auto', whiteSpace: 'pre-wrap', lineHeight: 1.45 }}>
        <div style={{ color: '#fbbf24', marginBottom: 8 }}>
          NARAIN.OS Interactive Shell v2.6 — type `help` for commands.
        </div>
        {history.map((item, i) => (
          <div key={i} style={{ marginBottom: 12 }}>
            <div style={{ color: '#f8fafc' }}>
              <span style={{ color: '#34d399' }}>narain@chennai-lab:~$</span> {item.cmd}
            </div>
            <div style={{ color: '#cbd5e1', marginTop: 4 }}>{item.out}</div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, margin: '8px 0' }}>
        {['games', 'projects', 'awards', 'experience', 'datadoc', 'stack', 'contact'].map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => setHistory((prev) => [...prev, { cmd: chip, out: runCommand(chip) }])}
            style={{
              padding: '2px 8px',
              background: '#151c24',
              border: '1px solid #25333d',
              color: '#6ee7b7',
              borderRadius: 4,
              fontSize: '0.72rem',
            }}
          >
            {chip}
          </button>
        ))}
      </div>

      <form onSubmit={submit} style={{ display: 'flex', alignItems: 'center', gap: 6, borderTop: '1px solid #1e293b', paddingTop: 8 }}>
        <span style={{ color: '#34d399' }}>$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type command (help, projects, awards...)"
          autoFocus
          style={{
            flex: 1,
            background: 'transparent',
            border: 'none',
            outline: 'none',
            color: '#ecfdf5',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.84rem',
          }}
        />
      </form>
    </div>
  );
};
