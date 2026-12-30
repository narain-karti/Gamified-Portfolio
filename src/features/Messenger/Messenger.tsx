import React, { useState, useRef, useEffect } from 'react';
import { NARAIN_PROFILE } from '@/data/portfolio-data';
import { PixelIcon } from '@atoms/PixelIcon/PixelIcon';

type Persona = 'narain' | 'kbot' | 'contrarian';

interface Msg {
  id: string;
  sender: 'me' | Persona;
  text: string;
}

const PERSONAS: Record<Persona, { name: string; role: string; avatar: string; color: string; greeting: string }> = {
  narain: {
    name: 'Narain Karti',
    role: 'Founder @ AxoWeb · IITM × NIAT',
    avatar: '/assets/narain_hoodie_pixel.png',
    color: '#6ee7b7',
    greeting: 'Hey! Thanks for walking through my lab. Ask me about Project K, DATADOC, AxoWeb, Eduvia, or collaborations!',
  },
  kbot: {
    name: 'K-Bot (Edge Rover)',
    role: 'Jetson Orin · 14ms ANPR',
    avatar: '/assets/sticker_portrait.png',
    color: '#38bdf8',
    greeting: 'BEEP-BOOP! Running local telemetry. Ask me about benchmarks, bandwidth cuts, or edge fallbacks!',
  },
  contrarian: {
    name: 'Quorum Contrarian',
    role: 'Adversarial Board Persona',
    avatar: '/assets/narain_summit_pixel.png',
    color: '#f59e0b',
    greeting: 'I refuse to agree politely. Pitch me an idea or ask how we stress-test Narain’s systems.',
  },
};

const QUICK_PROMPTS = [
  'Tell me about Project K & MELV',
  'How fast is DATADOC?',
  'How did AxoWeb scale?',
  'Are you open to roles?',
];

function replyFor(persona: Persona, text: string): string {
  const q = text.toLowerCase();
  if (persona === 'contrarian') {
    if (q.includes('project k') || q.includes('melv')) {
      return 'Contrarian: Sure, 99.82% bandwidth savings looks sharp — now prove the solar-powered pole stays alive during a Chennai monsoon with zero LTE backhaul. (Spoiler: that’s why Project K falls back to local loop pressure heuristics!)';
    }
    if (q.includes('datadoc')) {
      return 'Contrarian: Speed is easy; silently leaking target stats is what destroys models. That’s why DATADOC serializes `fit` on train splits only into `pipeline.json`!';
    }
    return 'Contrarian: Bold claim. Show me the failure mode, the RAM ceiling, and the offline fallback — then I’ll sign off.';
  }
  if (persona === 'kbot') {
    if (q.includes('datadoc')) return 'K-Bot: Polars LazyFrame profiling clocked 0.42s on 1M rows (-65% RAM vs Pandas). Run `pip install datadoc-cli`!';
    if (q.includes('axoweb')) return 'K-Bot: AxoWeb logs 20+ active clients, 15+ builds, AWS Lambda + SQS + Cognito 5-role RBAC, and ₹10L+* revenue!';
    return 'K-Bot: Edge latency 14ms nominal! Payload ~200B JSON vs 4.2 TB/day raw CCTV. Open `Projects` to inspect every pipeline.';
  }
  if (q.includes('project k') || q.includes('melv')) {
    return 'Project K won Marinotex Hackathon 2026 & finished First Runner-Up (₹3,00,000) out of 70,000+ students at OpenAI Academy × NxtWave in New Delhi. We evolved it into Project-MELV: 14ms edge ANPR sending 200B JSON events (99.82% bandwidth cut) + a 3D Chennai digital twin!';
  }
  if (q.includes('datadoc')) {
    return 'DATADOC is live on PyPI (`pip install datadoc-cli`, v0.6.1). It uses Polars + Apache Arrow to profile 1M rows in 0.42s and locks down leakage-safe train/test transforms into `pipeline.json`.';
  }
  if (q.includes('axoweb') || q.includes('startup')) {
    return 'AxoWeb Technologies started from cold outreach (200+ local businesses & 100+ startups). It scaled to 20+ active clients, 15+ delivered systems, ₹10L+* milestone, and won both Best Innovation & People’s Choice at BRAVE 2026!';
  }
  if (q.includes('role') || q.includes('hire') || q.includes('contact') || q.includes('email')) {
    return `I'm open to AI research, systems engineering roles, open source & early-stage collaborations! Email me at ${NARAIN_PROFILE.email} or download my PDF résumé from Resume Hub.`;
  }
  if (q.includes('edu') || q.includes('college') || q.includes('iit')) {
    return 'I’m pursuing dual degrees at 18: B.S. in Data Science at IIT Madras + B.Tech CSE (AI/ML · CGPA 9.2) at NIAT, while mentoring student builders through Eduvia (55+ signups in 4 days)!';
  }
  return `Awesome question! Explore my Projects Vault, Dev Logs, or Terminal for deep dives — or reach me directly at ${NARAIN_PROFILE.email}.`;
}

