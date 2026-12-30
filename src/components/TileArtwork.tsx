import React from 'react';

interface TileArtworkProps {
  id: string;
  isFocused?: boolean;
}

export const TileArtwork: React.FC<TileArtworkProps> = ({ id, isFocused }) => {
  switch (id) {
    case 'explore':
      return (
        <div className="w-full h-full bg-gradient-to-b from-[#1e2025] to-[#141519] flex items-center justify-center relative overflow-hidden">
          <svg
            viewBox="0 0 64 64"
            className={`${isFocused ? 'w-[60%] h-[60%]' : 'w-[58%] h-[58%]'} text-white transition-transform duration-200`}
            fill="none"
            aria-hidden="true"
          >
            {/* True-circle outer ring open at bottom-left */}
            <path
              d="M 15.2 38.45 A 18 18 0 1 1 25.55 48.8"
              stroke="white"
              strokeWidth="3.8"
              strokeLinecap="round"
            />
            {/* Two parallel diagonal speed lines at bottom-left */}
            <line
              x1="13"
              y1="46.5"
              x2="21.5"
              y2="38"
              stroke="white"
              strokeWidth="3.6"
              strokeLinecap="round"
            />
            <line
              x1="18.5"
              y1="51"
              x2="26.5"
              y2="43"
              stroke="white"
              strokeWidth="3.6"
              strokeLinecap="round"
            />
            {/* Rocket dart pointing top-right */}
            <path
              d="M 42.5 21.5 L 24 27.5 L 30.2 33.8 L 36.5 40 Z"
              stroke="white"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <circle cx="34.2" cy="29.8" r="2.3" fill="white" />
          </svg>
        </div>
      );

    case 'store':
      return (
        <div className="w-full h-full bg-gradient-to-b from-[#25262b] to-[#1b1c20] flex items-center justify-center relative overflow-hidden">
          <svg
            viewBox="0 0 64 64"
            className={`${isFocused ? 'w-[62%] h-[62%]' : 'w-[60%] h-[60%]'} transition-transform duration-200`}
            aria-hidden="true"
          >
            {/* Bag top handle */}
            <path
              d="M 24.5 23 C 24.5 15 39.5 15 39.5 23"
              fill="none"
              stroke="white"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* White shopping bag body */}
            <path
              d="M 17.5 22 C 16.2 22 15.1 23 14.7 24.4 L 12.2 43 C 11.7 46.2 14 48.8 17.2 48.8 L 46.8 48.8 C 50 48.8 52.3 46.2 51.8 43 L 49.3 24.4 C 48.9 23 47.8 22 46.5 22 Z"
              fill="white"
            />
            {/* Dark circular Steam badge centered on bag */}
            <circle cx="32" cy="36" r="8.6" fill="#202126" />
            {/* Left arm reaching from outer left edge to lower gear */}
            <path
              d="M 23.3 35.1 L 29.7 38.1"
              stroke="white"
              strokeWidth="2.9"
              strokeLinecap="round"
            />
            {/* Connecting rod between lower gear and upper-right gear */}
            <polygon points="31.5,32.7 37.8,35.6 33.1,40.4 29.3,37.8" fill="white" />
            {/* Upper-right crank gear */}
            <circle cx="35.3" cy="33.4" r="3.1" fill="white" />
            <circle cx="35.3" cy="33.4" r="1.75" fill="#202126" />
            <circle cx="35.3" cy="33.4" r="0.95" fill="white" />
            {/* Lower-left pivot gear */}
            <circle cx="30.8" cy="39.2" r="2.35" fill="white" />
            <circle cx="30.8" cy="39.2" r="1.15" fill="#202126" />
          </svg>
        </div>
      );

    case 'witcher-4':
      return (
        <div className="w-full h-full bg-gradient-to-b from-[#dce3ea] via-[#94a3b8] to-[#334155] flex flex-col items-center justify-between p-2 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.7),transparent_60%)]" />
          {/* Hooded silhouette */}
          <svg viewBox="0 0 80 80" className="w-4/5 h-4/5 mt-1 relative z-10 opacity-85">
            <path d="M40 12 C28 14 23 28 24 44 L18 74 L62 74 L56 44 C57 28 52 14 40 12 Z" fill="#1e293b" />
            <circle cx="40" cy="30" r="8" fill="#cbd5e1" opacity="0.85" />
          </svg>
          <div className="relative z-10 text-center leading-none pb-0.5">
            <div className="text-[7px] tracking-[0.2em] font-semibold text-slate-900 uppercase">The Witcher</div>
            <div className="text-[11px] font-bold tracking-widest text-slate-950">IV</div>
          </div>
        </div>
      );

    case 'nba-2k27':
      return (
        <div className="w-full h-full bg-[#09090b] flex items-center justify-center relative overflow-hidden px-1.5">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(239,68,68,0.18),transparent_68%)]" />
          <div className="flex items-center gap-0.5 relative z-10">
            <div className="bg-[#1d4ed8] text-white font-bold text-[8px] px-1 py-0.5 rounded-sm tracking-tighter">NBA</div>
            <span className="font-display font-black italic text-white text-lg tracking-tighter drop-shadow-[0_1px_4px_rgba(239,68,68,0.7)]">
              2K27
            </span>
          </div>
        </div>
      );

    case 'roblox':
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#2563eb] to-[#1d4ed8] flex items-center justify-center relative overflow-hidden">
          <div className="w-1/2 h-1/2 bg-white rounded-md rotate-12 flex items-center justify-center shadow-lg">
            <div className="w-1/3 h-1/3 bg-[#1d4ed8] rounded-[2px]" />
          </div>
        </div>
      );

    case 'minecraft':
      return (
        <div className="w-full h-full bg-gradient-to-b from-[#38bdf8] via-[#7dd3fc] to-[#22c55e] flex flex-col justify-between relative overflow-hidden">
          <div className="h-3/5 w-full relative">
            <div className="absolute top-2 left-2 w-5 h-2 bg-white/85 rounded-xs" />
            <div className="absolute top-4 right-2 w-6 h-2.5 bg-white/80 rounded-xs" />
            {/* Blocky hills */}
            <div className="absolute bottom-0 left-0 right-0 h-5 bg-[#16a34a]" />
            <div className="absolute bottom-0 right-1 w-6 h-8 bg-[#15803d]" />
            <div className="absolute bottom-5 left-2 w-4 h-4 bg-[#854d0e]" />
          </div>
          <div className="h-2/5 bg-[#713f12] border-t-4 border-[#22c55e] flex items-center justify-center px-1">
            <span className="font-display font-black text-[10px] tracking-wider text-white drop-shadow-[0_2px_0_rgba(0,0,0,0.85)]">
              MINECRAFT
            </span>
          </div>
        </div>
      );

    case 'tlou-2':
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#262626] via-[#1c1917] to-[#0c0a09] flex flex-col items-center justify-center p-2 text-center relative overflow-hidden">
          <div className="text-[8px] font-bold tracking-[0.14em] text-stone-200 leading-tight uppercase">
            The Last of Us
          </div>
          <div className="flex items-center gap-1 my-0.5">
            <span className="text-[9px] font-black text-white tracking-wider">PART II</span>
          </div>
          <div className="bg-[#dc2626] text-white text-[6px] font-bold tracking-[0.16em] px-1.5 py-0.5 uppercase">
            Remastered
          </div>
        </div>
      );

    case 'spider-man-2':
      return (
        <div className="w-full h-full bg-[#09090b] flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(220,38,38,0.18),transparent_65%)]" />
          <svg viewBox="0 0 64 64" className="w-3/5 h-3/5 text-white fill-current">
            <ellipse cx="32" cy="34" rx="5" ry="9" />
            <circle cx="32" cy="22" r="3.5" />
            <path d="M27 28 L14 14 L18 24 L27 31 Z" />
            <path d="M37 28 L50 14 L46 24 L37 31 Z" />
            <path d="M26 33 L10 30 L15 36 L26 36 Z" />
            <path d="M38 33 L54 30 L49 36 L38 36 Z" />
            <path d="M27 38 L14 52 L21 47 L28 40 Z" />
            <path d="M37 38 L50 52 L43 47 L36 40 Z" />
          </svg>
        </div>
      );

    case 'elden-ring':
      return (
        <div className="w-full h-full bg-gradient-to-b from-[#1a1f16] via-[#12160f] to-[#0a0c08] flex flex-col items-center justify-center p-2 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(234,179,8,0.28),transparent_62%)]" />
          <svg viewBox="0 0 64 64" className="w-10 h-10 relative z-10 stroke-[#eab308] fill-none" strokeWidth="1.8">
            <circle cx="32" cy="26" r="10" />
            <circle cx="25" cy="34" r="9" />
            <circle cx="39" cy="34" r="9" />
            <line x1="32" y1="12" x2="32" y2="48" />
          </svg>
          <span className="text-[7px] font-semibold tracking-[0.2em] text-[#fde047] uppercase mt-0.5 relative z-10">
            Elden Ring
          </span>
        </div>
      );

    case 'battlefield-6':
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#9a3412] via-[#475569] to-[#0f172a] flex flex-col items-center justify-end p-2 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(251,146,60,0.65),transparent_52%)]" />
          {/* Soldier silhouette */}
          <svg viewBox="0 0 64 64" className="w-12 h-12 absolute top-2 left-3 text-slate-950/85 fill-current">
            <circle cx="32" cy="18" r="6" />
            <path d="M22 52 L25 26 L39 26 L42 52 Z" />
          </svg>
          <div className="relative z-10 bg-black/55 px-1.5 py-0.5 rounded-xs">
            <span className="text-[8px] font-black tracking-[0.16em] text-white uppercase">Battlefield 6</span>
          </div>
        </div>
      );

    case 'black-myth-wukong':
      return (
        <div className="w-full h-full bg-gradient-to-b from-[#292524] via-[#1c1917] to-[#09090b] flex flex-col items-center justify-center p-2 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(245,158,11,0.22),transparent_60%)]" />
          <div className="text-xl font-bold text-amber-100/90 leading-none mb-1 font-serif">悟空</div>
          <div className="text-[7px] font-bold tracking-[0.18em] text-stone-200 uppercase text-center leading-tight">
            Black Myth
            <br />
            <span className="text-amber-400">Wukong</span>
          </div>
        </div>
      );

    case 'cyberpunk-2077':
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#facc15] via-[#eab308] to-[#a16207] flex flex-col items-center justify-center p-1.5 relative overflow-hidden">
          <div className="absolute -right-3 -bottom-3 w-12 h-12 bg-[#0284c7]/45 rotate-12" />
          <div className="relative z-10 -rotate-6 text-center">
            <div className="font-display font-black italic text-[11px] tracking-tight text-[#09090b] bg-cyan-300/70 px-1">
              CYBERPUNK
            </div>
            <div className="font-display font-black text-sm text-[#09090b] tracking-widest mt-0.5">2077</div>
          </div>
        </div>
      );

    case 'ea-fc-27':
      return (
        <div className="w-full h-full bg-[#0d1015] relative overflow-hidden">
          <img
            src="/assets/aistudio/fcuplogo_f254e22a.jpg"
            alt="EA SPORTS FC 27"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover scale-[1.03]"
          />
        </div>
      );

    case 'forza-horizon-5':
      return (
        <div className="w-full h-full bg-[#1a1612] relative overflow-hidden">
          <img
            src="/assets/aistudio/forzalogo_35620994.webp"
            alt="Forza Horizon 5"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover scale-[1.03]"
          />
        </div>
      );

    case 'forza-horizon-6':
      return (
        <div className="w-full h-full bg-gradient-to-b from-[#fce7f3] via-[#fbcfe8] to-[#334155] flex flex-col items-center justify-between p-2 relative overflow-hidden">
          <div className="w-2.5 h-2.5 rounded-full bg-pink-400/70 absolute top-2 left-2" />
          <div className="w-2 h-2 rounded-full bg-pink-300/80 absolute top-4 right-3" />
          <div className="bg-white/85 px-1.5 py-0.5 rounded-xs text-[7px] font-black tracking-wider text-slate-900 uppercase relative z-10">
            Forza Japan
          </div>
          <svg viewBox="0 0 80 34" className="w-full h-8 drop-shadow-md relative z-10">
            <path d="M10 24 L20 14 L48 12 L68 18 L74 23 L70 26 L10 26 Z" fill="#be123c" />
            <circle cx="23" cy="26" r="5" fill="#0f172a" />
            <circle cx="59" cy="26" r="5" fill="#0f172a" />
          </svg>
        </div>
      );

    case 'god-of-war-ragnarok':
      return (
        <div className="w-full h-full bg-gradient-to-b from-[#334155] via-[#1e293b] to-[#0f172a] relative overflow-hidden">
          <img
            src="/assets/aistudio/goduplogo_b2d5ca3a.jpg"
            alt="God of War Ragnarök"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover scale-[1.03]"
          />
        </div>
      );

    case 'gta-v':
      return (
        <div className="w-full h-full grid grid-cols-2 grid-rows-2 gap-0.5 bg-black p-0.5 relative">
          <div className="bg-gradient-to-br from-amber-500 to-orange-700" />
          <div className="bg-gradient-to-br from-sky-500 to-blue-800" />
          <div className="bg-gradient-to-br from-emerald-500 to-teal-800" />
          <div className="bg-gradient-to-br from-rose-500 to-purple-800" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-black/80 border border-white/70 px-1.5 py-0.5 text-center">
              <span className="font-display font-black text-xs text-white tracking-tight">GTA</span>
              <span className="font-display font-black text-xs text-emerald-400 ml-0.5">V</span>
            </div>
          </div>
        </div>
      );

    case 'gta-vi':
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#f472b6] via-[#a855f7] to-[#312e81] relative overflow-hidden">
          <img
            src="/assets/aistudio/gta6icon_5efd783f.webp"
            alt="Grand Theft Auto VI"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover scale-[1.03]"
          />
        </div>
      );

    case 'hogwarts-legacy':
      return (
        <div className="w-full h-full bg-gradient-to-b from-[#94a3b8] via-[#475569] to-[#1e293b] flex flex-col items-center justify-between p-2 relative overflow-hidden">
          <div className="w-10 h-6 mt-1 flex items-end justify-center gap-0.5">
            <div className="w-1.5 h-4 bg-slate-900/80" />
            <div className="w-2 h-6 bg-slate-900/90" />
            <div className="w-1.5 h-5 bg-slate-900/85" />
          </div>
          <div className="text-center leading-tight">
            <div className="text-[7px] font-serif font-bold tracking-[0.14em] text-amber-200 uppercase">Hogwarts</div>
            <div className="text-[6px] font-serif tracking-[0.18em] text-amber-100/85 uppercase">Legacy</div>
          </div>
        </div>
      );

    case 'rdr-2':
      return (
        <div className="w-full h-full bg-gradient-to-b from-[#dc2626] via-[#991b1b] to-[#1c1917] relative overflow-hidden">
          <img
            src="/assets/aistudio/reddeadicon_72c45acf.webp"
            alt="Red Dead Redemption 2"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover scale-[1.03]"
          />
        </div>
      );

    case 'ufc-6':
      return (
        <div className="w-full h-full bg-[#0d0d10] relative overflow-hidden">
          <img
            src="/assets/aistudio/ufc6logo_809fb714.webp"
            alt="EA SPORTS UFC 6 Ultimate Edition"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top origin-top scale-[1.52]"
          />
        </div>
      );

    // Media Section
    case 'media-music':
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#3ba8bf] via-[#2b7ba1] to-[#1c4674] flex items-center justify-center relative overflow-hidden">
          <svg
            viewBox="0 0 64 64"
            className={`${isFocused ? 'w-[44%] h-[44%]' : 'w-[42%] h-[42%]'} transition-transform duration-200`}
            fill="none"
            aria-hidden="true"
          >
            {/* Slanted top beam */}
            <path d="M25 22 L43 18.5 L43 24.5 L25 28 Z" fill="white" />
            {/* Left & right stems */}
            <rect x="25" y="24" width="3.6" height="19" rx="1" fill="white" />
            <rect x="39.4" y="20" width="3.6" height="19.5" rx="1" fill="white" />
            {/* Noteheads */}
            <ellipse cx="23.2" cy="43.5" rx="5.4" ry="4.1" transform="rotate(-14 23.2 43.5)" fill="white" />
            <ellipse cx="37.6" cy="39.8" rx="5.4" ry="4.1" transform="rotate(-14 37.6 39.8)" fill="white" />
          </svg>
        </div>
      );

    case 'media-games':
      return (
        <div className="w-full h-full bg-gradient-to-b from-[#161922] to-[#0c0e14] flex items-center justify-center relative overflow-hidden">
          <svg
            viewBox="0 0 64 64"
            className={`${isFocused ? 'w-[56%] h-[56%]' : 'w-[54%] h-[54%]'} transition-transform duration-200`}
            fill="none"
            aria-hidden="true"
          >
            {/* 3x3 Library Grid with bottom-right carved out for gamepad */}
            <rect x="15" y="16" width="8.5" height="8.5" rx="1.6" fill="white" />
            <rect x="26.5" y="16" width="8.5" height="8.5" rx="1.6" fill="white" />
            <rect x="38" y="16" width="8.5" height="8.5" rx="1.6" fill="white" />
            <rect x="15" y="27.5" width="8.5" height="8.5" rx="1.6" fill="white" />
            <rect x="26.5" y="27.5" width="8.5" height="8.5" rx="1.6" fill="white" />
            <rect x="38" y="27.5" width="8.5" height="5.5" rx="1.4" fill="white" />
            <rect x="15" y="39" width="8.5" height="8.5" rx="1.6" fill="white" />
            {/* Dark separation halo behind controller */}
            <path
              d="M32.5 34.5 H45.5 C49.5 34.5 52.5 38 53.5 44 C54 47.2 52 50 49.2 50 C47.3 50 46 48.8 44.8 47.2 H33.2 C32 48.8 30.7 50 28.8 50 C26 50 24 47.2 24.5 44 C25.5 38 28.5 34.5 32.5 34.5 Z"
              fill="#11141c"
            />
            {/* Overlapping Controller silhouette */}
            <path
              d="M33.5 36.2 H44.5 C47.8 36.2 50.3 39.1 51.2 44.2 C51.6 46.8 50 48.8 47.8 48.8 C46.4 48.8 45.3 47.8 44.2 46.2 H33.8 C32.7 47.8 31.6 48.8 30.2 48.8 C28 48.8 26.4 46.8 26.8 44.2 C27.7 39.1 30.2 36.2 33.5 36.2 Z"
              fill="white"
            />
            {/* D-pad & action dots on controller */}
            <rect x="32.2" y="39.5" width="2" height="4.4" rx="0.6" fill="#11141c" />
            <rect x="31" y="40.7" width="4.4" height="2" rx="0.6" fill="#11141c" />
            <circle cx="44.2" cy="40.5" r="1" fill="#11141c" />
            <circle cx="46.2" cy="42.2" r="1" fill="#11141c" />
          </svg>
        </div>
      );

    default:
      return (
        <div className="w-full h-full bg-slate-800 flex items-center justify-center text-xs font-semibold text-white">
          {id}
        </div>
      );
  }
};
