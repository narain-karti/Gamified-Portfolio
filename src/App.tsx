import React, { useEffect, Suspense } from 'react';
import { OSProvider } from '@context/OSContext';
import { ErrorBoundary } from '@/components/atoms/ErrorBoundary/ErrorBoundary';
import { FileSystemProvider } from '@context/FileSystemContext';
import { LoadingSpinner } from '@/components/atoms/LoadingSpinner/LoadingSpinner';
import { AppRegistry } from '@/data/AppRegistry';
import { LanguageProvider } from '@/context/LanguageContext';
import { AnnouncementProvider } from '@/context/AnnouncementContext';
import { SoundProvider } from '@/context/SoundContext';
import { SettingsProvider, useSettings } from '@/context/SettingsContext';
import { CRTEffect } from '@/features/CRTEffect/CRTEffect';
import { ReloadPrompt } from '@/components/pages/ReloadPrompt/ReloadPrompt';
import { SkipNavigation, type AppMode } from '@/components/molecules/SkipNavigation/SkipNavigation';
import { useAppRoute } from '@/hooks/useAppRoute';
import './App.css';

const Desktop = React.lazy(() => import('@/components/pages/Desktop/Desktop').then((m) => ({ default: m.Desktop })));
const BootScreen = React.lazy(() => import('@/components/pages/BootScreen/BootScreen').then((m) => ({ default: m.BootScreen })));
const LoginScreen = React.lazy(() => import('@/components/pages/LoginScreen/LoginScreen').then((m) => ({ default: m.LoginScreen })));
const VideoGame = React.lazy(() => import('@/components/pages/VideoGameScreen/VideoGameScreen').then((m) => ({ default: m.VideoGame })));
const Game = React.lazy(() => import('@/components/pages/Game/Game').then((m) => ({ default: m.Game })));
const PaperScreen = React.lazy(() => import('@/components/pages/PaperScreen/PaperScreen').then((m) => ({ default: m.PaperFold })));
const AwardsHall = React.lazy(() => import('@/features/AwardsHall/AwardsHall').then((m) => ({ default: m.AwardsHall })));
const DevLogs = React.lazy(() => import('@/features/DevLogs/DevLogs').then((m) => ({ default: m.DevLogs })));
const ArcadeHub = React.lazy(() => import('@/features/Arcade/ArcadeHub').then((m) => ({ default: m.ArcadeHub })));

