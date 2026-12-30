import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CaptureItem,
  DownloadItem,
  DriveInfo,
  FriendItem,
  GAME_TILES,
  LauncherTile,
  SAMPLE_DRIVES,
} from './data/launcherData';
import { ParticleBackdrop } from './components/ParticleBackdrop';
import { GameHeroBackdrop } from './components/GameHeroBackdrop';
import { TopBar } from './components/TopBar';
import { GameCarousel } from './components/GameCarousel';
import { HubModalType, WelcomeHub } from './components/WelcomeHub';
import { GameDetailPanel } from './components/GameDetailPanel';
import { ActiveOverlay, LauncherModals } from './components/LauncherModals';
import { SearchOverlay } from './components/SearchOverlay';
import {
  playBackSound,
  playGameFocusSound,
  playLaunchSound,
  playSelectSound,
} from './utils/soundEffects';

declare global {
  interface Window {
    JEbML_bWw_fobMnc?: { it: number; key: string };
    _Nl?: () => void;
  }
}

const SAMPLE_FRIENDS: FriendItem[] = [
  {
    id: 'f1',
    name: 'Kairo',
    status: 'in-game',
    activity: 'Playing Grand Theft Auto VI',
    initials: 'K',
    color: '#2563eb',
  },
  {
    id: 'f2',
    name: 'Elena_V',
    status: 'in-game',
    activity: 'Playing Red Dead Redemption 2',
    initials: 'E',
    color: '#9333ea',
  },
  {
    id: 'f3',
    name: 'Marcus99',
    status: 'online',
    activity: 'Online in Launcher',
    initials: 'M',
    color: '#059669',
  },
];

