import React, { useEffect, useState } from 'react';
import { ChevronRight, Pause, Play, SkipBack, SkipForward } from 'lucide-react';
import { LauncherTile } from '../data/launcherData';
import { TileArtwork } from './TileArtwork';

interface MediaTrack {
  id: string;
  title: string;
  subtitle: string;
  durationSec: number;
  initialPosSec: number;
}

const LAUNCHER_TRACKS: MediaTrack[] = [
  {
    id: 'ps5-home',
    title: 'PS5 Home',
    subtitle: 'PS Launcher Simulator',
    durationSec: 80, // matches 80s PS5 ambient loop
    initialPosSec: 0,
  },
  {
    id: 'dualsense-ambient',
    title: 'DualSense Horizon',
    subtitle: 'PS Launcher Simulator',
    durationSec: 80,
    initialPosSec: 0,
  },
  {
    id: 'vice-nights',
    title: 'Leonida Dusk',
    subtitle: 'PS Launcher Simulator',
    durationSec: 80,
    initialPosSec: 0,
  },
];

function formatTime(seconds: number): string {
  const clamped = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

interface MediaHubProps {
  selectedMediaId: string;
  games: LauncherTile[];
  bgMusicPlaying: boolean;
  soundEnabled: boolean;
  onToggleBgMusic: () => void;
  onSelectGame: (id: string) => void;
  onLaunchGame: (tile: LauncherTile) => void;
  onSelectSound?: () => void;
}

export const MediaHub: React.FC<MediaHubProps> = ({
  selectedMediaId,
  games,
  bgMusicPlaying,
  soundEnabled,
  onToggleBgMusic,
  onSelectGame,
  onLaunchGame,
  onSelectSound,
}) => {
  const [trackIndex, setTrackIndex] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(LAUNCHER_TRACKS[0].initialPosSec);
  const [hoveredGameId, setHoveredGameId] = useState<string | null>(null);

  const isPlaying = bgMusicPlaying && soundEnabled;
  const currentTrack = LAUNCHER_TRACKS[trackIndex] || LAUNCHER_TRACKS[0];
  const availableGames = games.filter((tile) => tile.category === 'game');

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setElapsedSec((prev) => {
        if (prev + 1 >= currentTrack.durationSec) {
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [currentTrack.durationSec, isPlaying]);

  const handleTrackStep = (delta: 1 | -1) => {
    onSelectSound?.();
    const nextIdx = (trackIndex + delta + LAUNCHER_TRACKS.length) % LAUNCHER_TRACKS.length;
    setTrackIndex(nextIdx);
    setElapsedSec(0);
  };

  if (selectedMediaId === 'media-games') {
    return (
      <section
        aria-label="Games Available"
        className="ps5-stage-enter w-full px-4 sm:px-10 lg:px-14 pt-4 sm:pt-6 pb-12"
      >
        <div className="ps5-stagger-1">
          <div className="flex items-center justify-between gap-3 mb-4 sm:mb-5 max-w-5xl">
            <div className="flex items-baseline gap-2.5 sm:gap-3 min-w-0">
              <h1 className="text-[22px] sm:text-[28px] font-display font-normal text-white/95 tracking-tight truncate">
                Games Available
              </h1>
              <span className="text-[13px] font-medium text-white/45 tabular-nums">
                {availableGames.length}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                if (availableGames[0]) {
                  onSelectGame(availableGames[0].id);
                }
              }}
              className="inline-flex items-center gap-1 text-[13px] font-medium text-white/70 hover:text-white transition-colors cursor-pointer"
            >
              <span>Open in Games</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl">
            {availableGames.map((game) => {
              const isHovered = hoveredGameId === game.id;
              const hoursPlayed =
                game.playTimeMinutes > 0
                  ? game.playTimeMinutes >= 60
                    ? `${(game.playTimeMinutes / 60).toFixed(1)}h played`
                    : `${game.playTimeMinutes}m played`
                  : 'Ready to play';

              return (
                <div
                  key={game.id}
                  role="button"
                  tabIndex={0}
                  onMouseEnter={() => {
                    if (hoveredGameId !== game.id) {
                      setHoveredGameId(game.id);
                      onSelectSound?.();
                    }
                  }}
                  onMouseLeave={() => setHoveredGameId(null)}
                  onClick={() => onSelectGame(game.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectGame(game.id);
                    }
                  }}
                  className={`group relative rounded-[16px] bg-[#151822]/85 backdrop-blur-md p-3 sm:p-3.5 flex items-center gap-3.5 sm:gap-4 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/90 ${
                    isHovered
                      ? 'bg-[#1b1f2c]/95 border-[1.5px] border-white/85 shadow-[inset_0_0_0_2px_rgba(12,14,18,0.88),0_16px_38px_rgba(0,0,0,0.65)]'
                      : 'border border-white/[0.07] hover:border-white/40'
                  }`}
                >
                  <div className="relative w-[76px] h-[76px] sm:w-[96px] sm:h-[96px] rounded-[12px] sm:rounded-[14px] overflow-hidden shrink-0 shadow-[0_10px_24px_rgba(0,0,0,0.55)] ring-1 ring-white/10">
                    <TileArtwork id={game.id} isFocused={isHovered} />
                    {isHovered && (
                      <span
                        aria-hidden="true"
                        className="ps5-sheen pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                      />
                    )}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/20"
                    />
                  </div>

                  <div className="min-w-0 flex-1 flex flex-col justify-between py-0.5">
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="inline-flex items-center justify-center h-[18px] rounded-[4px] overflow-hidden bg-white shadow-xs shrink-0">
                          <img
                            src="/assets/aistudio/ps5icon_d96a1faf.png"
                            alt="PS5"
                            referrerPolicy="no-referrer"
                            className="h-full w-auto object-cover scale-[1.06]"
                          />
                        </span>
                        <span className="text-[11px] text-white/45 tabular-nums">
                          {game.sizeGB} GB
                        </span>
                      </div>

                      <h2 className="text-[16px] sm:text-[17px] font-display font-medium text-white truncate leading-snug">
                        {game.title}
                      </h2>
                      <p className="text-[12px] text-white/50 truncate mt-0.5">
                        {game.genre} · {hoursPlayed}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onLaunchGame(game);
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/12 hover:bg-white/25 border border-white/15 text-[12px] font-semibold text-white transition-colors cursor-pointer"
                      >
                        <Play className="w-3 h-3 fill-white" />
                        <span>Play</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  const progressPct = Math.min(100, Math.max(0, (elapsedSec / currentTrack.durationSec) * 100));

  return (
    <section
      aria-label="Launcher Now Playing"
      className="ps5-stage-enter w-full px-4 sm:pl-14 sm:pr-10 lg:pl-20 pt-6 sm:pt-14 pb-12"
    >
      <div className="max-w-2xl">
        {/* Album Art + Track Title Row */}
        <div className="ps5-stagger-1 flex items-center">
          <div className="w-[88px] h-[88px] sm:w-[132px] sm:h-[132px] rounded-[10px] bg-[#2c295c]/75 backdrop-blur-md border border-white/[0.08] flex items-center justify-center shadow-[0_14px_34px_rgba(0,0,0,0.45)] shrink-0">
            <svg
              viewBox="0 0 64 64"
              className="w-10 h-10 sm:w-12 sm:h-12 text-white/45"
              fill="none"
              aria-hidden="true"
            >
              <path d="M25 22 L43 18.5 L43 24.5 L25 28 Z" fill="currentColor" />
              <rect x="25" y="24" width="3.5" height="19" rx="1" fill="currentColor" />
              <rect x="39.5" y="20" width="3.5" height="19.5" rx="1" fill="currentColor" />
              <ellipse cx="23.2" cy="43.5" rx="5.3" ry="4" transform="rotate(-14 23.2 43.5)" fill="currentColor" />
              <ellipse cx="37.7" cy="39.8" rx="5.3" ry="4" transform="rotate(-14 37.7 39.8)" fill="currentColor" />
            </svg>
          </div>

          <div className="ml-4 sm:ml-7 min-w-0">
            <div className="text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] uppercase text-white/60 mb-1 sm:mb-1.5">
              LAUNCHER · {isPlaying ? 'PLAYING' : 'PAUSED'}
            </div>
            <h1 className="text-[24px] sm:text-[38px] font-display font-semibold text-white tracking-tight leading-[1.08] truncate">
              {currentTrack.title}
            </h1>
            <p className="text-[14px] sm:text-[17px] text-white/60 mt-1 truncate">
              {currentTrack.subtitle}
            </p>
          </div>
        </div>

        {/* Interactive Timeline Scrubber */}
        <div className="ps5-stagger-2 mt-7 flex items-center gap-3.5 max-w-[520px]">
          <span className="text-[12px] text-white/75 tabular-nums w-8">
            {formatTime(elapsedSec)}
          </span>

          <div
            role="slider"
            tabIndex={0}
            aria-label="Track progress"
            aria-valuemin={0}
            aria-valuemax={currentTrack.durationSec}
            aria-valuenow={elapsedSec}
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
              setElapsedSec(Math.round(ratio * currentTrack.durationSec));
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') {
                e.preventDefault();
                setElapsedSec((s) => Math.min(currentTrack.durationSec, s + 10));
              } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                setElapsedSec((s) => Math.max(0, s - 10));
              }
            }}
            className="flex-1 h-5 flex items-center cursor-pointer group focus-visible:outline-none"
          >
            <div className="relative w-full h-[3px] rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-white/75 transition-all duration-150"
                style={{ width: `${progressPct}%` }}
              />
              <span
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)] transition-transform group-hover:scale-125"
                style={{ left: `${progressPct}%` }}
              />
            </div>
          </div>

          <span className="text-[12px] text-white/75 tabular-nums w-8 text-right">
            {formatTime(currentTrack.durationSec)}
          </span>
        </div>

        {/* Play / Prev / Next Controls */}
        <div className="ps5-stagger-3 mt-4 flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => {
              onSelectSound?.();
              onToggleBgMusic();
            }}
            className="flex-1 sm:flex-initial max-w-[220px] min-w-[144px] sm:min-w-[196px] h-[44px] sm:h-[46px] px-6 sm:px-8 rounded-full bg-[#24264f]/75 hover:bg-white/20 backdrop-blur-md border border-white/10 text-white font-semibold text-[15px] inline-flex items-center justify-center gap-2.5 transition-all duration-150 active:scale-95 cursor-pointer shadow-[0_8px_24px_rgba(0,0,0,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4 fill-white" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-white" />
                <span>Play</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleTrackStep(-1)}
            aria-label="Previous track"
            className="w-[44px] h-[44px] sm:w-[46px] sm:h-[46px] shrink-0 rounded-full bg-[#24264f]/75 hover:bg-white/20 backdrop-blur-md border border-white/10 text-white/90 inline-flex items-center justify-center transition-all duration-150 active:scale-95 cursor-pointer shadow-[0_8px_24px_rgba(0,0,0,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <SkipBack className="w-4 h-4 fill-white/90" />
          </button>

          <button
            type="button"
            onClick={() => handleTrackStep(1)}
            aria-label="Next track"
            className="w-[44px] h-[44px] sm:w-[46px] sm:h-[46px] shrink-0 rounded-full bg-[#24264f]/75 hover:bg-white/20 backdrop-blur-md border border-white/10 text-white/90 inline-flex items-center justify-center transition-all duration-150 active:scale-95 cursor-pointer shadow-[0_8px_24px_rgba(0,0,0,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <SkipForward className="w-4 h-4 fill-white/90" />
          </button>
        </div>
      </div>
    </section>
  );
};
