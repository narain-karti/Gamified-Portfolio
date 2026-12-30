import React, { useState, useEffect } from 'react';
import { BLOG_POSTS, type ProjectBlogPost } from '@/data/blogs';
import { PixelIcon } from '@atoms/PixelIcon/PixelIcon';

interface DevLogsProps {
  initialSlug?: string;
  onSelectSlug?: (slug: string | null) => void;
}

export const DevLogs: React.FC<DevLogsProps> = ({ initialSlug, onSelectSlug }) => {
  const [selected, setSelected] = useState<ProjectBlogPost | null>(() =>
    initialSlug ? BLOG_POSTS.find((p) => p.slug === initialSlug) ?? null : null
  );
  const [category, setCategory] = useState<string>('ALL');

  useEffect(() => {
    if (!initialSlug) return;
    const found = BLOG_POSTS.find((p) => p.slug === initialSlug);
    if (found) setSelected(found);
  }, [initialSlug]);

  const choosePost = (post: ProjectBlogPost | null) => {
    setSelected(post);
    onSelectSlug?.(post ? post.slug : null);
  };

  const categories = ['ALL', ...Array.from(new Set(BLOG_POSTS.map((p) => p.category)))];
  const visible = category === 'ALL' ? BLOG_POSTS : BLOG_POSTS.filter((p) => p.category === category);

  if (selected) {
    return (
      <div style={{ padding: 18, background: '#0f1419', color: '#e2e8f0', minHeight: '100%', overflowY: 'auto' }}>
        <button
          type="button"
          onClick={() => choosePost(null)}
          style={{
            marginBottom: 14,
            padding: '5px 12px',
            background: '#151c24',
            color: '#6ee7b7',
            border: '1px solid #6ee7b7',
            borderRadius: 6,
            fontSize: '0.82rem',
            fontWeight: 700,
          }}
        >
          ← All {BLOG_POSTS.length} Dev Logs
        </button>

        <div style={{ fontSize: '0.74rem', color: '#fbbf24', marginBottom: 4 }}>
          {selected.projectTitle} · {selected.dateRange} · {selected.commitCount} · {selected.readTime}
        </div>
        <h2 style={{ fontSize: '1.35rem', fontWeight: 700, color: '#f8fafc', marginBottom: 10 }}>{selected.title}</h2>
        <img
          src={selected.coverImage}
          alt={selected.title}
          style={{ width: '100%', maxHeight: 260, objectFit: 'cover', objectPosition: 'center 25%', borderRadius: 8, marginBottom: 12, border: '1px solid #25333d' }}
        />
        <p style={{ color: '#cbd5e1', fontSize: '0.92rem', lineHeight: 1.55, marginBottom: 16 }}>{selected.summary}</p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
          <a
            href={selected.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ padding: '5px 10px', background: '#34d399', color: '#090d13', borderRadius: 5, fontSize: '0.78rem', fontWeight: 700, textDecoration: 'none' }}
          >
            Source / Live ↗
          </a>
          {selected.pressLinks?.map((pl) => (
            <a
              key={pl.url}
              href={pl.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ padding: '5px 10px', background: '#151c24', color: '#fbbf24', border: '1px solid #f59e0b', borderRadius: 5, fontSize: '0.78rem', textDecoration: 'none' }}
            >
              {pl.outlet} ↗
            </a>
          ))}
        </div>

        {selected.videoUrl && (
          <div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', borderRadius: 8, overflow: 'hidden', marginBottom: 18, border: '1px solid #25333d' }}>
            <iframe
              src={selected.videoUrl}
              title={selected.videoTitle || selected.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
            />
          </div>
        )}

        {selected.sections.map((sec) => (
          <section key={sec.heading} style={{ marginBottom: 18 }}>
            <h3 style={{ fontSize: '1.02rem', fontWeight: 700, color: '#6ee7b7', marginBottom: 6 }}>{sec.heading}</h3>
            {sec.body.map((p, idx) => (
              <p key={idx} style={{ fontSize: '0.88rem', color: '#d1d5db', lineHeight: 1.6, marginBottom: 8 }}>{p}</p>
            ))}
            {sec.codeSnippet && (
              <pre
                style={{
                  background: '#05080d',
                  color: '#6ee7b7',
                  padding: 12,
                  borderRadius: 6,
                  border: '1px solid #1e293b',
                  overflowX: 'auto',
                  fontSize: '0.78rem',
                  fontFamily: 'var(--font-mono)',
                  marginBottom: 8,
                }}
              >
                {sec.codeSnippet}
              </pre>
            )}
            {sec.image && (
              <figure style={{ marginTop: 8 }}>
                <img
                  src={sec.image}
                  alt={sec.imageCaption || sec.heading}
                  style={{ width: '100%', maxHeight: 300, objectFit: 'cover', objectPosition: 'center 25%', borderRadius: 8, border: '1px solid #25333d' }}
                />
                {sec.imageCaption && (
                  <figcaption style={{ fontSize: '0.74rem', color: '#94a3b8', marginTop: 4 }}>{sec.imageCaption}</figcaption>
                )}
              </figure>
            )}
          </section>
        ))}

        {selected.timeline.length > 0 && (
          <section style={{ marginBottom: 18 }}>
            <h3 style={{ fontSize: '0.96rem', fontWeight: 700, color: '#fbbf24', marginBottom: 8 }}>COMMIT TIMELINE</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {selected.timeline.map((m, i) => (
                <div key={i} style={{ background: '#151c24', borderLeft: '3px solid #34d399', padding: '8px 10px', borderRadius: 4 }}>
                  <div style={{ fontSize: '0.72rem', color: '#6ee7b7', fontFamily: 'var(--font-mono)' }}>
                    {m.date} {m.sha ? `· ${m.sha}` : ''}
                  </div>
                  <div style={{ fontSize: '0.86rem', fontWeight: 700 }}>{m.title}</div>
                  <div style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>{m.detail}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {selected.team && selected.team.length > 0 && (
          <section style={{ marginBottom: 16 }}>
            <h3 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#6ee7b7', marginBottom: 6 }}>TEAM</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {selected.team.map((tm) => (
                <a
                  key={tm.name}
                  href={tm.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ padding: '4px 9px', background: '#151c24', border: '1px solid #25333d', borderRadius: 5, fontSize: '0.76rem', color: '#e2e8f0', textDecoration: 'none' }}
                >
                  {tm.name} ↗
                </a>
              ))}
            </div>
          </section>
        )}

        <section style={{ background: '#151c24', padding: 12, borderRadius: 8, border: '1px solid #25333d' }}>
          <h3 style={{ fontSize: '0.86rem', fontWeight: 700, color: '#fbbf24', marginBottom: 6 }}>LESSONS SHIPPED</h3>
          {selected.lessons.map((l) => (
            <p key={l} style={{ fontSize: '0.82rem', color: '#a7f3d0', marginBottom: 4 }}>• {l}</p>
          ))}
        </section>
      </div>
    );
  }

  return (
    <div style={{ padding: 16, background: '#0f1419', color: '#e2e8f0', minHeight: '100%', overflowY: 'auto' }}>
      <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#6ee7b7', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 8 }}>
        <PixelIcon name="book" size={18} /> Engineering Logs ({BLOG_POSTS.length})
      </h2>
      <p style={{ fontSize: '0.82rem', color: '#94a3b8', marginBottom: 12 }}>Commit-history build journals, national hackathon stories &amp; technical teardowns.</p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            style={{
              padding: '4px 10px',
              borderRadius: 6,
              fontSize: '0.74rem',
              fontWeight: 700,
              background: category === cat ? '#34d399' : '#151c24',
              color: category === cat ? '#090d13' : '#e2e8f0',
              border: '1px solid #25333d',
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 12 }}>
        {visible.map((post) => (
          <button
            key={post.slug}
            type="button"
            onClick={() => choosePost(post)}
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
            <img
              src={post.coverImage}
              alt={post.title}
              style={{ width: '100%', aspectRatio: '16 / 9', objectFit: 'cover', objectPosition: 'center 25%' }}
            />
            <div style={{ padding: 10, flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ fontSize: '0.68rem', color: '#fbbf24' }}>{post.projectTitle} · {post.readTime}</span>
              <h3 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#f8fafc', lineHeight: 1.25 }}>{post.title}</h3>
              <p style={{ fontSize: '0.76rem', color: '#94a3b8', lineHeight: 1.4 }}>{post.summary.slice(0, 110)}...</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
