import React, { useState } from 'react';
import {
  X,
  Search,
  Gamepad2,
  HardDrive,
  Camera,
  Dices,
  ArrowDownToLine,
  Sparkles,
  User,
  Check,
  RefreshCw,
} from 'lucide-react';
import {
  CHANGELOG_ITEMS,
  CaptureItem,
  DownloadItem,
  DriveInfo,
  FriendItem,
  LauncherTile,
} from '../data/launcherData';
import { HubModalType } from './WelcomeHub';
import { TileArtwork } from './TileArtwork';

export type ActiveOverlay =
  | null
  | { type: 'search' }
  | { type: 'settings' }
  | { type: 'profile' }
  | { type: 'hub'; modal: HubModalType };

interface LauncherModalsProps {
  overlay: ActiveOverlay;
  onClose: () => void;
  allTiles: LauncherTile[];
  onSelectTile: (id: string) => void;
  // Settings & Profile
  playerName: string;
  onChangePlayerName: (name: string) => void;
  playerStatus: 'online' | 'away' | 'busy';
  onChangePlayerStatus: (status: 'online' | 'away' | 'busy') => void;
  particlesEnabled: boolean;
  onToggleParticles: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  // Hardware & Hub data
  connectedController: string | null;
  onConnectSimulatedController: () => void;
  onDisconnectController: () => void;
  onScanRealGamepad: () => string | null;
  drives: DriveInfo[];
  onScanSampleDrives: () => void;
  onClearDrives: () => void;
  captures: CaptureItem[];
  onTakeSampleCapture: () => void;
  steamConnected: boolean;
  steamId: string;
  onConnectSteam: (id: string) => void;
  onDisconnectSteam: () => void;
  friends: FriendItem[];
  downloads: DownloadItem[];
  onToggleDownloadPause: (id: string) => void;
  recentGames: LauncherTile[];
}