export const Messenger: React.FC = () => {
  const [persona, setPersona] = useState<Persona>('narain');
  const [messages, setMessages] = useState<Record<Persona, Msg[]>>({
    narain: [{ id: 'g1', sender: 'narain', text: PERSONAS.narain.greeting }],
    kbot: [{ id: 'g2', sender: 'kbot', text: PERSONAS.kbot.greeting }],
    contrarian: [{ id: 'g3', sender: 'contrarian', text: PERSONAS.contrarian.greeting }],
  });
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  const active = PERSONAS[persona];
  const thread = messages[persona];

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [thread, typing]);

  const send = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    const p = persona;
    setMessages((prev) => ({
      ...prev,
      [p]: [...prev[p], { id: `u-${Date.now()}`, sender: 'me', text: clean }],
    }));
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setMessages((prev) => ({
        ...prev,
        [p]: [...prev[p], { id: `r-${Date.now()}`, sender: p, text: replyFor(p, clean) }],
      }));
      setTyping(false);
    }, 550);
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#0f1419', color: '#e2e8f0' }}>
      {/* Contacts Switcher */}
      <div style={{ display: 'flex', gap: 6, padding: 8, background: '#151c24', borderBottom: '1px solid #25333d' }}>
        {(Object.keys(PERSONAS) as Persona[]).map((key) => {
          const info = PERSONAS[key];
          return (
            <button
              key={key}
              type="button"
              onClick={() => setPersona(key)}
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                padding: '6px 8px',
                borderRadius: 6,
                background: persona === key ? '#103e3c' : '#0f1419',
                border: `1px solid ${persona === key ? info.color : '#25333d'}`,
                color: '#f8fafc',
                fontSize: '0.76rem',
                fontWeight: 700,
              }}
            >
              <img src={info.avatar} alt={info.name} style={{ width: 22, height: 22, borderRadius: 4, objectFit: 'cover', imageRendering: 'pixelated' }} />
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{info.name.split(' ')[0]}</span>
            </button>
          );
        })}
      </div>

      {/* Header */}
      <div style={{ padding: '6px 12px', fontSize: '0.76rem', color: active.color, borderBottom: '1px solid #1e293b', display: 'flex', justifyContent: 'space-between' }}>
        <span>● {active.name} — {active.role}</span>
        <button
          type="button"
          onClick={() => send('Nudge!')}
          style={{ color: '#fbbf24', background: 'transparent', border: 'none', fontSize: '0.74rem', fontWeight: 700 }}
        >
          <PixelIcon name="bolt" size={12} /> Nudge
        </button>
      </div>

      {/* Log */}
      <div style={{ flex: 1, overflowY: 'auto', padding: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
        {thread.map((m) => (
          <div
            key={m.id}
            style={{
              alignSelf: m.sender === 'me' ? 'flex-end' : 'flex-start',
              maxWidth: '84%',
              padding: '8px 12px',
              borderRadius: 10,
              fontSize: '0.84rem',
              lineHeight: 1.42,
              background: m.sender === 'me' ? '#103e3c' : '#151c24',
              border: `1px solid ${m.sender === 'me' ? '#34d399' : '#25333d'}`,
              color: m.sender === 'me' ? '#ecfdf5' : '#e2e8f0',
            }}
          >
            {m.text}
          </div>
        ))}
        {typing && <div style={{ fontSize: '0.74rem', color: '#94a3b8' }}>{active.name} is typing...</div>}
        <div ref={endRef} />
      </div>

      {/* Quick Prompts */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, padding: '6px 10px', borderTop: '1px solid #1e293b' }}>
        {QUICK_PROMPTS.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => send(q)}
            style={{ padding: '3px 8px', background: '#151c24', color: '#6ee7b7', border: '1px solid #25333d', borderRadius: 999, fontSize: '0.7rem' }}
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        style={{ display: 'flex', gap: 6, padding: 8, background: '#151c24', borderTop: '1px solid #25333d' }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`Message ${active.name}...`}
          style={{ flex: 1, padding: '6px 10px', background: '#090d13', color: '#f8fafc', border: '1px solid #334155', borderRadius: 6, fontSize: '0.84rem' }}
        />
        <button
          type="submit"
          style={{ padding: '6px 14px', background: '#34d399', color: '#090d13', borderRadius: 6, fontWeight: 700, fontSize: '0.84rem' }}
        >
          Send
        </button>
      </form>
    </div>
  );
};
