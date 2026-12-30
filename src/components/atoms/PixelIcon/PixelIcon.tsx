import React from 'react';

export type PixelIconName =
  | 'gamepad'
  | 'trophy'
  | 'book'
  | 'pc'
  | 'backpack'
  | 'rocket'
  | 'orbit'
  | 'grad'
  | 'bot'
  | 'coffee'
  | 'globe'
  | 'diamond'
  | 'chat'
  | 'doc'
  | 'bolt'
  | 'star'
  | 'check'
  | 'close'
  | 'play'
  | 'terminal';

interface PixelIconProps {
  name: PixelIconName;
  size?: number;
  className?: string;
  title?: string;
}

const ICONS: Record<PixelIconName, React.ReactNode> = {
  gamepad: (
    <>
      <path d="M2 5h12v6H2z" fill="#090d13" />
      <path d="M3 6h10v4H3z" fill="#34d399" />
      <path d="M2 10h3v2H2zM11 10h3v2h-3z" fill="#10b981" />
      <path d="M5 7h1v2H5zM4 7.5h3v1H4z" fill="#090d13" />
      <rect x="10" y="7" width="1.2" height="1.2" fill="#f59e0b" />
      <rect x="11.5" y="8" width="1.2" height="1.2" fill="#fde047" />
    </>
  ),
  trophy: (
    <>
      <path d="M4 2h8v6H4z" fill="#f59e0b" />
      <path d="M5 3h2v4H5z" fill="#fde047" />
      <path d="M2 3h2v3H2zM12 3h2v3h-2z" fill="#d97706" />
      <path d="M7 8h2v3H7z" fill="#f59e0b" />
      <path d="M4 11h8v3H4z" fill="#1e293b" />
      <path d="M4 12h8v1H4z" fill="#34d399" />
    </>
  ),
  book: (
    <>
      <path d="M2 2h12v12H2z" fill="#090d13" />
      <path d="M3 3h4v10H3z" fill="#34d399" />
      <path d="M9 3h4v10H9z" fill="#f59e0b" />
      <path d="M7 3h2v10H7z" fill="#0f172a" />
      <path d="M4 5h2v1H4zM4 7h2v1H4zM10 5h2v1h-2zM10 7h2v1h-2z" fill="#ecfdf5" />
    </>
  ),
  pc: (
    <>
      <path d="M2 2h12v9H2z" fill="#475569" />
      <path d="M3 3h10v7H3z" fill="#0d171c" />
      <path d="M4 4h5v1H4zM4 6h7v1H4zM4 8h3v1H4z" fill="#6ee7b7" />
      <path d="M6 11h4v2H6zM4 13h8v1H4z" fill="#64748b" />
    </>
  ),
  backpack: (
    <>
      <path d="M6 2h4v2H6z" fill="#92400e" />
      <path d="M3 4h10v10H3z" fill="#3b82f6" />
      <path d="M4 5h8v8H4z" fill="#60a5fa" />
      <path d="M5 8h6v4H5z" fill="#f59e0b" />
      <path d="M7 9h2v1H7z" fill="#fef3c7" />
    </>
  ),
  rocket: (
    <>
      <path d="M7 1h2v2H7z" fill="#fde047" />
      <path d="M6 3h4v6H6z" fill="#e2e8f0" />
      <path d="M7 4h2v2H7z" fill="#38bdf8" />
      <path d="M4 7h2v4H4zM10 7h2v4h-2z" fill="#f59e0b" />
      <path d="M6 10h4v2H6z" fill="#94a3b8" />
      <path d="M7 12h2v3H7z" fill="#f97316" />
    </>
  ),
  orbit: (
    <>
      <path d="M5 2h6v2H5zM5 12h6v2H5zM2 5h2v6H2zM12 5h2v6h-2z" fill="#34d399" />
      <rect x="3" y="3" width="2" height="2" fill="#f59e0b" />
      <rect x="11" y="3" width="2" height="2" fill="#f59e0b" />
      <rect x="3" y="11" width="2" height="2" fill="#f59e0b" />
      <rect x="11" y="11" width="2" height="2" fill="#f59e0b" />
      <rect x="6.5" y="6.5" width="3" height="3" fill="#60a5fa" />
    </>
  ),
  grad: (
    <>
      <path d="M8 2L1 6l7 4 7-4-7-4z" fill="#1e293b" />
      <path d="M8 3L3 6l5 3 5-3-5-3z" fill="#34d399" />
      <path d="M4 8v4l4 2 4-2V8l-4 2-4-2z" fill="#0f766e" />
      <path d="M13 6h1.5v6H13z" fill="#f59e0b" />
    </>
  ),
  bot: (
    <>
      <path d="M7.5 1h1v2h-1z" fill="#94a3b8" />
      <rect x="7" y="0.5" width="2" height="1.5" fill="#fde047" />
      <path d="M3 4h10v7H3z" fill="#475569" />
      <path d="M4 5h8v5H4z" fill="#090d13" />
      <rect x="5" y="6.5" width="2" height="2" fill="#6ee7b7" />
      <rect x="9" y="6.5" width="2" height="2" fill="#6ee7b7" />
      <path d="M4 11h2v3H4zM10 11h2v3h-2z" fill="#1e293b" />
    </>
  ),
  coffee: (
    <>
      <rect x="5" y="1" width="1.5" height="3" fill="#cbd5e1" />
      <rect x="9" y="2" width="1.5" height="2.5" fill="#e2e8f0" />
      <path d="M4 6h8v6H4z" fill="#f59e0b" />
      <path d="M5 6h2v5H5z" fill="#fde047" />
      <path d="M4 5h8v1H4z" fill="#78350f" />
      <path d="M2 12h12v2H2z" fill="#d97706" />
    </>
  ),
  globe: (
    <>
      <path d="M4 2h8v2H4zM2 4h12v8H2zM4 12h8v2H4z" fill="#0284c7" />
      <path d="M5 4h3v3H5zM9 6h3v3H9zM6 9h3v3H6z" fill="#34d399" />
    </>
  ),
  diamond: (
    <>
      <path d="M7 2h2v2H7zM5 4h6v2H5zM3 6h10v4H3zM5 10h6v2H5zM7 12h2v2H7z" fill="#34d399" />
      <rect x="6.5" y="6.5" width="3" height="3" fill="#ecfdf5" />
    </>
  ),
  chat: (
    <>
      <path d="M2 3h12v8H6l-3 3v-3H2z" fill="#34d399" />
      <rect x="5" y="6" width="2" height="2" fill="#090d13" />
      <rect x="9" y="6" width="2" height="2" fill="#090d13" />
    </>
  ),
  doc: (
    <>
      <path d="M3 1h7l3 3v11H3z" fill="#e2e8f0" />
      <path d="M10 1v3h3z" fill="#94a3b8" />
      <path d="M5 6h6v1H5zM5 8h6v1H5zM5 10h4v1H5z" fill="#0f766e" />
    </>
  ),
  bolt: (
    <>
      <path d="M9 1L3 9h4l-1 6 7-8H9l0-6z" fill="#fde047" />
    </>
  ),
  star: (
    <>
      <path d="M7 1h2v3H7zM5 4h6v2H5zM1 6h14v2H1zM3 8h10v2H3zM4 10h3v4H4zM9 10h3v4H9z" fill="#fde047" />
    </>
  ),
  check: (
    <>
      <path d="M2 8h2v2H2zM4 10h2v2H4zM6 8h2v2H6zM8 6h2v2H8zM10 4h2v2h-2zM12 2h2v2h-2z" fill="#6ee7b7" />
    </>
  ),
  close: (
    <>
      <path d="M3 3h2v2H3zM5 5h2v2H5zM7 7h2v2H7zM9 9h2v2H9zM11 11h2v2h-2zM11 3h2v2h-2zM9 5h2v2H9zM5 9h2v2H5zM3 11h2v2H3z" fill="currentColor" />
    </>
  ),
  play: (
    <>
      <path d="M4 2h2v12H4zM6 4h2v8H6zM8 5h2v6H8zM10 6h2v4h-2zM12 7h1v2h-1z" fill="currentColor" />
    </>
  ),
  terminal: (
    <>
      <path d="M1 2h14v12H1z" fill="#090d13" />
      <path d="M2 3h12v10H2z" fill="#151c24" />
      <path d="M4 5h2v2H4zM6 7h2v2H6zM4 9h2v2H4z" fill="#34d399" />
      <path d="M8 10h4v1.5H8z" fill="#fde047" />
    </>
  ),
};

export const PixelIcon: React.FC<PixelIconProps> = ({ name, size = 14, className, title }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    shapeRendering="crispEdges"
    aria-hidden={title ? undefined : true}
    aria-label={title}
    role={title ? 'img' : undefined}
    className={className}
    style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0 }}
  >
    {ICONS[name]}
  </svg>
);
