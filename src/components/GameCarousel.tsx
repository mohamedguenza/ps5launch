import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { LauncherTile } from '../data/launcherData';
import { TileArtwork } from './TileArtwork';

interface GameCarouselProps {
  tiles: LauncherTile[];
  selectedId: string;
  onSelectTile: (id: string) => void;
  onLaunchTile?: (tile: LauncherTile) => void;
}

interface LayoutMetrics {
  anchorX: number;
  smallSize: number;
  focusedSize: number;
  gap: number;
  pitch: number;
}

function getLayoutMetrics(): LayoutMetrics {
  if (typeof window === 'undefined') {
    return { anchorX: 56, smallSize: 82, focusedSize: 132, gap: 12, pitch: 94 };
  }
  const w = window.innerWidth;
  if (w < 480) {
    return { anchorX: 16, smallSize: 64, focusedSize: 102, gap: 10, pitch: 74 };
  }
  if (w < 640) {
    return { anchorX: 22, smallSize: 70, focusedSize: 112, gap: 10, pitch: 80 };
  }
  if (w < 1024) {
    return { anchorX: 40, smallSize: 80, focusedSize: 128, gap: 12, pitch: 92 };
  }
  return { anchorX: 56, smallSize: 82, focusedSize: 132, gap: 12, pitch: 94 };
}