export const LauncherModals: React.FC<LauncherModalsProps> = ({
  overlay,
  onClose,
  allTiles,
  onSelectTile,
  playerName,
  onChangePlayerName,
  playerStatus,
  onChangePlayerStatus,
  particlesEnabled,
  onToggleParticles,
  soundEnabled,
  onToggleSound,
  connectedController,
  onConnectSimulatedController,
  onDisconnectController,
  onScanRealGamepad,
  drives,
  onScanSampleDrives,
  onClearDrives,
  captures,
  onTakeSampleCapture,
  steamConnected,
  steamId,
  onConnectSteam,
  onDisconnectSteam,
  friends,
  downloads,
  onToggleDownloadPause,
  recentGames,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [steamInput, setSteamInput] = useState(steamId || 'PlayerSteamID');
  const [gamepadScanMessage, setGamepadScanMessage] = useState<string | null>(null);

  if (!overlay) return null;

  const filteredTiles = allTiles.filter(
    (t) =>
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.genre.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#141824] border border-white/12 rounded-[18px] sm:rounded-[20px] shadow-2xl overflow-hidden text-white max-h-[88vh] sm:max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Modal */}
        {overlay.type === 'search' && (
          <>
            <div className="p-5 border-b border-white/10 flex items-center gap-3">
              <Search className="w-5 h-5 text-white/60 shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search games, genres, or media apps..."
                className="flex-1 bg-transparent text-white placeholder:text-white/40 focus:outline-none text-base"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-white/70 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 overflow-y-auto space-y-1.5 max-h-[60vh]">
              {filteredTiles.length === 0 ? (
                <div className="py-10 text-center text-sm text-white/45">
                  No matching titles found for &ldquo;{searchQuery}&rdquo;.
                </div>
              ) : (
                filteredTiles.map((tile) => (
                  <button
                    key={tile.id}
                    type="button"
                    onClick={() => {
                      onSelectTile(tile.id);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between gap-4 p-2.5 rounded-xl hover:bg-white/8 transition-colors text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-11 h-11 rounded-lg overflow-hidden shrink-0 ring-1 ring-white/10">
                        <TileArtwork id={tile.id} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-white truncate">{tile.title}</div>
                        <div className="text-xs text-white/50 truncate">
                          {tile.genre} · {tile.publisher}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs text-white/45 shrink-0">
                      {tile.installed ? 'Ready' : `${tile.sizeGB} GB`}
                    </span>
                  </button>
                ))
              )}
            </div>
          </>
        )}

        {/* Settings Modal */}
        {overlay.type === 'settings' && (
          <>
            <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
              <h2 className="text-lg font-display font-medium">Launcher Settings</h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close settings"
                className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-white/70 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-5 overflow-y-auto">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-medium text-white">Ambient Bokeh Particles</div>
                  <div className="text-xs text-white/50 mt-0.5">
                    Subtle drifting gold dust across the console backdrop
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onToggleParticles}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    particlesEnabled
                      ? 'bg-blue-600 text-white'
                      : 'bg-white/10 text-white/70 hover:bg-white/15'
                  }`}
                >
                  {particlesEnabled ? 'Enabled' : 'Disabled'}
                </button>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-medium text-white">UI Selection Audio</div>
                  <div className="text-xs text-white/50 mt-0.5">
                    Crystalline PS5-style chime when selecting games and launching titles
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onToggleSound}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    soundEnabled
                      ? 'bg-blue-600 text-white'
                      : 'bg-white/10 text-white/70 hover:bg-white/15'
                  }`}
                >
                  {soundEnabled ? 'Enabled' : 'Muted'}
                </button>
              </div>

              <div className="pt-4 border-t border-white/10">
                <label htmlFor="player-name-input" className="block text-sm font-medium text-white">
                  Display Name
                </label>
                <input
                  id="player-name-input"
                  type="text"
                  value={playerName}
                  maxLength={24}
                  onChange={(e) => onChangePlayerName(e.target.value || 'Player')}
                  className="mt-2 w-full bg-white/5 border border-white/15 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-blue-400"
                />
              </div>

              <div className="pt-4 border-t border-white/10 text-xs text-white/50 flex flex-wrap items-center justify-between gap-2">
                <span>PS5 Game Launcher 2.0.0</span>
                <span className="hidden sm:inline">Arrow keys to navigate · Enter to launch</span>
              </div>
            </div>
          </>
        )}

        {/* Profile Modal */}
        {overlay.type === 'profile' && (
          <>
            <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <User className="w-5 h-5 text-indigo-400" />
                <h2 className="text-lg font-display font-medium">Player Profile</h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close profile"
                className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-white/70 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-[#6871eb] flex items-center justify-center text-xl font-bold text-white">
                  {playerName.charAt(0).toUpperCase() || 'P'}
                </div>
                <div>
                  <div className="text-lg font-semibold text-white">{playerName}</div>
                  <div className="text-xs text-white/50 capitalize">Online Status: {playerStatus}</div>
                </div>
              </div>

              <div>
                <div className="text-xs font-medium text-white/60 mb-2">Set Status</div>
                <div className="flex items-center gap-2">
                  {(['online', 'away', 'busy'] as const).map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => onChangePlayerStatus(status)}
                      className={`px-4 py-2 rounded-lg text-xs font-medium capitalize transition-colors cursor-pointer ${
                        playerStatus === status
                          ? 'bg-white text-slate-950'
                          : 'bg-white/8 text-white/75 hover:bg-white/15'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {/* Hub Modals */}
        {overlay.type === 'hub' && overlay.modal === 'controller' && (
          <>
            <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Gamepad2 className="w-5 h-5 text-blue-400" />
                <h2 className="text-lg font-display font-medium">Accessories &amp; Controllers</h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-white/70 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                <div>
                  <div className="text-sm font-medium text-white">
                    {connectedController || 'No Controller Detected'}
                  </div>
                  <div className="text-xs text-white/55 mt-0.5">
                    {connectedController
                      ? 'Player 1 slot active · Ready for navigation'
                      : 'Connect a DualSense or Xbox controller via USB/Bluetooth'}
                  </div>
                </div>
                {connectedController ? (
                  <button
                    type="button"
                    onClick={onDisconnectController}
                    className="self-start sm:self-auto px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-medium cursor-pointer shrink-0"
                  >
                    Disconnect
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onConnectSimulatedController}
                    className="self-start sm:self-auto px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-semibold cursor-pointer shrink-0"
                  >
                    Pair DualSense
                  </button>
                )}
              </div>

              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const found = onScanRealGamepad();
                    setGamepadScanMessage(
                      found
                        ? `Detected hardware controller: ${found}`
                        : 'No physical browser gamepad detected. Press any button on your controller and scan again.'
                    );
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/8 hover:bg-white/15 text-xs font-medium text-white cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Scan Browser Gamepad API</span>
                </button>
              </div>

              {gamepadScanMessage && (
                <p className="text-xs text-white/65">{gamepadScanMessage}</p>
              )}
            </div>
          </>
        )}

        {overlay.type === 'hub' && overlay.modal === 'storage' && (
          <>
            <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <HardDrive className="w-5 h-5 text-blue-400" />
                <h2 className="text-lg font-display font-medium">Console &amp; Drive Storage</h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-white/70 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-4 overflow-y-auto">
              {drives.length === 0 ? (
                <div className="py-6 text-center space-y-3">
                  <p className="text-sm text-white/60">
                    No drives mounted yet. Scan your local library directories to inspect storage usage.
                  </p>
                  <button
                    type="button"
                    onClick={onScanSampleDrives}
                    className="px-5 py-2 rounded-full bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white cursor-pointer"
                  >
                    Scan Library Drives
                  </button>
                </div>
              ) : (
                <>
                  {drives.map((drive) => {
                    const used = drive.gamesGB + drive.mediaGB + drive.otherGB;
                    const free = Math.max(0, drive.totalGB - used);
                    return (
                      <div key={drive.id} className="p-4 rounded-xl bg-white/5 border border-white/10">
                        <div className="flex items-center justify-between text-sm font-medium">
                          <span>{drive.name}</span>
                          <span className="text-white/60 tabular-nums">
                            {free} GB free of {drive.totalGB} GB
                          </span>
                        </div>
                        <div className="text-xs text-white/45 mt-0.5">{drive.mount}</div>
                        <div className="w-full h-2.5 bg-white/10 rounded-full mt-3 overflow-hidden flex">
                          <div
                            className="bg-blue-500 h-full"
                            style={{ width: `${(drive.gamesGB / drive.totalGB) * 100}%` }}
                          />
                          <div
                            className="bg-purple-500 h-full"
                            style={{ width: `${(drive.mediaGB / drive.totalGB) * 100}%` }}
                          />
                          <div
                            className="bg-amber-500 h-full"
                            style={{ width: `${(drive.otherGB / drive.totalGB) * 100}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={onClearDrives}
                      className="text-xs text-white/55 hover:text-white cursor-pointer"
                    >
                      Reset to Unmounted State
                    </button>
                  </div>
                </>
              )}
            </div>
          </>
        )}

        {overlay.type === 'hub' && overlay.modal === 'captures' && (
          <>
            <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Camera className="w-5 h-5 text-white/85" />
                <h2 className="text-lg font-display font-medium">Game Captures</h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-white/70 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-4 overflow-y-auto">
              {captures.length === 0 ? (
                <div className="py-8 text-center space-y-3">
                  <p className="text-sm text-white/55">
                    Screenshots and 4K gameplay clips captured from your launcher appear here.
                  </p>
                  <button
                    type="button"
                    onClick={onTakeSampleCapture}
                    className="px-5 py-2 rounded-full bg-white text-slate-950 text-xs font-semibold hover:bg-white/90 cursor-pointer"
                  >
                    Take Demo Screenshot
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {captures.map((cap) => (
                    <div
                      key={cap.id}
                      className="h-36 rounded-xl border border-white/10 p-3 flex flex-col justify-end"
                      style={{ background: cap.gradient }}
                    >
                      <div className="bg-black/60 backdrop-blur-xs rounded-lg px-2.5 py-1.5 w-fit">
                        <div className="text-xs font-semibold text-white">{cap.gameTitle}</div>
                        <div className="text-[11px] text-white/70 tabular-nums">
                          {cap.resolution} · {cap.timestamp}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {overlay.type === 'hub' && overlay.modal === 'friends' && (
          <>
            <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Dices className="w-5 h-5 text-white/85" />
                <h2 className="text-lg font-display font-medium">Steam Friends Integration</h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-white/70 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-4 overflow-y-auto">
              {!steamConnected ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    onConnectSteam(steamInput.trim() || 'PlayerSteamID');
                  }}
                  className="space-y-3"
                >
                  <p className="text-sm text-white/65">
                    Enter your Steam Vanity URL or 64-bit Steam ID to display live friend activity on your Welcome Hub.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={steamInput}
                      onChange={(e) => setSteamInput(e.target.value)}
                      placeholder="Steam ID or profile name"
                      className="flex-1 bg-white/5 border border-white/15 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-blue-400"
                    />
                    <button
                      type="submit"
                      className="px-5 py-2.5 sm:py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white cursor-pointer whitespace-nowrap"
                    >
                      Connect Steam
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-white/60">
                    <span>Connected as <strong className="text-white">{steamId}</strong></span>
                    <button
                      type="button"
                      onClick={onDisconnectSteam}
                      className="text-rose-400 hover:text-rose-300 cursor-pointer"
                    >
                      Disconnect
                    </button>
                  </div>
                  <div className="space-y-2">
                    {friends.map((f) => (
                      <div
                        key={f.id}
                        className="p-3 rounded-xl bg-white/5 border border-white/8 flex items-center justify-between"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold"
                            style={{ backgroundColor: f.color }}
                          >
                            {f.initials}
                          </div>
                          <div>
                            <div className="text-sm font-medium">{f.name}</div>
                            <div className="text-xs text-white/55">{f.activity}</div>
                          </div>
                        </div>
                        <span className="text-xs text-emerald-400 capitalize">{f.status}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </>
        )}

        {overlay.type === 'hub' && overlay.modal === 'whats-new' && (
          <>
            <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-gradient-to-r from-blue-600/25 to-transparent">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-5 h-5 text-blue-400" />
                <h2 className="text-lg font-display font-medium">What&apos;s New in Launcher 2.0.0</h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-white/70 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-6 overflow-y-auto">
              {CHANGELOG_ITEMS.map((release) => (
                <div key={release.version}>
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-semibold text-white">Version {release.version}</h3>
                    <span className="text-xs text-white/50">{release.date}</span>
                  </div>
                  <ul className="mt-2.5 space-y-2">
                    {release.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-white/75">
                        <Check className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </>
        )}

        {overlay.type === 'hub' && overlay.modal === 'downloads' && (
          <>
            <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ArrowDownToLine className="w-5 h-5 text-blue-400" />
                <h2 className="text-lg font-display font-medium">Downloads &amp; Updates</h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-white/70 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-3 overflow-y-auto">
              {downloads.length === 0 ? (
                <div className="py-8 text-center text-sm text-white/55">
                  No active downloads. Select any uninstalled game in the carousel to queue a download.
                </div>
              ) : (
                downloads.map((dl) => (
                  <div
                    key={dl.id}
                    className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2"
                  >
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-white">{dl.title}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-white/60 tabular-nums">
                          {dl.progress}% · {dl.totalGB} GB
                        </span>
                        {dl.status !== 'completed' && (
                          <button
                            type="button"
                            onClick={() => onToggleDownloadPause(dl.id)}
                            className="text-xs text-blue-400 hover:text-blue-300 cursor-pointer"
                          >
                            {dl.status === 'paused' ? 'Resume' : 'Pause'}
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-500 rounded-full transition-all duration-300"
                        style={{ width: `${dl.progress}%` }}
                      />
                    </div>
                  </div>
                ))
              )}
            </div>
          </>
        )}

        {(overlay.type === 'hub' && (overlay.modal === 'stats' || overlay.modal === 'recent')) && (
          <>
            <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
              <h2 className="text-lg font-display font-medium">
                {overlay.modal === 'stats' ? 'Library Statistics' : 'Recently Played'}
              </h2>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-white/70 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-3 overflow-y-auto">
              {recentGames.length === 0 ? (
                <p className="text-sm text-white/60">
                  No play sessions recorded yet. Select any game in the top carousel and press{' '}
                  <strong className="text-white">Play Game</strong> to start tracking playtime and recent history.
                </p>
              ) : (
                recentGames.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => {
                      onSelectTile(g.id);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg overflow-hidden">
                        <TileArtwork id={g.id} />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-white">{g.title}</div>
                        <div className="text-xs text-white/50">{g.genre}</div>
                      </div>
                    </div>
                    <span className="text-xs text-white/70 tabular-nums">
                      {(g.playTimeMinutes / 60).toFixed(1)}h played
                    </span>
                  </button>
                ))
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
