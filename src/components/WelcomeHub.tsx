import React from 'react';
import {
  Gamepad2,
  Clock,
  Layers,
  Heart,
  Trophy,
  HardDrive,
  Camera,
  Scan,
  Dices,
  ArrowDownToLine,
  ChevronRight,
  History,
} from 'lucide-react';
import {
  CaptureItem,
  DownloadItem,
  DriveInfo,
  FriendItem,
  LauncherTile,
} from '../data/launcherData';

export type HubModalType =
  | 'stats'
  | 'controller'
  | 'storage'
  | 'captures'
  | 'friends'
  | 'recent'
  | 'whats-new'
  | 'downloads';

interface WelcomeHubProps {
  playerName: string;
  totalGamesCount: number;
  totalHoursPlayed: number;
  favoritesCount: number;
  sessionsCount: number;
  mostPlayedGame: LauncherTile | null;
  connectedController: string | null;
  drives: DriveInfo[];
  captures: CaptureItem[];
  friends: FriendItem[];
  steamConnected: boolean;
  recentGames: LauncherTile[];
  downloads: DownloadItem[];
  onOpenModal: (modal: HubModalType) => void;
  onSelectTile: (id: string) => void;
}

export const WelcomeHub: React.FC<WelcomeHubProps> = ({
  playerName,
  totalGamesCount,
  totalHoursPlayed,
  favoritesCount,
  sessionsCount,
  mostPlayedGame,
  connectedController,
  drives,
  captures,
  friends,
  steamConnected,
  recentGames,
  downloads,
  onOpenModal,
  onSelectTile,
}) => {
  // Compute storage totals if drives are mounted
  const totalCapacityGB = drives.reduce((acc, d) => acc + d.totalGB, 0);
  const gamesGB = drives.reduce((acc, d) => acc + d.gamesGB, 0);
  const mediaGB = drives.reduce((acc, d) => acc + d.mediaGB, 0);
  const otherGB = drives.reduce((acc, d) => acc + d.otherGB, 0);
  const usedGB = gamesGB + mediaGB + otherGB;
  const freeGB = Math.max(0, totalCapacityGB - usedGB);

  const circumference = 2 * Math.PI * 30;
  const gamesPct = totalCapacityGB > 0 ? gamesGB / totalCapacityGB : 0;
  const mediaPct = totalCapacityGB > 0 ? mediaGB / totalCapacityGB : 0;
  const otherPct = totalCapacityGB > 0 ? otherGB / totalCapacityGB : 0;

  const activeDownload = downloads.find((d) => d.status === 'downloading');

  return (
    <section
      aria-label="Welcome Hub"
      className="ps5-stage-enter w-full px-4 sm:px-10 lg:px-14 pt-3 pb-10"
    >
      <h1 className="ps5-stagger-1 text-[22px] sm:text-[30px] font-display font-normal text-white/95 tracking-tight mb-4">
        Welcome back, {playerName}
      </h1>

      <div className="ps5-stagger-2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5 items-stretch">
        {/* Column 1: Player Stats, Controller, Drives */}
        <div className="flex flex-col gap-3.5">
          {/* Player Stats Card */}
          <button
            type="button"
            onClick={() => onOpenModal('stats')}
            className="w-full text-left bg-[#151822]/85 hover:bg-[#1b1f2c]/95 border border-white/[0.06] rounded-[16px] px-4 py-3.5 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
          >
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-[14px] font-medium text-white tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <Gamepad2 className="w-4 h-4 text-[#d4a843]" strokeWidth={2.2} />
                <span>{totalGamesCount}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#d4a843]" strokeWidth={2.2} />
                <span>{totalHoursPlayed}h</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-[#d4a843]" strokeWidth={2.2} />
                <span>{sessionsCount}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Heart className="w-4 h-4 text-[#d4a843]" strokeWidth={2.2} />
                <span>{favoritesCount}</span>
              </span>
            </div>

            <div className="flex items-center gap-2 mt-2.5 text-[14px] text-white/95">
              <Trophy className="w-4 h-4 text-[#d4a843] shrink-0" strokeWidth={2.2} />
              <span className="truncate">
                {mostPlayedGame
                  ? `${mostPlayedGame.title} · ${(mostPlayedGame.playTimeMinutes / 60).toFixed(1)}h`
                  : 'No play time yet'}
              </span>
            </div>

            <div className="mt-2.5 pt-0.5">
              <div className="text-[12px] text-white/45 pb-1.5 border-b border-white/15">
                Most played
              </div>
            </div>
          </button>

          {/* Controller Card */}
          <button
            type="button"
            onClick={() => onOpenModal('controller')}
            className="w-full text-left bg-[#151822]/85 hover:bg-[#1b1f2c]/95 border border-white/[0.06] rounded-[16px] px-4 py-3.5 flex items-center gap-4 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
          >
            <div
              className={`w-16 h-16 rounded-full border-[3px] flex flex-col items-center justify-center shrink-0 transition-colors ${
                connectedController
                  ? 'border-blue-400/75 bg-blue-500/15 text-white'
                  : 'border-white/15 bg-white/[0.03] text-white/55'
              }`}
            >
              <span className="text-[10px] font-semibold leading-none mb-0.5 tabular-nums">1</span>
              <Gamepad2 className="w-5 h-5" strokeWidth={2} />
            </div>

            <div className="min-w-0">
              <div className="text-[15px] font-medium text-white truncate">
                {connectedController ? connectedController : 'No Controller'}
              </div>
              <div className="text-[13px] text-white/45 mt-0.5 truncate">
                {connectedController ? 'Wireless DualSense active' : 'Connect a controller to play'}
              </div>
            </div>
          </button>

          {/* Drives / Storage Card */}
          <button
            type="button"
            onClick={() => onOpenModal('storage')}
            className="w-full flex-1 text-left bg-[#151822]/85 hover:bg-[#1b1f2c]/95 border border-white/[0.06] rounded-[16px] px-4 py-3.5 flex items-center justify-between gap-3 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-[14px] font-semibold text-white">
                <HardDrive className="w-4 h-4 text-white/85 shrink-0" strokeWidth={2} />
                <span className="truncate">
                  {drives.length === 0
                    ? 'No drives found'
                    : `${drives.length} ${drives.length === 1 ? 'drive' : 'drives'} active`}
                </span>
              </div>

              <div className="mt-2.5 space-y-1 text-[12px] text-white/60">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0" />
                  <span className="truncate">Games and Apps</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-purple-500 shrink-0" />
                  <span className="truncate">Media Gallery</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                  <span className="truncate">Other</span>
                </div>
              </div>
            </div>

            {/* Circular Donut Ring */}
            <div className="relative w-[76px] h-[76px] shrink-0 flex items-center justify-center">
              <svg viewBox="0 0 76 76" className="w-full h-full -rotate-90">
                <circle
                  cx="38"
                  cy="38"
                  r="30"
                  fill="none"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="6"
                />
                {totalCapacityGB > 0 && (
                  <>
                    <circle
                      cx="38"
                      cy="38"
                      r="30"
                      fill="none"
                      stroke="#3b82f6"
                      strokeWidth="6"
                      strokeDasharray={`${gamesPct * circumference} ${circumference}`}
                      strokeDashoffset={0}
                    />
                    <circle
                      cx="38"
                      cy="38"
                      r="30"
                      fill="none"
                      stroke="#a855f7"
                      strokeWidth="6"
                      strokeDasharray={`${mediaPct * circumference} ${circumference}`}
                      strokeDashoffset={-(gamesPct * circumference)}
                    />
                    <circle
                      cx="38"
                      cy="38"
                      r="30"
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="6"
                      strokeDasharray={`${otherPct * circumference} ${circumference}`}
                      strokeDashoffset={-((gamesPct + mediaPct) * circumference)}
                    />
                  </>
                )}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center leading-tight">
                <span className="text-[11px] font-semibold text-white tabular-nums">
                  {totalCapacityGB === 0 ? '0 KB' : `${freeGB} GB`}
                </span>
                <span className="text-[10px] text-white/45">Free</span>
              </div>
            </div>
          </button>
        </div>

        {/* Column 2: Game Captures Tall Card */}
        <button
          type="button"
          onClick={() => onOpenModal('captures')}
          className="w-full text-left bg-[#151822]/85 hover:bg-[#1b1f2c]/95 border border-white/[0.06] rounded-[16px] p-5 flex flex-col justify-between min-h-[280px] lg:min-h-full transition-colors duration-150 cursor-pointer relative overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
        >
          {captures.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center">
              <Camera className="w-9 h-9 text-white/25" strokeWidth={1.6} />
              <span className="text-[13px] text-white/40 mt-2.5">No captures yet</span>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-center gap-2.5 my-2">
              <div
                className="w-full h-44 rounded-xl border border-white/10 flex flex-col justify-end p-3 relative overflow-hidden"
                style={{ background: captures[0].gradient }}
              >
                <div className="bg-black/55 backdrop-blur-xs rounded-lg px-2.5 py-1.5 w-fit">
                  <div className="text-xs font-semibold text-white">{captures[0].gameTitle}</div>
                  <div className="text-[11px] text-white/70 tabular-nums">
                    {captures[0].resolution} · {captures[0].timestamp}
                  </div>
                </div>
              </div>
              <div className="text-[12px] text-white/55 tabular-nums">
                {captures.length} {captures.length === 1 ? 'capture saved' : 'captures saved'}
              </div>
            </div>
          )}

          <div className="flex items-center gap-2 text-[15px] font-semibold text-white pt-2">
            <Scan className="w-4 h-4 text-white/90" strokeWidth={2.2} />
            <span>Game Captures</span>
          </div>
        </button>

        {/* Column 3: Friends + Recently Played */}
        <div className="flex flex-col gap-3.5">
          {/* Friends Card */}
          <button
            type="button"
            onClick={() => onOpenModal('friends')}
            className="w-full flex-[2.1] text-left bg-[#151822]/85 hover:bg-[#1b1f2c]/95 border border-white/[0.06] rounded-[16px] p-5 flex flex-col justify-between transition-colors duration-150 cursor-pointer min-h-[210px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
          >
            <div>
              <div className="flex items-center gap-2 text-[16px] font-semibold text-white">
                <Dices className="w-4 h-4 text-white/90" strokeWidth={2} />
                <span>Friends</span>
              </div>

              {!steamConnected ? (
                <p className="text-[13px] text-white/45 mt-3 leading-relaxed">
                  Set up Steam Friends to see who&apos;s online and what they play.
                </p>
              ) : (
                <div className="mt-3.5 space-y-2.5">
                  {friends.slice(0, 3).map((friend) => (
                    <div key={friend.id} className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div
                          className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-semibold text-white shrink-0"
                          style={{ backgroundColor: friend.color }}
                        >
                          {friend.initials}
                        </div>
                        <div className="min-w-0">
                          <div className="text-[13px] font-medium text-white truncate">{friend.name}</div>
                          <div className="text-[11px] text-white/50 truncate">{friend.activity}</div>
                        </div>
                      </div>
                      <span className="text-[11px] text-emerald-400 shrink-0 capitalize">
                        {friend.status === 'in-game' ? 'Playing' : friend.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-4 inline-flex items-center gap-1 text-[13px] font-medium text-white/95">
              <span>{steamConnected ? 'Manage Friends' : 'Set Up'}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </button>

          {/* Recently Played Card */}
          <button
            type="button"
            onClick={() => {
              if (recentGames.length > 0) {
                onSelectTile(recentGames[0].id);
              } else {
                onOpenModal('recent');
              }
            }}
            className="w-full flex-1 text-left bg-[#151822]/85 hover:bg-[#1b1f2c]/95 border border-white/[0.06] rounded-[16px] px-5 py-4 flex items-center gap-2.5 transition-colors duration-150 cursor-pointer min-h-[82px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
          >
            <History className="w-4 h-4 text-white/85 shrink-0" strokeWidth={2.2} />
            <span className="text-[15px] font-semibold text-white whitespace-nowrap shrink-0">
              Recently Played
            </span>
            <span className="text-[13px] text-white/45 truncate">
              {recentGames.length > 0
                ? recentGames.map((g) => g.title).join(', ')
                : 'Games you play show up...'}
            </span>
          </button>
        </div>

        {/* Column 4: What's New (Blue Card) + Downloads */}
        <div className="flex flex-col gap-3.5">
          {/* What's New Card */}
          <button
            type="button"
            onClick={() => onOpenModal('whats-new')}
            className="w-full flex-[2.1] text-left rounded-[16px] p-5 flex flex-col justify-end relative overflow-hidden transition-transform duration-200 hover:scale-[1.01] cursor-pointer min-h-[210px] shadow-[0_12px_32px_rgba(14,72,212,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            style={{
              background:
                'radial-gradient(circle at 68% 28%, #2e84ff 0%, #1762eb 45%, #0c3fb8 100%)',
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 -right-10 w-52 h-52 rounded-full bg-sky-300/20 blur-2xl"
            />
            <div className="relative z-10">
              <div className="text-[17px] font-semibold text-white leading-tight">
                What&apos;s New
              </div>
              <div className="text-[13px] text-white/85 mt-1">
                PS5 Game Launcher 2.0.0
              </div>
              <div className="mt-3.5 inline-flex items-center gap-1 text-[13px] font-semibold text-white">
                <span>See what changed</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </button>

          {/* Downloads Card */}
          <button
            type="button"
            onClick={() => onOpenModal('downloads')}
            className="w-full flex-1 text-left bg-[#151822]/85 hover:bg-[#1b1f2c]/95 border border-white/[0.06] rounded-[16px] px-5 py-4 flex flex-col justify-center transition-colors duration-150 cursor-pointer min-h-[82px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
          >
            <div className="flex items-center gap-2 text-[15px] font-semibold text-white">
              <ArrowDownToLine className="w-4 h-4 text-white/85 shrink-0" strokeWidth={2.2} />
              <span>Downloads</span>
            </div>
            {activeDownload ? (
              <div className="mt-2">
                <div className="flex items-center justify-between text-[12px] text-white/80 tabular-nums">
                  <span className="truncate pr-2">{activeDownload.title}</span>
                  <span>{activeDownload.progress}%</span>
                </div>
                <div className="w-full h-1.5 bg-white/10 rounded-full mt-1.5 overflow-hidden">
                  <div
                    className="h-full bg-blue-500 rounded-full transition-all duration-300"
                    style={{ width: `${activeDownload.progress}%` }}
                  />
                </div>
              </div>
            ) : (
              <div className="text-[13px] text-white/45 mt-1">No downloads</div>
            )}
          </button>
        </div>
      </div>
    </section>
  );
};
