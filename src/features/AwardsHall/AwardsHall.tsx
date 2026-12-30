import React, { useState } from 'react';
import { AWARDS, NARAIN_PROFILE } from '@/data/portfolio-data';
import { PixelIcon } from '@atoms/PixelIcon/PixelIcon';

const GALLERY_ALBUMS = [
  {
    id: 'summit',
    label: 'AI Impact Summit 2026',
    subtitle: 'OpenAI Academy × NxtWave GenAI Buildathon · First Runner-Up (₹3,00,000) · Top 2 / 70,000+ Students',
    photos: [
      { src: '/images/narain_summit.jpg', caption: 'Narain at OpenAI Academy × NxtWave AI Impact Summit 2026, New Delhi' },
      { src: '/images/projectk_solo_award.jpg', caption: 'First Runner-Up plaque, medal & ₹3,00,000 prize cheque' },
      { src: '/images/projectk_live_pitch.jpg', caption: 'Pitching Project K live 3D intersection twin on stage' },
      { src: '/images/projectk_stage_finale.jpg', caption: 'Team Project K on the Grand Finale stage' },
      { src: '/images/projectk_team_backdrop.jpg', caption: 'With teammates ahead of the national finale' },
      { src: '/images/projectk_award_collage.jpg', caption: 'Award ceremony highlights with the national jury' },
    ],
  },
  {
    id: 'marinotex',
    label: 'Marinotex 2026 Win',
    subtitle: 'National Level Winner · AMET University × Atal Innovation Mission (NITI Aayog)',
    photos: [
      { src: '/images/marinotex_winners.jpg', caption: 'Team holding Marinotex 2026 Winner Certificates (AIM, NITI Aayog)' },
      { src: '/images/marinotex_pitch.jpg', caption: 'Live Project K demonstration to the national judging panel' },
    ],
  },
  {
    id: 'brave',
    label: 'BRAVE 2026 · AxoWeb',
    subtitle: 'Best Innovation & People’s Choice Awards · National Student Startup Finale',
    photos: [
      { src: '/images/brave_solo_award.jpg', caption: 'Narain holding the BRAVE Finale 2026 award for AxoWeb' },
      { src: '/images/brave_stage_pitch.jpg', caption: 'Pitching AxoWeb Technologies live on the finale stage' },
      { src: '/images/brave_trophy.jpg', caption: 'People’s Choice Award crystal trophy' },
      { src: '/images/brave_mivi_founder.jpg', caption: 'With Midhula Devabhaktuni, Founder of Mivi' },
      { src: '/images/brave_google_head.jpg', caption: 'With Google’s Skill Development India head' },
      { src: '/images/brave_a2d_ceo.jpg', caption: 'With A2D Media Group’s CEO & Founder' },
      { src: '/images/brave_team_working.jpg', caption: 'Team working backstage between rounds' },
    ],
  },
  {
    id: 'studio',
    label: 'Portraits & Lab',
    subtitle: 'Chennai studio moments, hardware lab & late-night builds',
    photos: [
      { src: '/images/narain_hoodie.jpg', caption: 'Narain Karti — Studio Portrait' },
      { src: '/assets/sticker_portrait.png', caption: 'Pixel Sticker Avatar (from original portfolio)' },
      { src: '/images/about_panel_1.jpg', caption: '01 · Sketching how systems connect' },
      { src: '/images/about_panel_2.jpg', caption: '02 · Foundations at IIT Madras & NIAT' },
      { src: '/images/about_panel_3.jpg', caption: '03 · Late nights & South Indian filter coffee' },
      { src: '/images/hardware_lab.jpg', caption: 'Hardware & Edge AI prototyping lab' },
    ],
  },
];

const VIDEOS = [
  {
    label: 'PROJECT K · NEW DELHI 2026',
    title: 'Project K Team Interview — India AI Impact Summit 2026',
    embed: 'https://www.youtube-nocookie.com/embed/9cr06w31vpY',
    watch: 'https://www.youtube.com/watch?v=9cr06w31vpY',
  },
  {
    label: 'NEWS · STARTUPS & HACKATHONS',
    title: 'News Channel Interview — Startups, Internships & Hackathons',
    embed: 'https://www.youtube-nocookie.com/embed/Obu2d_wuzxE',
    watch: 'https://www.youtube.com/watch?v=Obu2d_wuzxE',
  },
  {
    label: 'COLLEGE FEATURE',
    title: 'Family Interview on Narain’s Journey & Achievements',
    embed: 'https://www.youtube-nocookie.com/embed/QB_RMe7Zx_Y',
    watch: 'https://www.youtube.com/watch?v=QB_RMe7Zx_Y',
  },
];

