import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  X,
  ArrowBigUp,
  Delete,
  MoreHorizontal,
  Space,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { LauncherTile } from '../data/launcherData';
import { TileArtwork } from './TileArtwork';

interface SearchOverlayProps {
  open: boolean;
  tiles: LauncherTile[];
  recentGames: LauncherTile[];
  onSelectTile: (id: string) => void;
  onClose: () => void;
  onNavigateSound?: () => void;
}

interface SearchLayoutMetrics {
  anchorX: number;
  tileSize: number;
  gap: number;
  pitch: number;
}

function getSearchLayoutMetrics(): SearchLayoutMetrics {
  if (typeof window === 'undefined') {
    return { anchorX: 76, tileSize: 126, gap: 14, pitch: 140 };
  }
  const w = window.innerWidth;
  if (w < 640) {
    return { anchorX: 16, tileSize: 96, gap: 12, pitch: 108 };
  }
  if (w < 1024) {
    return { anchorX: 56, tileSize: 124, gap: 14, pitch: 138 };
  }
  return { anchorX: 76, tileSize: 126, gap: 14, pitch: 140 };
}

const DEFAULT_RECENT_ORDER = ['ufc-6', 'gta-vi', 'rdr-2'];

const ALPHA_ROWS = [
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '@'],
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', '#'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', "'", '/'],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '?', '!'],
];

const SYMBOL_ROWS = [
  ['!', '@', '#', '$', '%', '^', '&', '*', '(', ')', '_'],
  ['-', '+', '=', '{', '}', '[', ']', '|', '\\', ':', ';'],
  ['"', '<', '>', '~', '`', '€', '£', '¥', '•', '°', '§'],
  ['¿', '¡', '«', '»', '©', '®', '™', ',', '.', '?', '/'],
];

const ACCENT_ROWS = [
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '@'],
  ['à', 'á', 'â', 'ã', 'ä', 'è', 'é', 'ê', 'ë', 'ì', 'í'],
  ['î', 'ï', 'ò', 'ó', 'ô', 'ö', 'ù', 'ú', 'û', 'ü', 'ñ'],
  ['ç', 'ß', 'œ', 'æ', 'ø', 'å', 'ý', ',', '.', '?', '!'],
];