const StandaloneShell: React.FC<{
  title: string;
  currentPath: string;
  onNavigate: (path: string) => void;
  children: React.ReactNode;
}> = ({ title, currentPath, onNavigate, children }) => (
  <div style={{ display: 'flex', flexDirection: 'column', height: '100dvh', background: '#090d13', color: '#e2e8f0' }}>
    <header
      style={{
        flexShrink: 0,
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 8,
        padding: '10px 14px',
        background: '#0f1419',
        borderBottom: '2px solid #25333d',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <button
          type="button"
          onClick={() => onNavigate('/modes')}
          style={{ padding: '4px 10px', background: '#151c24', color: '#6ee7b7', border: '1px solid #34d399', borderRadius: 6, fontSize: '0.8rem', fontWeight: 700 }}
        >
          ← Modes
        </button>
        <strong style={{ color: '#fde047', fontSize: '0.9rem' }}>{title}</strong>
      </div>
      <nav style={{ display: 'flex', flexWrap: 'wrap', gap: 6, fontSize: '0.76rem' }}>
        {[
          { label: 'Home', path: '/' },
          { label: 'Arcade', path: '/arcade' },
          { label: 'Lab', path: '/lab' },
          { label: 'Vault', path: '/vault' },
          { label: 'OS', path: '/desktop' },
          { label: 'Awards', path: '/awards' },
          { label: 'Logs', path: '/logs' },
          { label: 'Resume', path: '/resume' },
        ].map((item) => {
          const active = currentPath === item.path || currentPath.startsWith(`${item.path}/`);
          return (
            <button
              key={item.path}
              type="button"
              onClick={() => onNavigate(item.path)}
              style={{
                padding: '3px 9px',
                borderRadius: 999,
                fontWeight: 700,
                background: active ? '#34d399' : '#151c24',
                color: active ? '#090d13' : '#cbd5e1',
                border: '1px solid #25333d',
              }}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
    <div style={{ flex: 1, minHeight: 0, overflowY: 'auto' }}>{children}</div>
  </div>
);

const App: React.FC = () => {
  const { route, navigate } = useAppRoute();

  useEffect(() => {
    const updateViewportHeight = () => {
      requestAnimationFrame(() => {
        const vh = window.visualViewport?.height ?? window.innerHeight;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
      });
    };
    updateViewportHeight();
    window.visualViewport?.addEventListener('resize', updateViewportHeight);
    window.addEventListener('resize', updateViewportHeight);
    return () => {
      window.visualViewport?.removeEventListener('resize', updateViewportHeight);
      window.removeEventListener('resize', updateViewportHeight);
    };
  }, []);

  const handleSkipNavigation = (mode: AppMode) => {
    if (mode === 'game') navigate('/lab');
    else if (mode === 'desktop') navigate('/desktop');
    else if (mode === 'videogame') navigate('/vault');
    else if (mode === 'paper') navigate('/resume');
  };

  const isGameShell = route.view === 'start' || route.view === 'modes' || route.view === 'lab';

  return (
    <FileSystemProvider>
      <LanguageProvider>
        <AnnouncementProvider>
          <SoundProvider>
            <SettingsProvider>
              <ErrorBoundary>
                <OSProvider
                  apps={AppRegistry}
                  onReboot={() => navigate('/boot')}
                  onReturnToGame={() => navigate('/lab')}
                >
                  <SkipNavigation onNavigate={handleSkipNavigation} currentMode={route.view} />
                  <CRTEffectWrapper />
                  <ReloadPrompt />
                  <main>
                    <Suspense fallback={<div className="app-loader"><LoadingSpinner /></div>}>
                      {isGameShell && (
                        <Game
                          routeView={route.view as 'start' | 'modes' | 'lab'}
                          onNavigate={navigate}
                          onLoginRequest={() => navigate('/boot')}
                          onVideoGameRequest={() => navigate('/vault')}
                        />
                      )}
                      {route.view === 'boot' && <BootScreen onComplete={() => navigate('/login')} />}
                      {route.view === 'login' && (
                        <LoginScreen
                          onLogin={() => navigate('/desktop')}
                          onCancel={() => navigate('/lab')}
                        />
                      )}
                      {route.view === 'desktop' && (
                        <Desktop apps={AppRegistry} initialAppSlug={route.param} onNavigate={navigate} />
                      )}
                      {route.view === 'vault' && (
                        <VideoGame
                          onBack={() => navigate('/lab')}
                          initialProjectId={route.param}
                          onNavigate={navigate}
                        />
                      )}
                      {route.view === 'resume' && (
                        <StandaloneShell title="RESUME / CV · /resume" currentPath={route.path} onNavigate={navigate}>
                          <PaperScreen />
                        </StandaloneShell>
                      )}
                      {route.view === 'awards' && (
                        <StandaloneShell title="HALL OF FAME · /awards" currentPath={route.path} onNavigate={navigate}>
                          <AwardsHall />
                        </StandaloneShell>
                      )}
                      {route.view === 'logs' && (
                        <StandaloneShell title="ENGINEERING LOGS · /logs" currentPath={route.path} onNavigate={navigate}>
                          <DevLogs
                            initialSlug={route.param}
                            onSelectSlug={(slug) => navigate(slug ? `/logs/${slug}` : '/logs')}
                          />
                        </StandaloneShell>
                      )}
                      {route.view === 'arcade' && (
                        <StandaloneShell
                          title={route.param ? `PIXEL ARCADE · /arcade/${route.param}` : 'PIXEL ARCADE · /arcade'}
                          currentPath={route.path}
                          onNavigate={navigate}
                        >
                          <ArcadeHub
                            initialGameId={route.param}
                            onSelectGame={(id) => navigate(id ? `/arcade/${id}` : '/arcade')}
                          />
                        </StandaloneShell>
                      )}
                    </Suspense>
                  </main>
                </OSProvider>
              </ErrorBoundary>
            </SettingsProvider>
          </SoundProvider>
        </AnnouncementProvider>
      </LanguageProvider>
    </FileSystemProvider>
  );
};

const CRTEffectWrapper: React.FC = () => {
  const { crtEnabled } = useSettings();
  if (!crtEnabled) return null;
  return <CRTEffect />;
};

export default App;
