import React from 'react';
import { LauncherTile } from '../data/launcherData';

interface GameHeroBackdropProps {
  tile: LauncherTile;
}

export const GameHeroLogo: React.FC<{ tile: LauncherTile }> = ({ tile }) => {
  switch (tile.id) {
    case 'witcher-4':
      return (
        <div className="select-none leading-none">
          <div className="text-[13px] sm:text-[15px] tracking-[0.42em] font-serif text-slate-200/90 uppercase pl-16 sm:pl-24 mb-1 drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
            THE
          </div>
          <div
            className="text-4xl sm:text-[58px] font-serif font-bold tracking-[0.12em] uppercase bg-gradient-to-b from-white via-slate-200 to-slate-400 bg-clip-text text-transparent drop-shadow-[0_6px_18px_rgba(0,0,0,0.9)]"
          >
            WITCHER
          </div>
          <div
            className="text-3xl sm:text-[48px] font-serif font-bold tracking-[0.16em] text-center pl-2 sm:pl-4 -mt-1 bg-gradient-to-b from-[#7dd3fc] via-[#22d3ee] to-[#0284c7] bg-clip-text text-transparent drop-shadow-[0_0_24px_rgba(34,211,238,0.65)]"
          >
            IV
          </div>
        </div>
      );

    case 'elden-ring':
      return (
        <div className="select-none leading-none">
          <div className="text-4xl sm:text-[56px] font-serif font-semibold tracking-[0.18em] uppercase bg-gradient-to-b from-[#fef08a] via-[#eab308] to-[#a16207] bg-clip-text text-transparent drop-shadow-[0_6px_22px_rgba(0,0,0,0.95)]">
            ELDEN RING
          </div>
        </div>
      );

    case 'cyberpunk-2077':
      return (
        <div className="select-none leading-none -rotate-2">
          <div className="text-4xl sm:text-[54px] font-display font-black italic tracking-tight text-[#facc15] drop-shadow-[3px_3px_0_#0284c7]">
            CYBERPUNK
          </div>
          <div className="text-2xl sm:text-3xl font-display font-black tracking-[0.35em] text-cyan-300 mt-1 drop-shadow-[0_4px_14px_rgba(0,0,0,0.9)]">
            2077
          </div>
        </div>
      );

    case 'god-of-war-ragnarok':
      return (
        <div className="select-none">
          <img
            src="/assets/aistudio/GodLogo_d9f6d392.png"
            alt="God of War Ragnarök"
            referrerPolicy="no-referrer"
            draggable={false}
            className="h-[68px] sm:h-[114px] max-w-full sm:max-w-[500px] w-auto object-contain drop-shadow-[0_12px_28px_rgba(0,0,0,0.82)]"
          />
        </div>
      );

    case 'spider-man-2':
      return (
        <div className="select-none leading-none">
          <div className="text-xs sm:text-sm font-bold tracking-[0.35em] uppercase text-red-400 mb-1">
            MARVEL&apos;S
          </div>
          <div className="text-4xl sm:text-[54px] font-display font-black tracking-tight uppercase text-white drop-shadow-[0_6px_22px_rgba(220,38,38,0.6)]">
            SPIDER-MAN <span className="text-red-500">2</span>
          </div>
        </div>
      );

    case 'black-myth-wukong':
      return (
        <div className="select-none leading-none">
          <div className="text-xs sm:text-sm font-semibold tracking-[0.32em] uppercase text-amber-200/85 mb-1">
            BLACK MYTH
          </div>
          <div className="text-4xl sm:text-[56px] font-serif font-bold tracking-[0.18em] uppercase bg-gradient-to-b from-amber-100 via-amber-300 to-amber-600 bg-clip-text text-transparent drop-shadow-[0_8px_22px_rgba(0,0,0,0.95)]">
            WUKONG
          </div>
        </div>
      );

    case 'gta-vi':
      return (
        <div className="select-none">
          <img
            src="/assets/aistudio/gta6bottomlogo_f1fc48e9.png"
            alt="Grand Theft Auto VI"
            referrerPolicy="no-referrer"
            draggable={false}
            className="h-[104px] sm:h-[164px] w-auto object-contain drop-shadow-[0_12px_28px_rgba(0,0,0,0.75)]"
          />
        </div>
      );

    case 'ea-fc-27':
      return (
        <div className="select-none">
          <div className="text-[10px] sm:text-[12px] font-medium tracking-[0.42em] sm:tracking-[0.55em] uppercase text-white/75 mb-1.5 sm:mb-2 pl-8 sm:pl-16 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
            ULTIMATE EDITION
          </div>
          <img
            src="/assets/aistudio/fc27logo_f4fa6174.png"
            alt="EA SPORTS FC 27"
            referrerPolicy="no-referrer"
            draggable={false}
            className="w-[220px] sm:w-[330px] h-[68px] sm:h-[98px] object-cover object-center invert brightness-110 drop-shadow-[0_10px_28px_rgba(0,0,0,0.85)]"
          />
          <div className="text-[13px] sm:text-[15px] text-white/75 mt-1.5 sm:mt-2 tracking-wide drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
            The World&apos;s Game
          </div>
        </div>
      );

    case 'rdr-2':
      return (
        <div className="select-none leading-none">
          <div className="text-xs sm:text-sm font-bold tracking-[0.32em] uppercase text-amber-200/90 mb-1 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
            ROCKSTAR GAMES
          </div>
          <div className="text-[28px] sm:text-[50px] font-serif font-black tracking-[0.06em] uppercase text-white leading-[1.04] drop-shadow-[0_8px_26px_rgba(0,0,0,0.92)]">
            Red Dead Redemption{' '}
            <span className="text-[#ef4444] drop-shadow-[0_4px_16px_rgba(220,38,38,0.65)]">
              II
            </span>
          </div>
        </div>
      );

    case 'ufc-6':
      return (
        <div className="select-none leading-none">
          <div className="flex items-center gap-2.5 sm:gap-3.5 drop-shadow-[0_8px_24px_rgba(0,0,0,0.85)]">
            <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-white text-[#0b0d12] flex flex-col items-center justify-center shrink-0 shadow-md">
              <span className="text-[10px] sm:text-[13px] font-black italic tracking-tighter leading-none">
                EA
              </span>
              <span className="text-[5.5px] sm:text-[7px] font-extrabold tracking-[0.08em] leading-none mt-0.5">
                SPORTS
              </span>
            </div>
            <div className="text-[38px] sm:text-[56px] font-display font-black italic tracking-tight uppercase text-white leading-none">
              UFC <span className="text-white/95">6</span>
            </div>
          </div>
          <div className="mt-2 sm:mt-2.5 inline-block bg-gradient-to-r from-[#b8924a] via-[#d7b46a] to-[#b38a3f] px-3 sm:px-4 py-1 sm:py-1.5 text-[10px] sm:text-[13px] font-display font-extrabold tracking-[0.28em] sm:tracking-[0.34em] uppercase text-white shadow-[0_6px_18px_rgba(0,0,0,0.65)]">
            ULTIMATE EDITION
          </div>
        </div>
      );

    case 'forza-horizon-5':
      return (
        <div className="select-none leading-none">
          <div className="text-[16px] sm:text-[21px] font-display font-bold tracking-[0.42em] uppercase text-white/95 mb-1.5 drop-shadow-[0_4px_14px_rgba(0,0,0,0.85)]">
            FORZA
          </div>
          <div className="flex items-center gap-2 drop-shadow-[0_8px_24px_rgba(0,0,0,0.85)]">
            <span className="inline-block -skew-x-12 bg-gradient-to-r from-[#ff5a1f] via-[#ff2e63] to-[#f43f5e] px-3 sm:px-4 py-1 sm:py-1.5 text-[28px] sm:text-[42px] font-display font-black italic tracking-tight uppercase text-white leading-none shadow-lg">
              HORIZON
            </span>
            <span className="text-[36px] sm:text-[54px] font-display font-black italic tracking-tight leading-none bg-gradient-to-b from-[#fb7185] via-[#ec4899] to-[#db2777] bg-clip-text text-transparent drop-shadow-[0_4px_16px_rgba(236,72,153,0.45)]">
              5
            </span>
          </div>
        </div>
      );

    case 'store':
      return (
        <div className="select-none leading-none">
          <div className="text-4xl sm:text-[56px] font-display font-bold tracking-tight text-white leading-[1.02] drop-shadow-[0_8px_26px_rgba(0,0,0,0.88)]">
            Steam Store
          </div>
        </div>
      );

    default:
      return (
        <div className="select-none">
          <div className="text-xs font-medium tracking-[0.22em] uppercase text-white/65 mb-1.5">
            {tile.publisher}
          </div>
          <h1 className="text-4xl sm:text-[54px] font-display font-bold tracking-tight text-white leading-[1.04] drop-shadow-[0_8px_28px_rgba(0,0,0,0.85)] max-w-xl">
            {tile.title}
          </h1>
        </div>
      );
  }
};

const renderHeroScene = (tile: LauncherTile) => {
  switch (tile.id) {
    case 'witcher-4':
      return (
        <div className="absolute inset-0 bg-gradient-to-b from-[#49576a] via-[#6d7b8d] to-[#111923]">
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(85% 60% at 52% 28%, rgba(203, 213, 225, 0.32) 0%, rgba(71, 85, 105, 0.35) 55%, rgba(15, 23, 42, 0.85) 100%)',
            }}
          />
          <svg
            viewBox="0 0 1600 900"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 w-full h-full"
          >
            <defs>
              <linearGradient id="w4-peak-right" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#643b3b" />
                <stop offset="50%" stopColor="#2f3b4c" />
                <stop offset="100%" stopColor="#141c27" />
              </linearGradient>
              <linearGradient id="w4-mist" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(226,232,240,0)" />
                <stop offset="55%" stopColor="rgba(203,213,225,0.42)" />
                <stop offset="100%" stopColor="rgba(30,41,59,0)" />
              </linearGradient>
            </defs>
            <polygon
              points="0,620 180,430 340,490 540,360 720,450 930,310 1120,420 1320,250 1600,410 1600,900 0,900"
              fill="#3e4c5e"
              opacity="0.72"
            />
            <g fill="#2b3748" opacity="0.72">
              <rect x="655" y="420" width="12" height="75" />
              <polygon points="653,420 661,392 669,420" />
              <rect x="676" y="438" width="20" height="62" />
              <rect x="702" y="410" width="10" height="86" />
              <polygon points="700,410 707,385 714,410" />
              <rect x="718" y="445" width="26" height="55" />
            </g>
            <polygon
              points="-40,900 0,340 160,210 290,320 420,480 560,720 620,900"
              fill="#1d2430"
            />
            <polygon
              points="160,210 210,295 168,360 125,280"
              fill="#cbd5e1"
              opacity="0.22"
            />
            <polygon
              points="780,900 960,520 1120,380 1250,240 1340,185 1440,260 1560,150 1640,240 1640,900"
              fill="url(#w4-peak-right)"
            />
            <polygon points="1250,240 1290,290 1210,410 1150,390" fill="#e2e8f0" opacity="0.52" />
            <polygon points="1340,185 1395,280 1330,360 1295,270" fill="#f1f5f9" opacity="0.65" />
            <polygon points="1560,150 1610,250 1530,390 1485,310" fill="#e2e8f0" opacity="0.55" />
            <rect x="0" y="390" width="1600" height="240" fill="url(#w4-mist)" />
            <polygon points="320,900 540,600 840,540 1140,640 1420,900" fill="#1c2d2a" />
            <polygon points="0,900 220,680 510,640 780,760 1100,900" fill="#131c1f" />
            <polygon points="220,900 380,750 560,720 710,805 840,900" fill="#0b0f15" />
            <g transform="translate(475, 420)">
              <line x1="56" y1="-22" x2="26" y2="62" stroke="#94a3b8" strokeWidth="4" />
              <line x1="72" y1="-16" x2="36" y2="64" stroke="#cbd5e1" strokeWidth="3.5" />
              <line x1="48" y1="-16" x2="64" y2="-8" stroke="#cbd5e1" strokeWidth="3" />
              <line x1="65" y1="-10" x2="80" y2="-2" stroke="#cbd5e1" strokeWidth="3" />
              <path
                d="M42,8 C22,12 16,38 14,68 L-18,225 L32,240 L26,335 L82,335 L86,232 L126,202 L84,65 C84,35 66,8 42,8 Z"
                fill="#0b0e14"
              />
              <ellipse cx="48" cy="54" rx="34" ry="14" fill="#1b2029" />
            </g>
          </svg>
        </div>
      );

    case 'elden-ring':
      return (
        <div className="absolute inset-0 bg-gradient-to-b from-[#2b2410] via-[#1c190d] to-[#080906]">
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 68% 36%, rgba(250, 204, 21, 0.42) 0%, rgba(161, 98, 7, 0.18) 38%, transparent 70%)',
            }}
          />
          <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full opacity-75">
            <path d="M1080,900 C1080,580 1050,350 1120,120 C1150,280 1160,550 1180,900 Z" fill="#facc15" opacity="0.28" />
            <path d="M1120,380 C1240,260 1340,220 1440,160" stroke="#fde047" strokeWidth="14" fill="none" opacity="0.22" />
            <path d="M1100,420 C980,310 880,250 780,190" stroke="#fde047" strokeWidth="10" fill="none" opacity="0.2" />
            <polygon points="0,900 320,620 680,740 1050,580 1600,720 1600,900" fill="#0d0e0a" />
          </svg>
        </div>
      );

    case 'cyberpunk-2077':
      return (
        <div className="absolute inset-0 bg-gradient-to-br from-[#422006] via-[#1e1b4b] to-[#090d16]">
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 72% 35%, rgba(250, 204, 21, 0.34) 0%, rgba(6, 182, 212, 0.25) 40%, transparent 72%)',
            }}
          />
          <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full opacity-80">
            <g fill="#0b1020">
              <rect x="740" y="210" width="110" height="690" />
              <rect x="880" y="130" width="145" height="770" />
              <rect x="1060" y="240" width="120" height="660" />
              <rect x="1220" y="160" width="160" height="740" />
              <rect x="1410" y="280" width="150" height="620" />
            </g>
            <g fill="#22d3ee" opacity="0.5">
              <rect x="905" y="170" width="8" height="420" />
              <rect x="1250" y="210" width="6" height="360" />
            </g>
            <g fill="#facc15" opacity="0.6">
              <rect x="765" y="260" width="60" height="10" />
              <rect x="1085" y="300" width="70" height="12" />
            </g>
          </svg>
        </div>
      );

    case 'god-of-war-ragnarok':
      return (
        <div className="absolute inset-0 bg-gradient-to-b from-[#334155] via-[#1e3a5f] to-[#08101c]">
          <img
            src="/assets/aistudio/godofwarbackground_5d92bd49.webp"
            alt="God of War Ragnarök backdrop"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[50%_20%] sm:object-[56%_22%]"
          />
        </div>
      );

    case 'gta-vi':
      return (
        <div className="absolute inset-0 bg-gradient-to-br from-[#3b0764] via-[#701a75] to-[#0f172a]">
          <img
            src="/assets/aistudio/gta6background_8a7fdf41.webp"
            alt="Grand Theft Auto VI backdrop"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[62%_20%] sm:object-[65%_22%]"
          />
        </div>
      );

    case 'ea-fc-27':
      return (
        <div className="absolute inset-0 bg-[#0b0e13]">
          <img
            src="/assets/aistudio/fcbackground-optimized_ec716ad4.webp"
            alt="EA SPORTS FC 27 backdrop"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[62%_20%] sm:object-[64%_20%]"
          />
        </div>
      );

    case 'rdr-2':
      return (
        <div className="absolute inset-0 bg-gradient-to-b from-[#b91c1c] via-[#7f1d1d] to-[#0c0a09]">
          <img
            src="/assets/aistudio/reddeadbackground-optimized_e2371397.webp"
            alt="Red Dead Redemption 2 backdrop"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[58%_20%] sm:object-[62%_20%]"
          />
        </div>
      );

    case 'ufc-6':
      return (
        <div className="absolute inset-0 bg-[#0b0a0c]">
          <img
            src="/assets/aistudio/ufc6backgr-optimized_9682f51d.webp"
            alt="EA SPORTS UFC 6 Ultimate Edition backdrop"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[26%_18%] sm:object-center"
          />
        </div>
      );

    case 'forza-horizon-5':
      return (
        <div className="absolute inset-0 bg-[#14232c]">
          <img
            src="/assets/aistudio/forzabackground-optimized_00482a0d.webp"
            alt="Forza Horizon 5 backdrop"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[64%_42%] sm:object-center"
          />
        </div>
      );

    case 'store':
      return (
        <div className="absolute inset-0 bg-gradient-to-b from-[#1b2838] via-[#131d29] to-[#090d14]">
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(75% 65% at 70% 30%, rgba(102, 192, 244, 0.22) 0%, rgba(27, 40, 56, 0.55) 48%, rgba(8, 12, 18, 0.92) 100%)',
            }}
          />
          <svg
            viewBox="0 0 1600 900"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 w-full h-full opacity-25"
          >
            <g fill="none" stroke="#66c0f4" strokeWidth="1.5">
              <circle cx="1180" cy="340" r="240" opacity="0.22" />
              <circle cx="1180" cy="340" r="360" opacity="0.12" />
            </g>
          </svg>
        </div>
      );

    default:
      return (
        <div className="absolute inset-0 bg-[#0b101b]">
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(85% 75% at 68% 35%, ${tile.accentGlow} 0%, rgba(15, 23, 42, 0.6) 55%, #070911 100%)`,
            }}
          />
          <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full opacity-45">
            <polygon points="0,900 420,540 820,680 1220,420 1600,580 1600,900" fill="#090d16" />
            <polygon points="520,900 960,520 1320,660 1600,480 1600,900" fill="#05070c" />
          </svg>
        </div>
      );
  }
};