export const SearchOverlay: React.FC<SearchOverlayProps> = ({
  open,
  tiles,
  recentGames,
  onSelectTile,
  onClose,
  onNavigateSound,
}) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isUpper, setIsUpper] = useState(false);
  const [kbMode, setKbMode] = useState<'abc' | 'sym' | 'acc'>('abc');
  const [focusedKey, setFocusedKey] = useState<string>('y');
  const [metrics, setMetrics] = useState<SearchLayoutMetrics>(getSearchLayoutMetrics);

  // First-page carousel physics state (wheel, drag, border vanish/appear)
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [borderVisible, setBorderVisible] = useState(true);

  const inputRef = useRef<HTMLInputElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const wheelAccumRef = useRef(0);
  const lastWheelStepRef = useRef(0);
  const dragRef = useRef({
    active: false,
    startX: 0,
    didDrag: false,
    startIndex: 0,
  });
  const hasInteractedIndexRef = useRef(false);

  useEffect(() => {
    const handleResize = () => setMetrics(getSearchLayoutMetrics());
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (open) {
      hasInteractedIndexRef.current = false;
      setQuery('');
      setActiveIndex(0);
      setIsUpper(false);
      setKbMode('abc');
      setFocusedKey('y');
      setDragOffset(0);
      setIsDragging(false);
      setBorderVisible(true);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  const playableTiles = useMemo(
    () => tiles.filter((t) => t.category === 'game'),
    [tiles]
  );

  const displayedTiles = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      const recentIds = new Set(recentGames.map((g) => g.id));
      const orderedRest = DEFAULT_RECENT_ORDER.map((id) =>
        playableTiles.find((t) => t.id === id)
      ).filter((t): t is LauncherTile => Boolean(t && !recentIds.has(t.id)));
      const remaining = playableTiles.filter(
        (t) => !recentIds.has(t.id) && !DEFAULT_RECENT_ORDER.includes(t.id)
      );
      return [...recentGames, ...orderedRest, ...remaining];
    }

    return playableTiles.filter(
      (t) =>
        t.title.toLowerCase().includes(trimmed) ||
        t.genre.toLowerCase().includes(trimmed) ||
        t.publisher.toLowerCase().includes(trimmed)
    );
  }, [playableTiles, query, recentGames]);

  const safeActiveIndex = Math.min(
    activeIndex,
    Math.max(0, displayedTiles.length - 1)
  );
  const focusedTile = displayedTiles[safeActiveIndex];

  useEffect(() => {
    hasInteractedIndexRef.current = false;
    setActiveIndex(0);
    setBorderVisible(true);
  }, [query]);

  // Match first-page border animation: hide immediately on switch, reappear on selected tile after 70ms
  useEffect(() => {
    if (!open) return;
    if (!hasInteractedIndexRef.current) {
      hasInteractedIndexRef.current = true;
      return;
    }
    setBorderVisible(false);
    const timer = setTimeout(() => {
      setBorderVisible(true);
    }, 70);
    return () => clearTimeout(timer);
  }, [safeActiveIndex, open]);

  const stepSelection = useCallback(
    (direction: 1 | -1) => {
      if (displayedTiles.length === 0) return;
      setActiveIndex((prev) => {
        const clamped = Math.min(prev, displayedTiles.length - 1);
        const next = Math.max(0, Math.min(displayedTiles.length - 1, clamped + direction));
        if (next !== clamped) {
          onNavigateSound?.();
        }
        return next;
      });
    },
    [displayedTiles.length, onNavigateSound]
  );

  // Smooth wheel stepping mapped to horizontal rail movement (identical to GameCarousel)
  useEffect(() => {
    if (!open) return;
    const el = viewportRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      const primaryDelta =
        Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (primaryDelta === 0) return;

      e.preventDefault();

      const now = performance.now();
      if (
        (wheelAccumRef.current > 0 && primaryDelta < 0) ||
        (wheelAccumRef.current < 0 && primaryDelta > 0)
      ) {
        wheelAccumRef.current = 0;
      }

      wheelAccumRef.current += primaryDelta;

      if (
        Math.abs(wheelAccumRef.current) >= 28 &&
        now - lastWheelStepRef.current >= 75
      ) {
        const direction: 1 | -1 = wheelAccumRef.current > 0 ? 1 : -1;
        stepSelection(direction);
        wheelAccumRef.current = 0;
        lastWheelStepRef.current = now;
      }
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [open, stepSelection]);

  // 1:1 mouse drag scrubbing with smooth snap to nearest game on release (identical to GameCarousel)
  useEffect(() => {
    if (!open) return;

    const handlePointerMove = (e: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag.active) return;

      const dx = e.clientX - drag.startX;
      if (Math.abs(dx) > 5) {
        drag.didDrag = true;
        setIsDragging(true);
        setDragOffset(dx);
      }
    };

    const handlePointerUp = (e: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag.active) return;

      const dx = e.clientX - drag.startX;
      drag.active = false;
      setIsDragging(false);
      setDragOffset(0);

      if (drag.didDrag && displayedTiles.length > 0) {
        const indexDelta = Math.round(-dx / metrics.pitch);
        const targetIndex = Math.max(
          0,
          Math.min(displayedTiles.length - 1, drag.startIndex + indexDelta)
        );
        if (targetIndex !== safeActiveIndex) {
          onNavigateSound?.();
          setActiveIndex(targetIndex);
        }
        setTimeout(() => {
          drag.didDrag = false;
        }, 0);
      } else {
        drag.didDrag = false;
      }
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, [displayedTiles.length, metrics.pitch, onNavigateSound, open, safeActiveIndex]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      didDrag: false,
      startIndex: safeActiveIndex,
    };
  };

  // Global keyboard shortcuts inside search
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'ArrowDown') {
        if (document.activeElement === inputRef.current) {
          e.preventDefault();
          inputRef.current?.blur();
        }
        return;
      }

      if (e.key === 'ArrowUp') {
        if (document.activeElement !== inputRef.current) {
          e.preventDefault();
          inputRef.current?.focus();
        }
        return;
      }

      const canArrowStep =
        document.activeElement !== inputRef.current || query.length === 0;

      if (e.key === 'ArrowRight' && canArrowStep && displayedTiles.length > 0) {
        e.preventDefault();
        stepSelection(1);
      } else if (e.key === 'ArrowLeft' && canArrowStep && displayedTiles.length > 0) {
        e.preventDefault();
        stepSelection(-1);
      } else if (e.key === 'Enter' && focusedTile) {
        e.preventDefault();
        onSelectTile(focusedTile.id);
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    displayedTiles.length,
    focusedTile,
    onClose,
    onSelectTile,
    open,
    query.length,
    stepSelection,
  ]);

  // Insert / delete / move caret via the on-screen PS5 keyboard
  const insertText = (text: string) => {
    onNavigateSound?.();
    const input = inputRef.current;
    if (input) {
      const start = input.selectionStart ?? query.length;
      const end = input.selectionEnd ?? query.length;
      const next = query.slice(0, start) + text + query.slice(end);
      setQuery(next);
      requestAnimationFrame(() => {
        input.focus();
        input.setSelectionRange(start + text.length, start + text.length);
      });
    } else {
      setQuery((prev) => prev + text);
    }
  };

  const handleBackspace = () => {
    onNavigateSound?.();
    const input = inputRef.current;
    if (input) {
      const start = input.selectionStart ?? query.length;
      const end = input.selectionEnd ?? query.length;
      if (start !== end) {
        const next = query.slice(0, start) + query.slice(end);
        setQuery(next);
        requestAnimationFrame(() => {
          input.focus();
          input.setSelectionRange(start, start);
        });
      } else if (start > 0) {
        const next = query.slice(0, start - 1) + query.slice(end);
        setQuery(next);
        requestAnimationFrame(() => {
          input.focus();
          input.setSelectionRange(start - 1, start - 1);
        });
      }
    } else {
      setQuery((prev) => prev.slice(0, -1));
    }
  };

  const moveCaret = (dir: -1 | 1) => {
    onNavigateSound?.();
    const input = inputRef.current;
    if (!input) return;
    const pos = Math.max(0, Math.min(query.length, (input.selectionStart ?? query.length) + dir));
    input.focus();
    input.setSelectionRange(pos, pos);
  };

  const handleDone = () => {
    if (displayedTiles.length > 0 && query.trim().length > 0) {
      onSelectTile((focusedTile ?? displayedTiles[0]).id);
    }
    onClose();
  };

  if (!open) return null;

  const keyRows = kbMode === 'abc' ? ALPHA_ROWS : kbMode === 'sym' ? SYMBOL_ROWS : ACCENT_ROWS;
  const baseTrackX = metrics.anchorX - safeActiveIndex * metrics.pitch;
  const trackX = baseTrackX + dragOffset;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search games"
      className="fixed inset-0 z-50 bg-[#050609]/72 backdrop-blur-[9px] flex flex-col justify-between pt-4 sm:pt-[38px] pb-3 sm:pb-6 overflow-y-auto sm:overflow-hidden ps5-stage-enter"
      onClick={onClose}
    >
      {/* Top Section: Full-Width Pill Search Bar + Left-Anchored Sliding Game Carousel */}
      <div className="w-full flex flex-col min-h-0" onClick={(e) => e.stopPropagation()}>
        <div className="w-full px-4 sm:px-14 lg:px-[76px]">
          <div className="w-full h-[46px] sm:h-[58px] rounded-full bg-black/20 border border-white/75 focus-within:border-white px-4 sm:px-5 flex items-center gap-3 sm:gap-3.5 transition-colors duration-150">
            <Search className="w-[18px] h-[18px] sm:w-[20px] sm:h-[20px] text-white/95 shrink-0" strokeWidth={2.2} />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search your games"
              aria-label="Search your games"
              className="flex-1 min-w-0 bg-transparent text-white caret-white placeholder:text-white/40 text-[16px] sm:text-[20px] font-display font-normal tracking-tight focus:outline-none"
            />
            {query ? (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  inputRef.current?.focus();
                }}
                aria-label="Clear search"
                className="w-7 h-7 rounded-full hover:bg-white/15 flex items-center justify-center text-white/70 hover:text-white cursor-pointer transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="sm:hidden w-7 h-7 rounded-full hover:bg-white/15 flex items-center justify-center text-white/70 hover:text-white cursor-pointer transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="mt-3.5 sm:mt-5 mb-1.5 sm:mb-2 text-[12px] sm:text-[13px] font-normal text-white/65">
            {query.trim()
              ? displayedTiles.length === 0
                ? `No games found for "${query.trim()}"`
                : `Results (${displayedTiles.length})`
              : 'Recently played'}
          </div>
        </div>

        {/* Left-Anchored GPU Sliding Carousel matching the First Page Navigation Animation */}
        <div className="relative w-full group select-none">
          <button
            type="button"
            onClick={() => stepSelection(-1)}
            aria-label="Previous game"
            disabled={safeActiveIndex === 0}
            className="hidden lg:flex absolute left-3 top-[52px] z-30 w-9 h-9 rounded-full bg-black/55 border border-white/15 text-white/85 hover:text-white hover:bg-black/80 items-center justify-center opacity-0 group-hover:opacity-100 disabled:opacity-0 disabled:pointer-events-none transition-opacity duration-150 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => stepSelection(1)}
            aria-label="Next game"
            disabled={safeActiveIndex >= displayedTiles.length - 1}
            className="hidden lg:flex absolute right-3 top-[52px] z-30 w-9 h-9 rounded-full bg-black/55 border border-white/15 text-white/85 hover:text-white hover:bg-black/80 items-center justify-center opacity-0 group-hover:opacity-100 disabled:opacity-0 disabled:pointer-events-none transition-opacity duration-150 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div
            ref={viewportRef}
            onPointerDown={handlePointerDown}
            className={`relative w-full overflow-hidden pt-2 pb-2 sm:pt-2.5 sm:pb-3 min-h-[138px] sm:min-h-[168px] touch-pan-y ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          >
            <div
              className="ps5-carousel-track flex items-start relative z-10"
              style={{
                gap: `${metrics.gap}px`,
                transform: `translate3d(${trackX}px, 0, 0)`,
                transition: isDragging ? 'none' : undefined,
              }}
            >
              {displayedTiles.map((tile, idx) => {
                const isActive = idx === safeActiveIndex;
                const showBorder = isActive && borderVisible && !isDragging;

                return (
                  <div
                    key={tile.id}
                    className="flex flex-col items-start shrink-0"
                    style={{ width: `${metrics.tileSize}px` }}
                  >
                    <div className="relative w-full">
                      {showBorder && (
                        <span
                          key={`${tile.id}-search-border`}
                          aria-hidden="true"
                          className="ps5-border-ring pointer-events-none absolute -inset-[5px] z-20 rounded-[15px] border-[2px] border-white/90"
                        />
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          if (dragRef.current.didDrag) return;
                          if (isActive) {
                            onSelectTile(tile.id);
                            onClose();
                          } else {
                            onNavigateSound?.();
                            setActiveIndex(idx);
                          }
                        }}
                        aria-label={tile.title}
                        aria-pressed={isActive}
                        style={{
                          width: `${metrics.tileSize}px`,
                          height: `${metrics.tileSize}px`,
                        }}
                        className={`ps5-carousel-tile relative rounded-[11px] overflow-hidden cursor-pointer focus-visible:outline-none ${
                          isActive
                            ? 'opacity-100 shadow-[0_14px_34px_rgba(0,0,0,0.68)]'
                            : 'opacity-88 hover:opacity-100 hover:-translate-y-0.5 hover:scale-[1.03]'
                        }`}
                      >
                        <TileArtwork id={tile.id} isFocused={isActive} />

                        {/* One-shot diagonal glossy sheen sweep when entering focus */}
                        {isActive && (
                          <span
                            key={`${tile.id}-search-sheen`}
                            aria-hidden="true"
                            className="ps5-sheen pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                          />
                        )}

                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/20"
                        />
                      </button>
                    </div>

                    <span
                      className={`mt-2.5 text-[12px] font-normal w-full truncate leading-snug transition-colors duration-200 ${
                        isActive ? 'text-white' : 'text-white/75'
                      }`}
                    >
                      {tile.title}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom-Centered PS5 On-Screen Virtual Keyboard */}
      <div
        className="w-full px-2 sm:px-3 flex justify-center mt-auto pt-2 sm:pt-3 shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-[548px] max-w-[calc(100vw-16px)] sm:max-w-[calc(100vw-24px)] rounded-[2px] overflow-hidden shadow-[0_24px_64px_rgba(0,0,0,0.75)] select-none">
          {/* Top Suggestions Strip (slightly lighter charcoal slate) */}
          <div className="h-[34px] sm:h-[38px] px-2.5 sm:px-3 flex items-center gap-2 bg-[#23262e]/78 backdrop-blur-md overflow-x-auto no-scrollbar">
            {query.trim()
              ? displayedTiles.slice(0, 4).map((tile) => (
                  <button
                    key={tile.id}
                    type="button"
                    onClick={() => {
                      onSelectTile(tile.id);
                      onClose();
                    }}
                    className="px-2.5 py-1 rounded-[2px] bg-white/[0.08] hover:bg-white/[0.16] text-[12px] text-white/90 whitespace-nowrap cursor-pointer transition-colors"
                  >
                    {tile.title}
                  </button>
                ))
              : null}
          </div>

          {/* 4×11 Character Key Grid */}
          <div className="bg-[#121419]/82 backdrop-blur-md px-1.5 sm:px-3.5 py-1.5 sm:py-2.5 space-y-0.5">
            {keyRows.map((row, rowIdx) => (
              <div key={rowIdx} className="grid grid-cols-11 gap-0.5">
                {row.map((rawKey) => {
                  const label =
                    kbMode === 'abc' && isUpper && /[a-z]/.test(rawKey)
                      ? rawKey.toUpperCase()
                      : rawKey;
                  const isFocused = focusedKey === label;
                  return (
                    <button
                      key={`${rowIdx}-${rawKey}`}
                      type="button"
                      onMouseEnter={() => setFocusedKey(label)}
                      onClick={() => insertText(label)}
                      className={`h-[34px] sm:h-[42px] flex items-center justify-center rounded-[1px] text-[15px] sm:text-[19px] transition-all duration-75 cursor-pointer ${
                        isFocused
                          ? 'bg-gradient-to-b from-[#6f747e]/60 to-[#454952]/55 text-white font-bold border-[1.5px] border-white/90 shadow-[0_4px_14px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.28)]'
                          : 'text-white/55 hover:text-white hover:bg-white/10 font-light border border-transparent'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Bottom 2 Utility Rows with exact 30-unit column alignment & dark seams */}
          <div className="bg-black/55 pt-[1px] space-y-[1px]">
            {/* Row 5: Shift (8) | ABC (4) | @#: (4) | à (4) | Space (5) | Backspace (5) */}
            <div className="grid grid-cols-[8fr_4fr_4fr_4fr_5fr_5fr] gap-[1px]">
              <button
                type="button"
                onClick={() => {
                  onNavigateSound?.();
                  setIsUpper((prev) => !prev);
                }}
                aria-label="Shift"
                className={`h-[34px] sm:h-[38px] flex items-center justify-center transition-colors cursor-pointer ${
                  isUpper
                    ? 'bg-[#363a44]/95 text-white'
                    : 'bg-[#22252c]/90 hover:bg-[#2d313b]/95 text-white/80 hover:text-white'
                }`}
              >
                <ArrowBigUp className="w-[16px] h-[16px] sm:w-[17px] sm:h-[17px]" strokeWidth={1.85} />
              </button>

              <button
                type="button"
                onClick={() => {
                  onNavigateSound?.();
                  setKbMode('abc');
                }}
                className={`h-[34px] sm:h-[38px] text-[11px] sm:text-[13px] transition-colors cursor-pointer ${
                  kbMode === 'abc'
                    ? 'bg-[#2c3039]/95 text-white font-semibold'
                    : 'bg-[#22252c]/90 hover:bg-[#2d313b]/95 text-white/65 hover:text-white font-medium'
                }`}
              >
                ABC
              </button>

              <button
                type="button"
                onClick={() => {
                  onNavigateSound?.();
                  setKbMode('sym');
                }}
                className={`h-[34px] sm:h-[38px] text-[11px] sm:text-[13px] transition-colors cursor-pointer ${
                  kbMode === 'sym'
                    ? 'bg-[#2c3039]/95 text-white font-semibold'
                    : 'bg-[#22252c]/90 hover:bg-[#2d313b]/95 text-white/70 hover:text-white font-medium'
                }`}
              >
                @#:
              </button>

              <button
                type="button"
                onClick={() => {
                  onNavigateSound?.();
                  setKbMode((prev) => (prev === 'acc' ? 'abc' : 'acc'));
                }}
                className={`h-[34px] sm:h-[38px] text-[12px] sm:text-[14px] transition-colors cursor-pointer ${
                  kbMode === 'acc'
                    ? 'bg-[#2c3039]/95 text-white font-semibold'
                    : 'bg-[#22252c]/90 hover:bg-[#2d313b]/95 text-white/75 hover:text-white font-medium'
                }`}
              >
                à
              </button>

              <button
                type="button"
                onClick={() => insertText(' ')}
                aria-label="Space"
                className="h-[34px] sm:h-[38px] bg-[#22252c]/90 hover:bg-[#2d313b]/95 flex items-center justify-center text-white/80 hover:text-white transition-colors cursor-pointer"
              >
                <Space className="w-[16px] h-[16px] sm:w-[18px] sm:h-[18px]" strokeWidth={1.8} />
              </button>

              <button
                type="button"
                onClick={handleBackspace}
                aria-label="Backspace"
                className="h-[34px] sm:h-[38px] bg-[#22252c]/90 hover:bg-[#2d313b]/95 flex items-center justify-center text-white/80 hover:text-white transition-colors cursor-pointer"
              >
                <Delete className="w-[15px] h-[15px] sm:w-[17px] sm:h-[17px]" strokeWidth={1.85} />
              </button>
            </div>

            {/* Row 6: Left (4) | Right (4) | Options (6) | Reset/Pointer (6) | Done (10) */}
            <div className="grid grid-cols-[4fr_4fr_6fr_6fr_10fr] gap-[1px]">
              <button
                type="button"
                onClick={() => moveCaret(-1)}
                aria-label="Move cursor left"
                className="h-[34px] sm:h-[38px] bg-[#20232a]/92 hover:bg-[#2c3039]/95 flex items-center justify-center text-white/80 hover:text-white transition-colors cursor-pointer"
              >
                <svg viewBox="0 0 12 12" className="w-2.5 h-2.5 fill-current" aria-hidden="true">
                  <path d="M8.5 1.75L2.5 6l6 4.25V1.75z" />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => moveCaret(1)}
                aria-label="Move cursor right"
                className="h-[34px] sm:h-[38px] bg-[#20232a]/92 hover:bg-[#2c3039]/95 flex items-center justify-center text-white/80 hover:text-white transition-colors cursor-pointer"
              >
                <svg viewBox="0 0 12 12" className="w-2.5 h-2.5 fill-current" aria-hidden="true">
                  <path d="M3.5 1.75L9.5 6l-6 4.25V1.75z" />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => {
                  onNavigateSound?.();
                  setKbMode((m) => (m === 'abc' ? 'sym' : m === 'sym' ? 'acc' : 'abc'));
                }}
                aria-label="Keyboard mode"
                className="h-[34px] sm:h-[38px] bg-[#20232a]/92 hover:bg-[#2c3039]/95 flex items-center justify-center text-white/80 hover:text-white transition-colors cursor-pointer"
              >
                <MoreHorizontal className="w-[16px] h-[16px] sm:w-[18px] sm:h-[18px]" />
              </button>

              <button
                type="button"
                onClick={() => {
                  onNavigateSound?.();
                  setQuery('');
                  inputRef.current?.focus();
                }}
                aria-label="Clear input"
                title="Clear search"
                className="h-[34px] sm:h-[38px] bg-[#20232a]/92 hover:bg-[#2c3039]/95 flex items-center justify-center text-white/75 hover:text-white transition-colors cursor-pointer"
              >
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  className="w-[16px] h-[16px] sm:w-[17px] sm:h-[17px] stroke-current"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <circle cx="9" cy="10" r="3.6" />
                  <path d="M9 4.5v1.6M9 13.9v1.6M3.5 10h1.6M12.9 10h1.6" strokeLinecap="round" />
                  <path d="M11.6 11.4l4.2 3.2-1.9.7-.6 1.8-1.7-5.7z" fill="currentColor" stroke="none" />
                </svg>
              </button>

              <button
                type="button"
                onClick={handleDone}
                className="h-[34px] sm:h-[38px] bg-[#20232a]/92 hover:bg-[#2c3039]/95 text-[13px] sm:text-[15px] font-semibold text-white/95 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom-Right Console Keycap Hints */}
      <div
        className="hidden sm:flex fixed bottom-4 right-5 sm:right-7 items-center gap-5 text-[12px] text-white/90 pointer-events-none select-none"
        aria-hidden="true"
      >
        <span className="inline-flex items-center gap-1.5">
          <kbd className="px-1.5 py-[1px] rounded-[3px] border border-white/70 bg-black/25 text-[10px] font-medium leading-snug">
            Enter
          </kbd>
          <span>Select</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <kbd className="px-1.5 py-[1px] rounded-[3px] border border-white/70 bg-black/25 text-[10px] font-medium leading-snug">
            Esc
          </kbd>
          <span>Close</span>
        </span>
      </div>
    </div>
  );
};