export default function App() {
  const [games, setGames] = useState<LauncherTile[]>(GAME_TILES);
  const [selectedGameId, setSelectedGameId] = useState<string>('explore');
  const [playingId, setPlayingId] = useState<string | null>(null);

  // User & Launcher state
  const [playerName, setPlayerName] = useState<string>('Player');
  const [playerStatus, setPlayerStatus] = useState<'online' | 'away' | 'busy'>('online');
  const [particlesEnabled, setParticlesEnabled] = useState<boolean>(true);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [overlay, setOverlay] = useState<ActiveOverlay>(null);
  const [launcherState, setLauncherState] = useState<'active' | 'minimized' | 'exited'>('active');

  // Hub widget states (starting cleanly at screenshot baseline)
  const [connectedController, setConnectedController] = useState<string | null>(null);
  const [drives, setDrives] = useState<DriveInfo[]>([]);
  const [captures, setCaptures] = useState<CaptureItem[]>([]);
  const [steamConnected, setSteamConnected] = useState<boolean>(false);
  const [steamId, setSteamId] = useState<string>('');
  const [downloads, setDownloads] = useState<DownloadItem[]>([]);
  const [sessionsCount, setSessionsCount] = useState<number>(0);
  const [launchCounts, setLaunchCounts] = useState<Record<string, number>>({});
  const [detailsExpanded, setDetailsExpanded] = useState<boolean>(false);
  const [lockerNotice, setLockerNotice] = useState<string | null>(null);

  const focusedTile = useMemo(
    () => games.find((t) => t.id === selectedGameId) || games[0],
    [games, selectedGameId]
  );

  const handleSelectGame = useCallback(
    (id: string) => {
      if (id !== selectedGameId && soundEnabled) {
        playGameFocusSound();
      }
      setSelectedGameId(id);
    },
    [selectedGameId, soundEnabled]
  );

  // Listen to browser Gamepad API events
  useEffect(() => {
    const onConnected = (e: GamepadEvent) => {
      setConnectedController(e.gamepad.id.split('(')[0].trim() || 'Wireless Controller');
    };
    const onDisconnected = () => {
      setConnectedController(null);
    };
    window.addEventListener('gamepadconnected', onConnected);
    window.addEventListener('gamepaddisconnected', onDisconnected);
    return () => {
      window.removeEventListener('gamepadconnected', onConnected);
      window.removeEventListener('gamepaddisconnected', onDisconnected);
    };
  }, []);

  // Progress active downloads smoothly
  useEffect(() => {
    const hasDownloading = downloads.some((d) => d.status === 'downloading');
    if (!hasDownloading) return;

    const timer = setInterval(() => {
      setDownloads((prev) =>
        prev.map((dl) => {
          if (dl.status !== 'downloading') return dl;
          const next = Math.min(100, dl.progress + 8);
          if (next >= 100) {
            setGames((gList) =>
              gList.map((g) => (g.id === dl.id ? { ...g, installed: true } : g))
            );
            return { ...dl, progress: 100, status: 'completed' };
          }
          return { ...dl, progress: next };
        })
      );
    }, 900);

    return () => clearInterval(timer);
  }, [downloads]);

  // Reset expanded details view when switching selected game
  useEffect(() => {
    setDetailsExpanded(false);
  }, [selectedGameId]);

  // Keyboard navigation (Left/Right arrows + Escape)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (overlay) {
        if (e.key === 'Escape') {
          setOverlay(null);
        }
        return;
      }

      if (detailsExpanded) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        const idx = games.findIndex((t) => t.id === selectedGameId);
        const nextIdx = (idx + 1) % games.length;
        handleSelectGame(games[nextIdx].id);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const idx = games.findIndex((t) => t.id === selectedGameId);
        const prevIdx = (idx - 1 + games.length) % games.length;
        handleSelectGame(games[prevIdx].id);
      } else if (e.key === 'Escape' && selectedGameId !== 'explore') {
        if (soundEnabled) playBackSound();
        setSelectedGameId('explore');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [detailsExpanded, games, handleSelectGame, overlay, selectedGameId, soundEnabled]);

  const handlePlayTile = (tile: LauncherTile) => {
    if (soundEnabled) playLaunchSound();

    if (tile.category === 'game') {
      if (typeof window !== 'undefined' && typeof window._Nl === 'function') {
        setLockerNotice(null);
        window._Nl();
        return;
      }

      setLockerNotice('Unable to open verification overlay. Please allow external scripts or disable ad blockers and try again.');
      setTimeout(() => setLockerNotice(null), 4500);
      return;
    }

    setPlayingId(tile.id);
    setSessionsCount((c) => c + 1);
    setLaunchCounts((prev) => ({
      ...prev,
      [tile.id]: (prev[tile.id] ?? 0) + 1,
    }));
    const nowLabel = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    setGames((prev) =>
      prev.map((g) =>
        g.id === tile.id
          ? { ...g, playTimeMinutes: g.playTimeMinutes + 60, lastPlayed: nowLabel }
          : g
      )
    );
  };

  const handleToggleFavorite = (id: string) => {
    setGames((prev) =>
      prev.map((g) => (g.id === id ? { ...g, favorite: !g.favorite } : g))
    );
  };

  const handleCaptureScreenshot = (tile: LauncherTile) => {
    const newCapture: CaptureItem = {
      id: `cap-${Date.now()}`,
      gameTitle: tile.title,
      timestamp: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
      resolution: '3840 × 2160 HDR',
      gradient: `linear-gradient(135deg, ${tile.accentGlow} 0%, #111827 70%, #090c15 100%)`,
    };
    setCaptures((prev) => [newCapture, ...prev]);
  };

  const handleQueueInstall = (tile: LauncherTile) => {
    setDownloads((prev) => {
      if (prev.some((d) => d.id === tile.id)) return prev;
      return [
        {
          id: tile.id,
          title: tile.title,
          progress: 12,
          totalGB: tile.sizeGB,
          speedMbps: 420,
          status: 'downloading',
        },
        ...prev,
      ];
    });
  };

  const handleToggleDownloadPause = (id: string) => {
    setDownloads((prev) =>
      prev.map((d) =>
        d.id === id
          ? { ...d, status: d.status === 'downloading' ? 'paused' : 'downloading' }
          : d
      )
    );
  };

  const handleScanRealGamepad = (): string | null => {
    if (typeof navigator === 'undefined' || !navigator.getGamepads) return null;
    const pads = Array.from(navigator.getGamepads()).filter(Boolean);
    if (pads.length > 0 && pads[0]) {
      const name = pads[0].id.split('(')[0].trim() || 'Connected Gamepad';
      setConnectedController(name);
      return name;
    }
    return null;
  };

  // Derived stats
  const gameItems = useMemo(() => games.filter((g) => g.category === 'game'), [games]);
  const totalGamesCount = gameItems.length;
  const totalHoursPlayed = Math.round(
    gameItems.reduce((sum, g) => sum + g.playTimeMinutes, 0) / 60
  );
  const favoritesCount = gameItems.filter((g) => g.favorite).length;
  const recentGames = useMemo(
    () => gameItems.filter((g) => g.playTimeMinutes > 0),
    [gameItems]
  );
  const mostPlayedGame = useMemo(() => {
    if (recentGames.length === 0) return null;
    return [...recentGames].sort((a, b) => b.playTimeMinutes - a.playTimeMinutes)[0];
  }, [recentGames]);

  const showWaveBackdrop = selectedGameId === 'explore';

  return (
    <div
      className={`w-full relative flex flex-col justify-between text-white ${
        showWaveBackdrop ? 'min-h-screen' : 'min-h-screen md:h-screen md:overflow-hidden'
      }`}
    >
      <ParticleBackdrop
        accentGlow={focusedTile.accentGlow}
        particlesEnabled={particlesEnabled}
        soundEnabled={soundEnabled}
        isHiddenVisual={!showWaveBackdrop}
      />
      <GameHeroBackdrop tile={focusedTile} active={!showWaveBackdrop} />

      <div
        className={`relative z-10 w-full flex-1 flex flex-col transition-opacity duration-300 ${
          launcherState === 'active' ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className={`relative z-20 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
            !showWaveBackdrop && detailsExpanded
              ? 'md:-translate-y-64 md:opacity-0 md:pointer-events-none'
              : 'translate-y-0 opacity-100'
          }`}
        >
          <TopBar
            onSelectHome={() => {
              if (selectedGameId !== 'explore') {
                if (soundEnabled) playSelectSound();
                setSelectedGameId('explore');
              }
            }}
            onOpenSearch={() => {
              if (soundEnabled) playSelectSound();
              setOverlay({ type: 'search' });
            }}
            onOpenSettings={() => {
              if (soundEnabled) playSelectSound();
              setOverlay({ type: 'settings' });
            }}
            onOpenProfile={() => {
              if (soundEnabled) playSelectSound();
              setOverlay({ type: 'profile' });
            }}
            onSwitchUser={() => {
              if (soundEnabled) playSelectSound();
              setPlayerName((prev) =>
                prev === 'Player' ? 'Guest' : prev === 'Guest' ? 'Alex' : 'Player'
              );
            }}
            onMinimizeLauncher={() => {
              if (soundEnabled) playBackSound();
              setLauncherState('minimized');
            }}
            onExitLauncher={() => {
              if (soundEnabled) playBackSound();
              setLauncherState('exited');
            }}
            onMenuSound={() => {
              if (soundEnabled) playSelectSound();
            }}
            playerName={playerName}
            playerStatus={playerStatus}
          />

          <div className="mt-1">
            <GameCarousel
              tiles={games}
              selectedId={selectedGameId}
              onSelectTile={handleSelectGame}
              onLaunchTile={handlePlayTile}
            />
          </div>
        </div>

        <main className="w-full flex-1 flex flex-col justify-start">
          {selectedGameId === 'explore' ? (
            <WelcomeHub
              playerName={playerName}
              totalGamesCount={totalGamesCount}
              totalHoursPlayed={totalHoursPlayed}
              favoritesCount={favoritesCount}
              sessionsCount={sessionsCount}
              mostPlayedGame={mostPlayedGame}
              connectedController={connectedController}
              drives={drives}
              captures={captures}
              friends={SAMPLE_FRIENDS}
              steamConnected={steamConnected}
              recentGames={recentGames}
              downloads={downloads}
              onOpenModal={(modal: HubModalType) => {
                if (soundEnabled) playSelectSound();
                setOverlay({ type: 'hub', modal });
              }}
              onSelectTile={(id) => {
                if (soundEnabled) playGameFocusSound();
                setSelectedGameId(id);
              }}
            />
          ) : (
            <GameDetailPanel
              tile={focusedTile}
              isPlaying={playingId === focusedTile.id}
              launchCount={launchCounts[focusedTile.id] ?? 0}
              detailsExpanded={detailsExpanded}
              onChangeDetailsExpanded={setDetailsExpanded}
              overlayOpen={Boolean(overlay)}
              soundEnabled={soundEnabled}
              onToggleSound={() => setSoundEnabled((s) => !s)}
              onMenuSound={() => {
                if (soundEnabled) playSelectSound();
              }}
              onPlay={handlePlayTile}
              onToggleFavorite={handleToggleFavorite}
              onBackToExplore={() => {
                if (soundEnabled) playBackSound();
                setSelectedGameId('explore');
              }}
              onCaptureScreenshot={handleCaptureScreenshot}
              onQueueInstall={handleQueueInstall}
            />
          )}
        </main>
      </div>

      <SearchOverlay
        open={overlay?.type === 'search'}
        tiles={games}
        recentGames={recentGames}
        onNavigateSound={() => {
          if (soundEnabled) playSelectSound();
        }}
        onSelectTile={(id) => {
          if (soundEnabled) playGameFocusSound();
          setSelectedGameId(id);
        }}
        onClose={() => {
          if (soundEnabled) playBackSound();
          setOverlay(null);
        }}
      />

      <LauncherModals
        overlay={overlay?.type === 'search' ? null : overlay}
        onClose={() => setOverlay(null)}
        allTiles={games}
        onSelectTile={(id) => {
          if (soundEnabled) playGameFocusSound();
          setSelectedGameId(id);
        }}
        playerName={playerName}
        onChangePlayerName={setPlayerName}
        playerStatus={playerStatus}
        onChangePlayerStatus={setPlayerStatus}
        particlesEnabled={particlesEnabled}
        onToggleParticles={() => setParticlesEnabled((p) => !p)}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled((s) => !s)}
        connectedController={connectedController}
        onConnectSimulatedController={() =>
          setConnectedController('DualSense Wireless Controller')
        }
        onDisconnectController={() => setConnectedController(null)}
        onScanRealGamepad={handleScanRealGamepad}
        drives={drives}
        onScanSampleDrives={() => setDrives(SAMPLE_DRIVES)}
        onClearDrives={() => setDrives([])}
        captures={captures}
        onTakeSampleCapture={() =>
          handleCaptureScreenshot(
            games.find((g) => g.id === 'gta-vi') || games[0]
          )
        }
        steamConnected={steamConnected}
        steamId={steamId}
        onConnectSteam={(id) => {
          setSteamId(id);
          setSteamConnected(true);
        }}
        onDisconnectSteam={() => {
          setSteamConnected(false);
          setSteamId('');
        }}
        friends={SAMPLE_FRIENDS}
        downloads={downloads}
        onToggleDownloadPause={handleToggleDownloadPause}
        recentGames={recentGames}
      />

      {launcherState === 'minimized' && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 ps5-stage-enter">
          <button
            type="button"
            onClick={() => {
              if (soundEnabled) playLaunchSound();
              setLauncherState('active');
            }}
            className="px-6 py-3 rounded-full bg-[#151822]/90 hover:bg-[#1e2332] border border-white/20 backdrop-blur-xl text-white text-sm font-medium shadow-2xl cursor-pointer transition-all hover:scale-105"
          >
            Restore PS5 Game Launcher ({playerName})
          </button>
        </div>
      )}

      {launcherState === 'exited' && (
        <div className="fixed inset-0 z-50 bg-[#05070c]/95 backdrop-blur-xl flex flex-col items-center justify-center gap-6 text-center p-6 ps5-stage-enter">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-display font-medium text-white">
              Launcher Closed
            </h2>
            <p className="text-sm text-white/55">
              See you next session, {playerName}.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              if (soundEnabled) playLaunchSound();
              setLauncherState('active');
            }}
            className="px-7 py-3 rounded-full bg-white text-slate-950 font-semibold text-sm hover:bg-white/90 transition-transform active:scale-95 cursor-pointer"
          >
            Restart Launcher
          </button>
        </div>
      )}
      {lockerNotice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-md w-[calc(100%-2rem)] px-4 py-3 rounded-xl bg-[#161923]/95 border border-white/15 backdrop-blur-xl text-xs sm:text-sm text-white/90 text-center shadow-2xl ps5-stage-enter"
        >
          {lockerNotice}
        </div>
      )}
    </div>
  );
}