export const AwardsHall: React.FC = () => {
  const [albumId, setAlbumId] = useState('summit');
  const [lightbox, setLightbox] = useState<{ src: string; caption: string } | null>(null);
  const album = GALLERY_ALBUMS.find((a) => a.id === albumId) ?? GALLERY_ALBUMS[0];

  return (
    <div style={{ padding: 16, background: '#0f1419', color: '#e2e8f0', minHeight: '100%', overflowY: 'auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
        <div>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#fde047', display: 'flex', alignItems: 'center', gap: 8 }}>
            <PixelIcon name="trophy" size={18} /> National Awards &amp; Trophy Hall
          </h2>
          <p style={{ fontSize: '0.84rem', color: '#94a3b8' }}>5 national/zonal honors · 4 academic distinctions · verified event gallery &amp; press interviews</p>
        </div>
      </div>

      {/* Major Awards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 10, marginBottom: 18 }}>
        {AWARDS.map((award) => (
          <div
            key={award.id}
            style={{
              background: '#151c24',
              border: '1px solid rgba(245, 158, 11, 0.45)',
              borderRadius: 10,
              padding: 12,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: '#fbbf24', marginBottom: 4 }}>
              <span>{award.prize}</span>
              <span>{award.year}</span>
            </div>
            <h3 style={{ fontSize: '0.94rem', fontWeight: 700, color: '#f8fafc', marginBottom: 4 }}>{award.title}</h3>
            <div style={{ fontSize: '0.75rem', color: '#6ee7b7', marginBottom: 6 }}>{award.org}</div>
            <p style={{ fontSize: '0.8rem', color: '#cbd5e1', lineHeight: 1.45 }}>{award.story}</p>
          </div>
        ))}
      </div>

      {/* Academic Honors */}
      <h3 style={{ fontSize: '0.92rem', color: '#6ee7b7', fontWeight: 700, marginBottom: 8 }}>ACADEMIC DISTINCTIONS</h3>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
        {NARAIN_PROFILE.academicAchievements.map((ach) => (
          <span
            key={ach}
            style={{
              padding: '5px 10px',
              background: '#151c24',
              border: '1px solid #25333d',
              borderRadius: 6,
              fontSize: '0.78rem',
              color: '#e2e8f0',
            }}
          >
            <PixelIcon name="star" size={11} /> {ach}
          </span>
        ))}
      </div>

      {/* Photo Albums */}
      <h3 style={{ fontSize: '0.92rem', color: '#6ee7b7', fontWeight: 700, marginBottom: 8 }}>PHOTO GALLERY</h3>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
        {GALLERY_ALBUMS.map((a) => (
          <button
            key={a.id}
            type="button"
            onClick={() => setAlbumId(a.id)}
            style={{
              padding: '6px 12px',
              borderRadius: 6,
              fontSize: '0.8rem',
              fontWeight: 700,
              background: albumId === a.id ? '#34d399' : '#151c24',
              color: albumId === a.id ? '#090d13' : '#e2e8f0',
              border: '1px solid #25333d',
            }}
          >
            {a.label}
          </button>
        ))}
      </div>
      <p style={{ fontSize: '0.8rem', color: '#94a3b8', marginBottom: 10 }}>{album.subtitle}</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 10, marginBottom: 22 }}>
        {album.photos.map((photo) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setLightbox(photo)}
            style={{
              background: '#151c24',
              border: '1px solid #25333d',
              borderRadius: 8,
              overflow: 'hidden',
              textAlign: 'left',
              padding: 0,
            }}
          >
            <img
              src={photo.src}
              alt={photo.caption}
              style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', objectPosition: 'center 20%', display: 'block' }}
            />
            <div style={{ padding: '6px 8px', fontSize: '0.72rem', color: '#cbd5e1', lineHeight: 1.3 }}>{photo.caption}</div>
          </button>
        ))}
      </div>

      {/* Interviews */}
      <h3 style={{ fontSize: '0.92rem', color: '#6ee7b7', fontWeight: 700, marginBottom: 8 }}>PRESS &amp; INTERVIEWS</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 12 }}>
        {VIDEOS.map((vid) => (
          <div key={vid.embed} style={{ background: '#151c24', border: '1px solid #25333d', borderRadius: 10, padding: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.68rem', color: '#fbbf24', marginBottom: 6 }}>
              <span>{vid.label}</span>
              <a href={vid.watch} target="_blank" rel="noopener noreferrer" style={{ color: '#6ee7b7' }}>YouTube ↗</a>
            </div>
            <div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', borderRadius: 6, overflow: 'hidden', background: '#05080d' }}>
              <iframe
                src={vid.embed}
                title={vid.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
              />
            </div>
          </div>
        ))}
      </div>

      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 999,
            background: 'rgba(5,8,13,0.92)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
            gap: 10,
          }}
        >
          <img
            src={lightbox.src}
            alt={lightbox.caption}
            style={{ maxWidth: '92vw', maxHeight: '78vh', objectFit: 'contain', borderRadius: 8, border: '2px solid #6ee7b7' }}
          />
          <p style={{ color: '#ecfdf5', fontSize: '0.9rem', textAlign: 'center' }}>{lightbox.caption}</p>
          <span style={{ color: '#94a3b8', fontSize: '0.78rem' }}>Click anywhere to close</span>
        </div>
      )}
    </div>
  );
};