export const GameCarousel: React.FC<GameCarouselProps> = ({
  tiles,
  selectedId,
  onSelectTile,
  onLaunchTile,
}) => {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [metrics, setMetrics] = useState<LayoutMetrics>(getLayoutMetrics);

  // Wheel & drag state
  const wheelAccumRef = useRef(0);
  const lastWheelStepRef = useRef(0);
  const dragRef = useRef({
    active: false,
    startX: 0,
    didDrag: false,
    startIndex: 0,
  });
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [borderVisible, setBorderVisible] = useState(true);
  const [selectPulse, setSelectPulse] = useState(0);

  const selectedIndex = Math.max(
    0,
    tiles.findIndex((t) => t.id === selectedId)
  );
  const activeTile = tiles[selectedIndex] || tiles[0];
  const isSystemHome = activeTile?.id === 'explore';

  // Disappear selection border immediately while switching, then smoothly appear with pop & ripple
  const didMountRef = useRef(false);
  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    setBorderVisible(false);
    setSelectPulse((p) => p + 1);
    const timer = setTimeout(() => {
      setBorderVisible(true);
    }, 70);
    return () => clearTimeout(timer);
  }, [selectedId]);

  // Keep layout metrics responsive on window resize
  useEffect(() => {
    const handleResize = () => setMetrics(getLayoutMetrics());
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const stepSelection = useCallback(
    (direction: 1 | -1) => {
      if (tiles.length === 0) return;
      const currentIdx = Math.max(
        0,
        tiles.findIndex((t) => t.id === selectedId)
      );
      const nextIdx = Math.max(
        0,
        Math.min(tiles.length - 1, currentIdx + direction)
      );
      if (nextIdx !== currentIdx) {
        onSelectTile(tiles[nextIdx].id);
      }
    },
    [onSelectTile, selectedId, tiles]
  );

  // Smooth wheel stepping mapped to horizontal rail movement
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      const primaryDelta =
        Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (primaryDelta === 0) return;

      e.preventDefault();
      e.stopPropagation();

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
  }, [stepSelection]);

  // 1:1 mouse drag scrubbing with smooth snap to nearest game on release
  useEffect(() => {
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

      if (drag.didDrag && tiles.length > 0) {
        const indexDelta = Math.round(-dx / metrics.pitch);
        const targetIndex = Math.max(
          0,
          Math.min(tiles.length - 1, drag.startIndex + indexDelta)
        );
        if (tiles[targetIndex] && tiles[targetIndex].id !== selectedId) {
          onSelectTile(tiles[targetIndex].id);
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
  }, [metrics.pitch, onSelectTile, selectedId, tiles]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      didDrag: false,
      startIndex: selectedIndex,
    };
  };

  // Pure mathematical track position: focused tile's left edge ALWAYS lands at metrics.anchorX
  const baseTrackX = metrics.anchorX - selectedIndex * metrics.pitch;
  const trackX = baseTrackX + dragOffset;

  return (
    <section
      aria-label="Library carousel"
      className="relative w-full group select-none"
    >
      {/* Left/Right chevron controls for mouse stepping */}
      <button
        type="button"
        onClick={() => stepSelection(-1)}
        aria-label="Previous game"
        disabled={selectedIndex === 0}
        className="hidden lg:flex absolute left-2 top-[52px] z-30 w-9 h-9 rounded-full bg-black/55 border border-white/15 text-white/85 hover:text-white hover:bg-black/80 items-center justify-center opacity-0 group-hover:opacity-100 disabled:opacity-0 disabled:pointer-events-none transition-opacity duration-150 cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        type="button"
        onClick={() => stepSelection(1)}
        aria-label="Next game"
        disabled={selectedIndex >= tiles.length - 1}
        className="hidden lg:flex absolute right-2 top-[52px] z-30 w-9 h-9 rounded-full bg-black/55 border border-white/15 text-white/85 hover:text-white hover:bg-black/80 items-center justify-center opacity-0 group-hover:opacity-100 disabled:opacity-0 disabled:pointer-events-none transition-opacity duration-150 cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Clipped viewport with GPU-composited sliding rail */}
      <div
        ref={viewportRef}
        onPointerDown={handlePointerDown}
        className={`relative w-full overflow-hidden pt-3 pb-4 sm:pb-5 min-h-[164px] sm:min-h-[192px] touch-pan-y ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {/* Continuously gliding horizontal tile track */}
        <div
          className="ps5-carousel-track flex items-start relative z-10"
          style={{
            gap: `${metrics.gap}px`,
            transform: `translate3d(${trackX}px, 0, 0)`,
            transition: isDragging ? 'none' : undefined,
          }}
        >
          {tiles.map((tile, idx) => {
            const isFocused = idx === selectedIndex;
            const tileSize = isFocused ? metrics.focusedSize : metrics.smallSize;
            const showBorder = isFocused && borderVisible && !isDragging;

            return (
              <div
                key={tile.id}
                className="relative shrink-0 flex items-start justify-start"
              >
                {/* Selection border & slow infinite outer ripple attached to the selected game */}
                {showBorder && (
                  <>
                    <span
                      key={`${tile.id}-border-${selectPulse}`}
                      aria-hidden="true"
                      className="ps5-border-ring pointer-events-none absolute -inset-[5px] z-20 rounded-[24px] border-2 border-white/95"
                    />
                    <span
                      key={`${tile.id}-ripple-${selectPulse}`}
                      aria-hidden="true"
                      className="ps5-border-ripple pointer-events-none absolute -inset-[5px] z-10 rounded-[24px] border border-white/60"
                    />
                  </>
                )}
                <button
                  type="button"
                  onClick={() => {
                    if (dragRef.current.didDrag) return;
                    if (isFocused) {
                      setSelectPulse((p) => p + 1);
                      if (onLaunchTile && tile.category !== 'system') {
                        onLaunchTile(tile);
                      }
                    } else {
                      onSelectTile(tile.id);
                    }
                  }}
                  aria-label={tile.title}
                  aria-pressed={isFocused}
                  style={{
                    width: `${tileSize}px`,
                    height: `${tileSize}px`,
                    borderRadius: isFocused ? '20px' : '14px',
                  }}
                  className={`ps5-carousel-tile relative overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    isFocused
                      ? 'opacity-100 shadow-[0_18px_40px_rgba(0,0,0,0.68)]'
                      : 'opacity-85 hover:opacity-100 hover:-translate-y-0.5 hover:scale-[1.04] ring-1 ring-white/10'
                  }`}
                >
                  <div
                    key={isFocused ? `pop-${tile.id}-${selectPulse}` : tile.id}
                    className={`w-full h-full ${isFocused ? 'ps5-tile-pop' : ''}`}
                  >
                    <TileArtwork id={tile.id} isFocused={isFocused} />
                  </div>

                  {/* One-shot diagonal glossy sheen sweep when entering focus or clicked */}
                  {isFocused && (
                    <span
                      key={`${tile.id}-sheen-${selectPulse}`}
                      aria-hidden="true"
                      className="ps5-sheen pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                    />
                  )}

                  {/* Subtle glossy top sheen */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/12 via-transparent to-black/20"
                  />
                </button>
              </div>
            );
          })}
        </div>

        {/* Fixed-anchor Title / PS5 badge readout that smoothly crossfades beside the focus frame */}
        {activeTile && isSystemHome && (
          <div
            key={`${activeTile.id}-home-title`}
            className="ps5-title-enter pointer-events-none absolute z-20"
            style={{
              left: `${metrics.anchorX + 2}px`,
              top: `${metrics.focusedSize + 24}px`,
            }}
          >
            <h2 className="text-[20px] sm:text-[22px] font-display font-normal text-white tracking-tight leading-snug whitespace-nowrap">
              {activeTile.title}
            </h2>
          </div>
        )}

        {activeTile && !isSystemHome && (
          <div
            key={`${activeTile.id}-ps5-title`}
            className="ps5-title-enter pointer-events-none absolute z-20 right-4 flex items-center gap-2 sm:gap-3 min-w-0"
            style={{
              left: `${metrics.anchorX + metrics.focusedSize + 14}px`,
              top: `${metrics.smallSize + 24}px`,
            }}
          >
            {activeTile.id === 'media-music' ? (
              <span className="inline-flex items-center justify-center bg-white text-[#0b0e16] font-display font-extrabold text-[9px] sm:text-[10px] tracking-wider px-1.5 sm:px-2 py-[3px] rounded-[3px] leading-none shadow-xs uppercase shrink-0">
                NOW PLAYING
              </span>
            ) : activeTile.id === 'media-games' ? (
              <span className="inline-flex items-center justify-center bg-white text-[#0b0e16] font-display font-extrabold text-[9px] sm:text-[10px] tracking-wider px-1.5 sm:px-2 py-[3px] rounded-[3px] leading-none shadow-xs uppercase shrink-0">
                LIBRARY
              </span>
            ) : activeTile.category === 'media' ? (
              <span className="inline-flex items-center justify-center bg-white text-[#0b0e16] font-display font-extrabold text-[10px] sm:text-[11px] tracking-wider px-1.5 sm:px-2 py-[3px] rounded-[4px] leading-none shadow-xs shrink-0">
                APP
              </span>
            ) : activeTile.category === 'game' ? (
              <span className="inline-flex items-center justify-center h-[18px] sm:h-[23px] rounded-[4px] overflow-hidden bg-white shadow-xs shrink-0">
                <img
                  src="/assets/aistudio/ps5icon_d96a1faf.png"
                  alt="PS5"
                  referrerPolicy="no-referrer"
                  className="h-full w-auto object-cover scale-[1.06]"
                />
              </span>
            ) : null}
            <h2 className="text-[15px] sm:text-[20px] font-display font-normal text-white/95 tracking-tight leading-none truncate drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
              {activeTile.title}
            </h2>
          </div>
        )}
      </div>
    </section>
  );
};
