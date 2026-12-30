import React, { useEffect, useRef, useState } from 'react';
import {
  Search,
  Settings,
  Smile,
  UserRound,
  Maximize,
  Minimize,
  LaptopMinimal,
  CornerUpLeft,
} from 'lucide-react';
import { LauncherMode } from '../data/launcherData';

interface TopBarProps {
  mode: LauncherMode;
  onModeChange: (mode: LauncherMode) => void;
  onOpenSearch: () => void;
  onOpenSettings: () => void;
  onOpenProfile: () => void;
  onSwitchUser: () => void;
  onMinimizeLauncher: () => void;
  onExitLauncher: () => void;
  onMenuSound?: () => void;
  playerName: string;
  playerStatus: 'online' | 'away' | 'busy';
}

export const TopBar: React.FC<TopBarProps> = ({
  mode,
  onModeChange,
  onOpenSearch,
  onOpenSettings,
  onOpenProfile,
  onSwitchUser,
  onMinimizeLauncher,
  onExitLauncher,
  onMenuSound,
  playerName,
  playerStatus,
}) => {
  const [timeString, setTimeString] = useState<string>(() => {
    return new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeItemIndex, setActiveItemIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(
    () => typeof document !== 'undefined' && Boolean(document.fullscreenElement)
  );
  const menuContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateClock = () => {
      setTimeString(new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }));
    };
    const interval = setInterval(updateClock, 15000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore if fullscreen is blocked by iframe permissions
    }
  };

  const menuItems = [
    {
      id: 'profile',
      label: 'Profile',
      icon: Smile,
      action: onOpenProfile,
    },
    {
      id: 'switch-user',
      label: 'Switch User',
      icon: UserRound,
      action: onSwitchUser,
    },
    {
      id: 'fullscreen',
      label: isFullscreen ? 'Exit Full Screen' : 'Switch to Full Screen',
      icon: isFullscreen ? Minimize : Maximize,
      action: toggleFullscreen,
    },
    {
      id: 'minimize',
      label: 'Minimize Launcher',
      icon: LaptopMinimal,
      action: onMinimizeLauncher,
    },
    {
      id: 'exit',
      label: 'Exit Launcher',
      icon: CornerUpLeft,
      action: onExitLauncher,
    },
  ];

  // Close menu on outside click & handle keyboard navigation
  useEffect(() => {
    if (!menuOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(e.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setMenuOpen(false);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        e.stopPropagation();
        setActiveItemIndex((prev) => (prev + 1) % menuItems.length);
        onMenuSound?.();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        e.stopPropagation();
        setActiveItemIndex((prev) => (prev - 1 + menuItems.length) % menuItems.length);
        onMenuSound?.();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        e.stopPropagation();
        const chosen = menuItems[activeItemIndex];
        setMenuOpen(false);
        chosen?.action();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown, true);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [activeItemIndex, menuOpen, onMenuSound]);

  const initial = playerName.trim().charAt(0).toUpperCase() || 'P';
  const statusRingColor =
    playerStatus === 'online'
      ? 'bg-emerald-500'
      : playerStatus === 'away'
      ? 'bg-amber-400'
      : 'bg-rose-500';

  return (
    <header className="relative z-40 w-full px-4 sm:px-10 lg:px-14 pt-4 sm:pt-5 pb-2.5 sm:pb-3 flex items-center justify-between gap-2 sm:gap-8">
      {/* Left: Games / Media Mode Switcher */}
      <nav aria-label="Launcher sections" className="flex items-center gap-4 sm:gap-9 min-w-0">
        <button
          type="button"
          onClick={() => onModeChange('games')}
          className={`text-[18px] sm:text-[25px] font-display tracking-tight transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded-md px-1 ${
            mode === 'games' ? 'text-white font-semibold' : 'text-white/45 font-normal hover:text-white/80'
          }`}
        >
          Games
        </button>
        <button
          type="button"
          onClick={() => onModeChange('media')}
          className={`text-[18px] sm:text-[25px] font-display tracking-tight transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded-md px-1 ${
            mode === 'media' ? 'text-white font-semibold' : 'text-white/45 font-normal hover:text-white/80'
          }`}
        >
          Media
        </button>
      </nav>

      {/* Right: Search, Settings, Profile Avatar + Dropdown, Time */}
      <div className="flex items-center gap-2 sm:gap-7 shrink-0">
        <button
          type="button"
          onClick={onOpenSearch}
          aria-label="Search library"
          title="Search library"
          className="w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-white/85 hover:text-white hover:bg-white/10 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
        >
          <Search className="w-[19px] h-[19px] sm:w-[23px] sm:h-[23px]" strokeWidth={2.2} />
        </button>

        <button
          type="button"
          onClick={onOpenSettings}
          aria-label="Launcher settings"
          title="Settings"
          className="w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-white/85 hover:text-white hover:bg-white/10 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
        >
          <Settings className="w-[19px] h-[19px] sm:w-[23px] sm:h-[23px]" strokeWidth={2} />
        </button>

        <div ref={menuContainerRef} className="relative">
          <button
            type="button"
            onClick={() => {
              setMenuOpen((prev) => {
                const next = !prev;
                if (next) {
                  setActiveItemIndex(0);
                  onMenuSound?.();
                }
                return next;
              });
            }}
            aria-label={`Profile menu: ${playerName}`}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            className={`relative z-50 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#6871eb] hover:bg-[#7780f5] text-white font-semibold text-[14px] sm:text-[16px] flex items-center justify-center transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/90 ${
              menuOpen ? 'ring-2 ring-white scale-105' : 'hover:scale-105'
            }`}
          >
            <span>{initial}</span>
            <span
              aria-hidden="true"
              className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full border-2 border-[#0e121e] ${statusRingColor}`}
            />
          </button>

          {menuOpen && (
            <div
              role="menu"
              aria-label="Profile options"
              className="ps5-title-enter fixed sm:absolute right-4 sm:right-0 lg:right-[68px] top-[66px] sm:top-[58px] w-[calc(100vw-32px)] max-w-[412px] sm:w-[412px] rounded-[14px] bg-[#16181c]/[0.98] backdrop-blur-xl border border-white/[0.06] shadow-[0_28px_72px_rgba(0,0,0,0.85)] overflow-hidden z-50"
            >
                {/* Menu header */}
                <div className="px-5 pt-4 pb-3.5 text-[15px] font-normal text-white/60 border-b border-white/[0.05]">
                  {playerName}
                </div>

                {/* Menu options */}
                <div className="flex flex-col">
                  {menuItems.map((item, idx) => {
                    const Icon = item.icon;
                    const isActive = idx === activeItemIndex;
                    const isLast = idx === menuItems.length - 1;
                    return (
                      <div
                        key={item.id}
                        className={`relative ${!isLast ? 'border-b border-white/[0.05]' : ''}`}
                      >
                        <button
                          type="button"
                          role="menuitem"
                          onMouseEnter={() => {
                            if (activeItemIndex !== idx) {
                              setActiveItemIndex(idx);
                            }
                          }}
                          onClick={() => {
                            setMenuOpen(false);
                            item.action();
                          }}
                          className={`relative w-full flex items-center gap-4 px-5 py-[16px] sm:py-[20px] text-left text-[15px] sm:text-[17px] transition-all duration-150 cursor-pointer ${
                            isActive
                              ? 'z-10 rounded-[6px] bg-gradient-to-br from-[#272a30] via-[#2b2e35] to-[#3c4048] text-white font-medium border border-white/80 shadow-[inset_0_0_0_1.5px_rgba(20,22,26,0.72),0_0_18px_rgba(255,255,255,0.14)]'
                              : 'text-white/90 font-normal hover:text-white border border-transparent'
                          }`}
                        >
                          {item.id === 'profile' ? (
                            <span className="w-[20px] h-[20px] rounded-[4px] bg-white text-[#16181c] flex items-center justify-center shrink-0">
                              <Smile className="w-[16px] h-[16px]" strokeWidth={2.5} />
                            </span>
                          ) : (
                            <Icon
                              className="w-[20px] h-[20px] shrink-0 text-white"
                              strokeWidth={item.id === 'switch-user' ? 2.2 : 1.9}
                              fill={item.id === 'switch-user' ? 'currentColor' : 'none'}
                            />
                          )}
                          <span className="truncate">{item.label}</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
          )}
        </div>

        <time
          className="text-[15px] sm:text-[24px] font-display font-normal text-white/95 tabular-nums tracking-tight whitespace-nowrap select-none"
          dateTime={new Date().toISOString()}
        >
          {timeString}
        </time>
      </div>
    </header>
  );
};
