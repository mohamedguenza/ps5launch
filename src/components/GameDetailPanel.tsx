import React, { useEffect, useRef, useState } from 'react';
import {
  MoreHorizontal,
  ChevronRight,
  ChevronLeft,
  Check,
  Download,
  Trophy,
  Clock,
  HardDrive,
  Info,
  Folder,
  ExternalLink,
} from 'lucide-react';
import { LauncherTile } from '../data/launcherData';
import { GameHeroLogo } from './GameHeroBackdrop';

interface GameDetailPanelProps {
  tile: LauncherTile;
  isPlaying: boolean;
  launchCount?: number;
  detailsExpanded: boolean;
  onChangeDetailsExpanded: (expanded: boolean) => void;
  overlayOpen?: boolean;
  soundEnabled?: boolean;
  onToggleSound?: () => void;
  onMenuSound?: () => void;
  onPlay: (tile: LauncherTile) => void;
  onToggleFavorite: (id: string) => void;
  onBackToExplore: () => void;
  onCaptureScreenshot: (tile: LauncherTile) => void;
  onQueueInstall: (tile: LauncherTile) => void;
}

type SubMenuType = null | 'artwork' | 'music' | 'pause' | 'manage';
type CardModalType = null | 'activity' | 'about' | 'details';

interface MenuOption {
  id: string;
  label: string;
  hasChevron?: boolean;
  selected?: boolean;
  action: () => void;
}

