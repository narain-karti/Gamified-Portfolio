# NARAIN.OS — Gamified Engineering & Research Portfolio

An interactive, retro-styled gamified portfolio for **Narain Karti** (AI/ML Engineer · Data Science @ IIT Madras · B.Tech AI/ML @ NIAT · Founder @ AxoWeb Technologies) inspired by the RPG + simulated OS architecture of [mewmewdevart/DevCommunityPortfolioChallenge2026](https://github.com/mewmewdevart/DevCommunityPortfolioChallenge2026) and built from the full data, writing, and assets of [narain-karti/Portfolio](https://github.com/narain-karti/Portfolio).

## Features

- **Story Lab (2D RPG Studio Room)** — Custom pixel-art Narain character sprites (4 directions + idle blink), 9 interactive discovery nodes, Quest Log & XP progression (`LV.1` → `LV.5 SYNCED ARCHITECT`), `localStorage` persistence, and `WASD` / Arrow / click-to-walk controls.
- **N-Station 2 Project Vault** — PlayStation 2-style intro & Memory Card vault showcasing all **10 flagship builds** (`DATADOC`, `PROJECT-MELV`, `OTOMO`, `MECH-G`, `PROJECT K`, `ELIO`, `QUORUM`, `DECEPTRIX`, `BEYOND EARTH`, `AXOWEB SYSTEMS`) plus 4 extra repositories and full architecture dossiers.
- **NARAIN.OS Simulated Desktop** — Draggable, resizable multi-window OS featuring:
  - `README.exe` (overview, stats, story, principles, research tracks)
  - `Projects Vault` (category filters, metrics, pipelines, links)
  - `Awards Hall` (5 major wins, 4 academic honors, real photo albums, 3 YouTube interviews)
  - `Dev Logs` (10 commit-history engineering logs & field notes)
  - `Terminal` (`neofetch`, `projects`, `datadoc`, `awards`, `experience`, `stack`, `blogs`, `contact`)
  - `Hairline Lab` (live isometric rigs: `hairline-terminal-rig.html`, `hairline-quorum-ring.html`, `terminal_profile.svg`)
  - `NarainWeb` (full web dossier & copy-email contact)
  - `NarainChat` (chat with Narain, K-Bot, or Quorum Contrarian)
  - `Resume Hub` (inline preview + downloadable `Narain_Karti_Resume.pdf` + `pip install datadoc-cli`)
  - Classic utilities: Calculator, Paint, Camera, Notepad, K-Bot Helper, and `hallucination.exe` easter egg.

## Local Development

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # TypeScript check + Vite production build -> dist/
npm run preview   # Preview production build
npm test          # Vitest suite (16 tests)
```

## Deploy to Vercel

1. Import `https://github.com/narain-karti/Gamified-Portfolio` in Vercel.
2. Vercel auto-detects Vite + `vercel.json` (`buildCommand: npm run build`, `outputDirectory: dist`).
3. Click **Deploy**.
4. *(Optional)* After your live domain is assigned, update the canonical domain inside `index.html`, `public/robots.txt`, and `public/sitemap.xml`.

## Tech Stack

React 19 · TypeScript · Vite 7 · Tailwind CSS v4 · XState · i18next · Vitest · Custom 5× Pixel-Art Assets

## Credits

- Portfolio content, projects, photos & interactive Hairline rigs: **Narain Karti** (`narain-karti/Portfolio`)
- Retro OS & RPG room architecture inspiration: **mewmewdevart** (`DevCommunityPortfolioChallenge2026`, MIT License)
