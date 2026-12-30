import { useState, useEffect, useCallback } from 'react';

export type RouteView =
  | 'start'
  | 'modes'
  | 'lab'
  | 'boot'
  | 'login'
  | 'desktop'
  | 'vault'
  | 'resume'
  | 'awards'
  | 'logs'
  | 'arcade';

export interface ParsedRoute {
  view: RouteView;
  param?: string;
  path: string;
}

export function parsePathname(pathname: string): ParsedRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/' || clean === '/home') return { view: 'start', path: '/' };
  if (clean === '/modes' || clean === '/play') return { view: 'modes', path: '/modes' };
  if (clean === '/lab' || clean === '/game' || clean === '/story') return { view: 'lab', path: '/lab' };
  if (clean === '/boot') return { view: 'boot', path: '/boot' };
  if (clean === '/login') return { view: 'login', path: '/login' };
  if (clean === '/resume' || clean === '/cv') return { view: 'resume', path: '/resume' };
  if (clean === '/awards' || clean === '/trophies' || clean === '/hall-of-fame') {
    return { view: 'awards', path: '/awards' };
  }
  if (clean === '/vault' || clean === '/projects') return { view: 'vault', path: '/vault' };
  if (clean.startsWith('/vault/') || clean.startsWith('/projects/')) {
    const id = clean.split('/')[2];
    return { view: 'vault', param: decodeURIComponent(id || ''), path: `/vault/${id}` };
  }
  if (clean === '/desktop' || clean === '/os') return { view: 'desktop', path: '/desktop' };
  if (clean.startsWith('/desktop/') || clean.startsWith('/os/')) {
    const slug = clean.split('/')[2];
    return { view: 'desktop', param: decodeURIComponent(slug || ''), path: `/desktop/${slug}` };
  }
  if (clean === '/logs' || clean === '/blog') return { view: 'logs', path: '/logs' };
  if (clean.startsWith('/logs/') || clean.startsWith('/blog/')) {
    const slug = clean.split('/')[2];
    return { view: 'logs', param: decodeURIComponent(slug || ''), path: `/logs/${slug}` };
  }
  if (clean === '/arcade' || clean === '/games' || clean === '/minigames') {
    return { view: 'arcade', path: '/arcade' };
  }
  if (clean.startsWith('/arcade/') || clean.startsWith('/games/')) {
    const gameId = clean.split('/')[2];
    return { view: 'arcade', param: decodeURIComponent(gameId || ''), path: `/arcade/${gameId}` };
  }
  return { view: 'start', path: '/' };
}

export function useAppRoute() {
  const [route, setRoute] = useState<ParsedRoute>(() =>
    typeof window !== 'undefined' ? parsePathname(window.location.pathname) : { view: 'start', path: '/' }
  );

  useEffect(() => {
    const onPopState = () => {
      setRoute(parsePathname(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((path: string, replace = false) => {
    const normalized = path.startsWith('/') ? path : `/${path}`;
    if (window.location.pathname !== normalized) {
      if (replace) {
        window.history.replaceState({}, '', normalized);
      } else {
        window.history.pushState({}, '', normalized);
      }
    }
    setRoute(parsePathname(normalized));
  }, []);

  return { route, navigate };
}