export const GameDetailPanel: React.FC<GameDetailPanelProps> = ({
  tile,
  isPlaying,
  launchCount = 0,
  detailsExpanded,
  onChangeDetailsExpanded,
  overlayOpen = false,
  soundEnabled = true,
  onToggleSound,
  onMenuSound,
  onPlay,
  onToggleFavorite,
  onBackToExplore,
  onCaptureScreenshot,
  onQueueInstall,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [subMenu, setSubMenu] = useState<SubMenuType>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [pauseInMenus, setPauseInMenus] = useState(true);
  const [artworkStyle, setArtworkStyle] = useState<'default' | 'cinematic'>('default');
  const [updateStatus, setUpdateStatus] = useState<string | null>(null);
  const [showInfoStrip, setShowInfoStrip] = useState(false);
  const [justCaptured, setJustCaptured] = useState(false);
  const [focusedCard, setFocusedCard] = useState<number>(0);
  const [cardModal, setCardModal] = useState<CardModalType>(null);
  const [locationNotice, setLocationNotice] = useState(false);

  const menuContainerRef = useRef<HTMLDivElement>(null);
  const lastWheelToggleRef = useRef(0);

  useEffect(() => {
    setMenuOpen(false);
    setSubMenu(null);
    setActiveIndex(0);
    setShowInfoStrip(false);
    setUpdateStatus(null);
    setFocusedCard(0);
    setCardModal(null);
    setLocationNotice(false);
  }, [tile.id]);

  // Mouse wheel smoothly transitions between Hero stage and Details Cards stage (no vertical scrollbar)
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (tile.id === 'store' || overlayOpen || menuOpen || cardModal) return;
      if (typeof window !== 'undefined' && window.innerWidth < 768) return;
      if (Math.abs(e.deltaY) < 12) return;

      e.preventDefault();
      const now = performance.now();
      if (now - lastWheelToggleRef.current < 340) return;

      if (e.deltaY > 0 && !detailsExpanded) {
        lastWheelToggleRef.current = now;
        onMenuSound?.();
        onChangeDetailsExpanded(true);
      } else if (e.deltaY < 0 && detailsExpanded) {
        lastWheelToggleRef.current = now;
        onMenuSound?.();
        onChangeDetailsExpanded(false);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [cardModal, detailsExpanded, menuOpen, onChangeDetailsExpanded, onMenuSound, overlayOpen]);

  // Keyboard navigation for Details stage & Card Modals
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (overlayOpen || menuOpen) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (cardModal) {
        if (e.key === 'Escape') {
          e.preventDefault();
          e.stopPropagation();
          onMenuSound?.();
          setCardModal(null);
        }
        return;
      }

      if (tile.id === 'store') return;

      if (e.key === 'ArrowDown' && !detailsExpanded) {
        e.preventDefault();
        e.stopPropagation();
        onMenuSound?.();
        onChangeDetailsExpanded(true);
      } else if ((e.key === 'ArrowUp' || e.key === 'Escape') && detailsExpanded) {
        e.preventDefault();
        e.stopPropagation();
        onMenuSound?.();
        onChangeDetailsExpanded(false);
      } else if (e.key === 'ArrowRight' && detailsExpanded) {
        e.preventDefault();
        e.stopPropagation();
        onMenuSound?.();
        setFocusedCard((c) => Math.min(2, c + 1));
      } else if (e.key === 'ArrowLeft' && detailsExpanded) {
        e.preventDefault();
        e.stopPropagation();
        onMenuSound?.();
        setFocusedCard((c) => Math.max(0, c - 1));
      } else if (e.key === 'Enter' && detailsExpanded) {
        e.preventDefault();
        e.stopPropagation();
        onMenuSound?.();
        setCardModal(focusedCard === 0 ? 'activity' : focusedCard === 1 ? 'about' : 'details');
      }
    };

    window.addEventListener('keydown', handleKey, true);
    return () => window.removeEventListener('keydown', handleKey, true);
  }, [cardModal, detailsExpanded, focusedCard, menuOpen, onChangeDetailsExpanded, onMenuSound, overlayOpen, tile.id]);

  const rootOptions: MenuOption[] = [
    {
      id: 'favorites',
      label: tile.favorite ? 'Remove from Favorites' : 'Add to Favorites',
      hasChevron: false,
      action: () => {
        onToggleFavorite(tile.id);
        setMenuOpen(false);
      },
    },
    {
      id: 'artwork',
      label: 'Change Artwork',
      hasChevron: true,
      action: () => {
        setSubMenu('artwork');
        setActiveIndex(0);
      },
    },
    {
      id: 'music',
      label: 'Theme Music',
      hasChevron: true,
      action: () => {
        setSubMenu('music');
        setActiveIndex(0);
      },
    },
    {
      id: 'pause',
      label: 'Pause in Menus',
      hasChevron: true,
      action: () => {
        setSubMenu('pause');
        setActiveIndex(0);
      },
    },
    {
      id: 'manage',
      label: 'Manage',
      hasChevron: true,
      action: () => {
        setSubMenu('manage');
        setActiveIndex(0);
      },
    },
  ];

  const getSubOptions = (): MenuOption[] => {
    switch (subMenu) {
      case 'artwork':
        return [
          {
            id: 'art-default',
            label: 'Default Cover Artwork',
            selected: artworkStyle === 'default',
            action: () => {
              setArtworkStyle('default');
              setMenuOpen(false);
              setSubMenu(null);
            },
          },
          {
            id: 'art-screenshot',
            label: 'Capture Current Frame',
            action: () => {
              onCaptureScreenshot(tile);
              setArtworkStyle('cinematic');
              setJustCaptured(true);
              setMenuOpen(false);
              setSubMenu(null);
              setTimeout(() => setJustCaptured(false), 2200);
            },
          },
          {
            id: 'back',
            label: 'Back',
            action: () => {
              setSubMenu(null);
              setActiveIndex(1);
            },
          },
        ];

      case 'music':
        return [
          {
            id: 'music-on',
            label: 'Play Theme & Menu Audio',
            selected: soundEnabled,
            action: () => {
              if (!soundEnabled) onToggleSound?.();
              setMenuOpen(false);
              setSubMenu(null);
            },
          },
          {
            id: 'music-off',
            label: 'Mute Theme & Menu Audio',
            selected: !soundEnabled,
            action: () => {
              if (soundEnabled) onToggleSound?.();
              setMenuOpen(false);
              setSubMenu(null);
            },
          },
          {
            id: 'back',
            label: 'Back',
            action: () => {
              setSubMenu(null);
              setActiveIndex(2);
            },
          },
        ];

      case 'pause':
        return [
          {
            id: 'pause-on',
            label: 'Pause Background in Menus',
            selected: pauseInMenus,
            action: () => {
              setPauseInMenus(true);
              setMenuOpen(false);
              setSubMenu(null);
            },
          },
          {
            id: 'pause-off',
            label: 'Keep Running in Menus',
            selected: !pauseInMenus,
            action: () => {
              setPauseInMenus(false);
              setMenuOpen(false);
              setSubMenu(null);
            },
          },
          {
            id: 'back',
            label: 'Back',
            action: () => {
              setSubMenu(null);
              setActiveIndex(3);
            },
          },
        ];

      case 'manage':
        return [
          {
            id: 'info',
            label: showInfoStrip ? 'Hide Game Details' : 'View Game Details',
            action: () => {
              setShowInfoStrip((s) => !s);
              setMenuOpen(false);
              setSubMenu(null);
            },
          },
          {
            id: 'updates',
            label: updateStatus ?? 'Check for Update',
            action: () => {
              setUpdateStatus('Latest version installed');
            },
          },
          {
            id: 'explore',
            label: 'Return to Explore',
            action: () => {
              setMenuOpen(false);
              setSubMenu(null);
              onBackToExplore();
            },
          },
          {
            id: 'back',
            label: 'Back',
            action: () => {
              setSubMenu(null);
              setActiveIndex(4);
            },
          },
        ];

      default:
        return rootOptions;
    }
  };

  const currentOptions = subMenu ? getSubOptions() : rootOptions;

  // Outside click + PS5 keyboard navigation inside options menu
  useEffect(() => {
    if (!menuOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(e.target as Node)
      ) {
        setMenuOpen(false);
        setSubMenu(null);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        if (subMenu) {
          setSubMenu(null);
          setActiveIndex(0);
        } else {
          setMenuOpen(false);
        }
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        e.stopPropagation();
        setActiveIndex((prev) => (prev + 1) % currentOptions.length);
        onMenuSound?.();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        e.stopPropagation();
        setActiveIndex((prev) => (prev - 1 + currentOptions.length) % currentOptions.length);
        onMenuSound?.();
      } else if (e.key === 'ArrowRight') {
        const chosen = currentOptions[activeIndex];
        if (chosen?.hasChevron) {
          e.preventDefault();
          e.stopPropagation();
          onMenuSound?.();
          chosen.action();
        }
      } else if (e.key === 'ArrowLeft' && subMenu) {
        e.preventDefault();
        e.stopPropagation();
        onMenuSound?.();
        setSubMenu(null);
        setActiveIndex(0);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        e.stopPropagation();
        onMenuSound?.();
        currentOptions[activeIndex]?.action();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown, true);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [activeIndex, currentOptions, menuOpen, onMenuSound, subMenu]);

  const hoursPlayed = (tile.playTimeMinutes / 60).toFixed(1);
  const formattedPlayTime =
    tile.playTimeMinutes > 0
      ? tile.playTimeMinutes >= 60
        ? `${hoursPlayed}h`
        : `${tile.playTimeMinutes}m`
      : '—';

  const isStore = tile.id === 'store';

  return (
    <>
      {/* Smooth backdrop darken layer when expanded down to Details view */}
      <div
        aria-hidden="true"
        className={`fixed inset-0 bg-black/68 pointer-events-none transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] z-[5] ${
          detailsExpanded && !isStore ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <section
        aria-label={`${tile.title} hero`}
        className={`w-full md:fixed md:inset-0 z-10 pointer-events-none flex flex-col justify-end px-4 sm:pl-14 sm:pr-10 lg:pl-24 lg:pr-14 pt-4 sm:pt-6 ${
          isStore ? 'pb-14 md:pb-24 lg:pb-28' : 'pb-10 md:pb-40 lg:pb-52'
        }`}
      >
        {/* Unified Logo + Play/Options + 3-Card Stage that glides smoothly up on scroll down */}
        <div
          className={`w-full pointer-events-auto transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
            isStore
              ? 'md:translate-y-0'
              : detailsExpanded
              ? 'md:translate-y-0'
              : 'md:translate-y-[316px] lg:translate-y-[364px]'
          }`}
        >
          <div className="max-w-2xl">
            {/* Stylized PS5 Game Logo */}
            <div
              key={tile.id}
              className={`ps5-logo-enter min-h-[72px] sm:min-h-[88px] flex items-end ${
                isStore ? 'mb-0' : 'mb-5 sm:mb-8'
              }`}
            >
              <GameHeroLogo tile={tile} />
            </div>

            {!isStore && (
              <>
                {/* Play + More (...) Button Row */}
                <div className="flex items-center gap-3 sm:gap-4 relative">
                  {tile.installed ? (
                  <button
                    type="button"
                    onClick={() => onPlay(tile)}
                    className="flex-1 sm:flex-initial min-w-0 sm:min-w-[248px] max-w-[260px] h-[50px] sm:h-[58px] px-7 sm:px-10 rounded-full bg-black/45 hover:bg-white/25 backdrop-blur-md border border-white/15 text-white font-semibold text-[16px] sm:text-[18px] tracking-wide flex items-center justify-center transition-all duration-150 active:scale-95 cursor-pointer shadow-[0_8px_24px_rgba(0,0,0,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span>
                      {isPlaying
                        ? 'Playing · +1h'
                        : tile.category === 'media'
                        ? 'Open'
                        : 'Play'}
                    </span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onQueueInstall(tile)}
                    className="flex-1 sm:flex-initial min-w-0 sm:min-w-[248px] max-w-[260px] h-[50px] sm:h-[58px] px-6 sm:px-10 rounded-full bg-blue-600/90 hover:bg-blue-500 backdrop-blur-md border border-blue-400/30 text-white font-semibold text-[15px] sm:text-[18px] inline-flex items-center justify-center gap-2.5 transition-all duration-150 active:scale-95 cursor-pointer shadow-[0_8px_24px_rgba(37,99,235,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <Download className="w-5 h-5" />
                    <span>Install ({tile.sizeGB} GB)</span>
                  </button>
                )}

              <div ref={menuContainerRef} className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen((prev) => {
                      const next = !prev;
                      if (next) {
                        setSubMenu(null);
                        setActiveIndex(0);
                        onMenuSound?.();
                      }
                      return next;
                    });
                  }}
                  aria-label="Game options"
                  aria-expanded={menuOpen}
                  aria-haspopup="menu"
                  className={`relative z-40 w-[50px] h-[50px] sm:w-[58px] sm:h-[58px] rounded-full backdrop-blur-md border flex items-center justify-center transition-all duration-150 active:scale-95 cursor-pointer shadow-[0_8px_24px_rgba(0,0,0,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    menuOpen
                      ? 'bg-white/75 border-white text-[#12151c]'
                      : 'bg-black/45 hover:bg-white/25 border-white/15 text-white'
                  }`}
                >
                  <MoreHorizontal className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>

                {menuOpen && (
                  <div
                    role="menu"
                    aria-label={`${tile.title} options`}
                    className={`ps5-title-enter fixed left-4 right-4 bottom-5 sm:inset-auto sm:absolute sm:left-[70px] sm:w-[376px] rounded-[6px] sm:rounded-[4px] bg-[#16181c]/[0.98] backdrop-blur-xl border border-white/[0.06] shadow-[0_28px_72px_rgba(0,0,0,0.85)] overflow-hidden z-40 ${
                      detailsExpanded ? 'sm:top-0 sm:bottom-auto' : 'sm:-bottom-6 sm:top-auto'
                    }`}
                  >
                      {subMenu && (
                        <div className="px-5 py-3 text-[13px] font-medium text-white/55 border-b border-white/[0.06]">
                          {subMenu === 'artwork'
                            ? 'Change Artwork'
                            : subMenu === 'music'
                            ? 'Theme Music'
                            : subMenu === 'pause'
                            ? 'Pause in Menus'
                            : 'Manage'}
                        </div>
                      )}

                      <div className="flex flex-col">
                        {currentOptions.map((item, idx) => {
                          const isActive = idx === activeIndex;
                          const isLast = idx === currentOptions.length - 1;
                          return (
                            <div
                              key={item.id}
                              className={`relative ${!isLast ? 'border-b border-white/[0.06]' : ''}`}
                            >
                              <button
                                type="button"
                                role="menuitem"
                                onMouseEnter={() => {
                                  if (activeIndex !== idx) {
                                    setActiveIndex(idx);
                                  }
                                }}
                                onClick={() => {
                                  onMenuSound?.();
                                  item.action();
                                }}
                                className={`relative w-full flex items-center justify-between gap-3 px-5 py-[16px] text-left text-[16px] sm:text-[17px] transition-all duration-150 cursor-pointer ${
                                  isActive
                                    ? 'z-10 rounded-[3px] bg-gradient-to-br from-[#272a30] via-[#2b2e35] to-[#3c4048] text-white font-medium border border-white/80 shadow-[inset_0_0_0_1.5px_rgba(20,22,26,0.72),0_0_18px_rgba(255,255,255,0.14)]'
                                    : 'text-white/90 font-normal hover:text-white border border-transparent'
                                }`}
                              >
                                <span className="flex items-center gap-2.5 truncate">
                                  {item.id === 'back' && (
                                    <ChevronLeft className="w-4 h-4 text-white/75 shrink-0" />
                                  )}
                                  <span className="truncate">{item.label}</span>
                                </span>

                                {item.hasChevron && (
                                  <ChevronRight
                                    className="w-[18px] h-[18px] text-white/75 shrink-0"
                                    strokeWidth={1.8}
                                  />
                                )}

                                {item.selected && (
                                  <Check
                                    className="w-[18px] h-[18px] text-white shrink-0"
                                    strokeWidth={2.2}
                                  />
                                )}
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
              </div>

              {justCaptured && (
                <span className="ps5-title-enter text-xs font-medium text-white/90 bg-black/55 backdrop-blur-md border border-white/15 px-3 py-1.5 rounded-full">
                  Saved to Captures
                </span>
              )}
            </div>

            {showInfoStrip && (
              <div className="ps5-title-enter mt-5 pt-4 border-t border-white/15 max-w-xl text-sm text-white/80 space-y-2.5">
                <p className="text-white/75 leading-relaxed">{tile.description}</p>
                <div className="flex flex-wrap items-center gap-5 text-xs text-white/70 tabular-nums">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#d4a843]" />
                    {hoursPlayed}h played
                  </span>
                  {tile.trophyProgress && (
                    <span className="inline-flex items-center gap-1.5">
                      <Trophy className="w-3.5 h-3.5 text-[#d4a843]" />
                      {tile.trophyProgress.earned}/{tile.trophyProgress.total} trophies
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5">
                    <HardDrive className="w-3.5 h-3.5 text-sky-400" />
                    {tile.sizeGB} GB
                  </span>
                </div>
                </div>
              )}
              </>
            )}
          </div>

          {/* Bottom 3-Card Row: Slides & fades in right below Play + Options on scroll down */}
          {!isStore && (
          <div
            className={`mt-9 max-w-[1100px] w-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              detailsExpanded
                ? 'opacity-100 translate-y-0 pointer-events-auto'
                : 'md:opacity-0 md:translate-y-6 md:pointer-events-none'
            }`}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Card 1: Your Activity */}
              <div
                role="button"
                tabIndex={0}
                onClick={() => {
                  setFocusedCard(0);
                  onMenuSound?.();
                  setCardModal('activity');
                }}
                onMouseEnter={() => setFocusedCard(0)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setFocusedCard(0);
                    setCardModal('activity');
                  }
                }}
                className={`relative rounded-[12px] bg-[#13151c]/90 backdrop-blur-md p-4 sm:p-5 min-h-[172px] sm:h-[204px] flex flex-col justify-between transition-all duration-150 cursor-pointer focus-visible:outline-none ${
                  focusedCard === 0
                    ? 'border-[1.5px] border-[#e7cfc2]/85 shadow-[inset_0_0_0_2px_rgba(12,14,18,0.88),0_14px_34px_rgba(0,0,0,0.65)]'
                    : 'border border-white/[0.06] hover:border-white/20'
                }`}
              >
                <div className="flex items-center gap-2 text-[15px] font-medium text-white/95">
                  <Clock className="w-4 h-4 text-white/60 shrink-0" strokeWidth={1.8} />
                  <span>Your Activity</span>
                </div>

                <div className="grid grid-cols-3 gap-3 my-auto pt-4 tabular-nums">
                  <div>
                    <div className="text-[21px] sm:text-[25px] font-light text-white/95 leading-none">
                      {formattedPlayTime}
                    </div>
                    <div className="text-[12px] text-white/45 mt-2">Play time</div>
                  </div>
                  <div>
                    <div className="text-[21px] sm:text-[25px] font-light text-white/95 leading-none truncate">
                      {tile.lastPlayed ?? '—'}
                    </div>
                    <div className="text-[12px] text-white/45 mt-2">Last played</div>
                  </div>
                  <div>
                    <div className="text-[21px] sm:text-[25px] font-light text-white/95 leading-none">
                      {launchCount}
                    </div>
                    <div className="text-[12px] text-white/45 mt-2">Launches</div>
                  </div>
                </div>

                <div className="text-[12px] text-white/45 pt-3">Added Dec 19, 2026</div>
              </div>

              {/* Card 2: About */}
              <div
                role="button"
                tabIndex={0}
                onClick={() => {
                  setFocusedCard(1);
                  onMenuSound?.();
                  setCardModal('about');
                }}
                onMouseEnter={() => setFocusedCard(1)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setFocusedCard(1);
                    setCardModal('about');
                  }
                }}
                className={`relative rounded-[12px] bg-[#13151c]/90 backdrop-blur-md p-4 sm:p-5 min-h-[168px] sm:h-[204px] flex flex-col justify-between transition-all duration-150 cursor-pointer focus-visible:outline-none ${
                  focusedCard === 1
                    ? 'border-[1.5px] border-[#e7cfc2]/85 shadow-[inset_0_0_0_2px_rgba(12,14,18,0.88),0_14px_34px_rgba(0,0,0,0.65)]'
                    : 'border border-white/[0.06] hover:border-white/20'
                }`}
              >
                <div className="flex items-center gap-2 text-[15px] font-medium text-white/95">
                  <Info className="w-4 h-4 text-white/60 shrink-0" strokeWidth={1.8} />
                  <span>About</span>
                </div>

                <p className="text-[13px] text-white/65 leading-relaxed line-clamp-4 my-auto pt-3">
                  {tile.description}
                </p>

                <div className="text-[12px] text-white/45 pt-3">{tile.publisher}</div>
              </div>

              {/* Card 3: Game Details */}
              <div
                role="button"
                tabIndex={0}
                onClick={() => {
                  setFocusedCard(2);
                  onMenuSound?.();
                  setCardModal('details');
                }}
                onMouseEnter={() => setFocusedCard(2)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setFocusedCard(2);
                    setCardModal('details');
                  }
                }}
                className={`relative rounded-[12px] bg-[#13151c]/90 backdrop-blur-md p-4 sm:p-5 min-h-[168px] sm:h-[204px] flex flex-col justify-between transition-all duration-150 cursor-pointer focus-visible:outline-none ${
                  focusedCard === 2
                    ? 'border-[1.5px] border-[#e7cfc2]/85 shadow-[inset_0_0_0_2px_rgba(12,14,18,0.88),0_14px_34px_rgba(0,0,0,0.65)]'
                    : 'border border-white/[0.06] hover:border-white/20'
                }`}
              >
                <div className="flex items-center gap-2 text-[15px] font-medium text-white/95">
                  <Folder className="w-4 h-4 text-white/60 shrink-0" strokeWidth={1.8} />
                  <span>Game Details</span>
                </div>

                <div className="space-y-2.5 my-auto pt-3 text-[13px]">
                  <div className="flex items-center gap-4">
                    <span className="text-white/45 w-16 shrink-0">Source</span>
                    <span className="text-white/90 truncate">Added manually</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-white/45 w-16 shrink-0">Publisher</span>
                    <span className="text-white/90 truncate">{tile.publisher}</span>
                  </div>
                </div>

                <div className="pt-3">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setFocusedCard(2);
                      setLocationNotice(true);
                      setTimeout(() => setLocationNotice(false), 2600);
                    }}
                    className="inline-flex items-center gap-1.5 text-[12px] text-white/50 hover:text-white/90 transition-colors cursor-pointer"
                  >
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {locationNotice ? `C:\\Games\\${tile.title}` : 'Open file location'}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
          )}
        </div>
      </section>

      {/* Centered Card Detail Modal (matching video frames 00:06–00:07) */}
      {cardModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={tile.title}
          onClick={() => setCardModal(null)}
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-md flex items-center justify-center p-4 ps5-stage-enter"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[540px] rounded-[14px] bg-[#16181c]/[0.96] border border-white/10 shadow-[0_28px_72px_rgba(0,0,0,0.85)] p-5 sm:p-8"
          >
            <h3 className="text-[22px] sm:text-[24px] font-display font-semibold text-white tracking-tight">
              {tile.title}
            </h3>

            {cardModal === 'about' && (
              <p className="mt-3 text-[14px] text-white/75 leading-relaxed">
                {tile.description}
              </p>
            )}

            <div className="mt-5 space-y-3 text-[14px]">
              {cardModal === 'activity' ? (
                <>
                  <div className="flex items-center gap-6">
                    <span className="text-white/45 w-24 shrink-0">Play time</span>
                    <span className="text-white/90 tabular-nums">{formattedPlayTime}</span>
                  </div>
                  <div className="flex items-center gap-6">
                    <span className="text-white/45 w-24 shrink-0">Last played</span>
                    <span className="text-white/90 tabular-nums">{tile.lastPlayed ?? '—'}</span>
                  </div>
                  <div className="flex items-center gap-6">
                    <span className="text-white/45 w-24 shrink-0">Launches</span>
                    <span className="text-white/90 tabular-nums">{launchCount}</span>
                  </div>
                  {tile.trophyProgress && (
                    <div className="flex items-center gap-6">
                      <span className="text-white/45 w-24 shrink-0">Trophies</span>
                      <span className="text-white/90 tabular-nums">
                        {tile.trophyProgress.earned} / {tile.trophyProgress.total}
                      </span>
                    </div>
                  )}
                </>
              ) : (
                <>
                  <div className="flex items-center gap-6">
                    <span className="text-white/45 w-24 shrink-0">Developer</span>
                    <span className="text-white/90">{tile.publisher}</span>
                  </div>
                  <div className="flex items-center gap-6">
                    <span className="text-white/45 w-24 shrink-0">Publisher</span>
                    <span className="text-white/90">{tile.publisher}</span>
                  </div>
                  <div className="flex items-center gap-6">
                    <span className="text-white/45 w-24 shrink-0">Source</span>
                    <span className="text-white/90">Added manually</span>
                  </div>
                  <div className="flex items-center gap-6">
                    <span className="text-white/45 w-24 shrink-0">Size</span>
                    <span className="text-white/90 tabular-nums">{tile.sizeGB} GB</span>
                  </div>
                </>
              )}
            </div>

            <div className="mt-7 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  onMenuSound?.();
                  setCardModal(null);
                }}
                className="inline-flex items-center gap-2 text-[13px] text-white/85 hover:text-white cursor-pointer transition-colors"
              >
                <kbd className="px-2 py-0.5 rounded-[4px] border border-white/55 bg-black/35 text-[11px] font-medium">
                  Esc
                </kbd>
                <span>Close</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