interface BackdropLayer {
  tile: LauncherTile;
  key: string;
  visible: boolean;
}

export const GameHeroBackdrop: React.FC<GameHeroBackdropProps & { active: boolean }> = ({
  tile,
  active,
}) => {
  const [layers, setLayers] = React.useState<BackdropLayer[]>(() =>
    active ? [{ tile, key: `${tile.id}-init`, visible: true }] : []
  );

  React.useEffect(() => {
    if (!active) {
      const clearTimer = setTimeout(() => setLayers([]), 520);
      return () => clearTimeout(clearTimer);
    }

    const newKey = `${tile.id}-${Date.now()}`;
    setLayers((prev) => {
      const top = prev[prev.length - 1];
      if (top && top.tile.id === tile.id && prev.length === 1 && top.visible) return prev;
      // Keep outgoing layer mounted directly beneath so there is zero black flash
      const retained = prev.slice(-2);
      return [...retained, { tile, key: newKey, visible: false }];
    });

    const rafId = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setLayers((prev) =>
          prev.map((layer) => (layer.key === newKey ? { ...layer, visible: true } : layer))
        );
      });
    });

    const cleanupTimer = setTimeout(() => {
      setLayers((prev) => (prev.length > 1 ? prev.slice(-1) : prev));
    }, 620);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(cleanupTimer);
    };
  }, [active, tile]);

  return (
    <div
      className={`fixed inset-0 pointer-events-none overflow-hidden z-[1] transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        active ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {layers.map((layer, index) => {
        const isIncoming = index === layers.length - 1;
        return (
          <div
            key={layer.key}
            className="ps5-bg-layer absolute inset-0"
            style={{
              opacity: layer.visible ? 1 : 0,
              transform: layer.visible ? 'scale(1)' : 'scale(1.085)',
              zIndex: isIncoming ? 2 : 1,
            }}
          >
            {renderHeroScene(layer.tile)}
          </div>
        );
      })}

      {/* Persistent contrast scrims so UI stays razor-sharp across crossfades */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-black/75 via-black/35 to-transparent z-[3]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/72 via-black/22 to-transparent z-[3]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-black/80 via-black/30 to-transparent z-[3]"
      />
    </div>
  );
};
