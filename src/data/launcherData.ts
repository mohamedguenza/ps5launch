export type LauncherMode = 'games' | 'media';

export interface LauncherTile {
  id: string;
  title: string;
  shortTitle?: string;
  category: 'system' | 'game' | 'media';
  genre: string;
  publisher: string;
  releaseYear: string;
  accentGlow: string;
  description: string;
  sizeGB: number;
  installed: boolean;
  favorite?: boolean;
  playTimeMinutes: number;
  lastPlayed?: string;
  trophyProgress?: { earned: number; total: number };
}

export interface CaptureItem {
  id: string;
  gameTitle: string;
  timestamp: string;
  resolution: string;
  gradient: string;
}

export interface FriendItem {
  id: string;
  name: string;
  status: 'online' | 'in-game' | 'away';
  activity: string;
  initials: string;
  color: string;
}

export interface DownloadItem {
  id: string;
  title: string;
  progress: number;
  totalGB: number;
  speedMbps: number;
  status: 'downloading' | 'paused' | 'completed';
}

export interface DriveInfo {
  id: string;
  name: string;
  mount: string;
  totalGB: number;
  gamesGB: number;
  mediaGB: number;
  otherGB: number;
}

export const GAME_TILES: LauncherTile[] = [
  {
    id: 'explore',
    title: 'Explore',
    category: 'system',
    genre: 'Home Hub',
    publisher: 'System',
    releaseYear: '2026',
    accentGlow: 'rgba(205, 138, 72, 0.34)',
    description: 'Your personalized Welcome Hub with recent activity, storage status, captures, and launcher updates.',
    sizeGB: 0,
    installed: true,
    playTimeMinutes: 0,
  },
  {
    id: 'store',
    title: 'Steam Store',
    category: 'system',
    genre: 'PC Digital Storefront',
    publisher: 'Valve Corporation',
    releaseYear: '2026',
    accentGlow: 'rgba(102, 192, 244, 0.25)',
    description: 'Browse featured PC releases, seasonal Steam sales, top charts, and curated collections directly from your launcher.',
    sizeGB: 0.4,
    installed: true,
    playTimeMinutes: 0,
  },
  {
    id: 'ufc-6',
    title: 'EA SPORTS UFC 6 Ultimate Edition',
    shortTitle: 'UFC 6',
    category: 'game',
    genre: 'Sports · Fighting',
    publisher: 'Electronic Arts',
    releaseYear: '2026',
    accentGlow: 'rgba(212, 168, 67, 0.34)',
    description:
      'Step back into the Octagon with next-gen Real Impact physics, revamped striking and grappling, and Career Mode.',
    sizeGB: 58.0,
    installed: true,
    playTimeMinutes: 0,
    trophyProgress: { earned: 0, total: 38 },
  },
  {
    id: 'gta-vi',
    title: 'Grand Theft Auto VI',
    category: 'game',
    genre: 'Open-World Action',
    publisher: 'Rockstar Games',
    releaseYear: '2026',
    accentGlow: 'rgba(236, 72, 153, 0.36)',
    description: 'Head to the state of Leonida, home to the neon-soaked streets of Vice City and beyond.',
    sizeGB: 165.0,
    installed: true,
    favorite: true,
    playTimeMinutes: 0,
    trophyProgress: { earned: 0, total: 62 },
  },
  {
    id: 'rdr-2',
    title: 'Red Dead Redemption 2',
    category: 'game',
    genre: 'Western Adventure',
    publisher: 'Rockstar Games',
    releaseYear: '2018',
    accentGlow: 'rgba(220, 38, 38, 0.36)',
    description: 'Arthur Morgan and the Van der Linde gang flee across America’s unforgiving heartland.',
    sizeGB: 119.5,
    installed: true,
    playTimeMinutes: 0,
    trophyProgress: { earned: 0, total: 52 },
  },
  {
    id: 'god-of-war-ragnarok',
    title: 'God of War Ragnarök',
    category: 'game',
    genre: 'Action Adventure',
    publisher: 'Sony Interactive Entertainment',
    releaseYear: '2022',
    accentGlow: 'rgba(125, 211, 252, 0.34)',
    description:
      'Kratos and Atreus must journey to each of the Nine Realms in search of answers as Asgardian forces prepare for a prophesied battle.',
    sizeGB: 175.0,
    installed: true,
    playTimeMinutes: 0,
    trophyProgress: { earned: 0, total: 36 },
  },
  {
    id: 'ea-fc-27',
    title: 'EA SPORTS FC 27',
    category: 'game',
    genre: 'Sports · Football',
    publisher: 'Electronic Arts',
    releaseYear: '2026',
    accentGlow: 'rgba(148, 163, 184, 0.28)',
    description:
      "The World's Game returns with next-gen HyperMotion realism, Football Ultimate Team, Career Mode, and Clubs.",
    sizeGB: 64.0,
    installed: true,
    playTimeMinutes: 0,
    trophyProgress: { earned: 0, total: 42 },
  },
  {
    id: 'forza-horizon-5',
    title: 'Forza Horizon 5',
    category: 'game',
    genre: 'Racing · Open World',
    publisher: 'Playground Games',
    releaseYear: '2021',
    accentGlow: 'rgba(249, 115, 22, 0.36)',
    description:
      'Lead breathtaking expeditions across the vibrant, ever-evolving open world landscapes of Mexico in the world’s greatest cars.',
    sizeGB: 142.0,
    installed: true,
    playTimeMinutes: 0,
    trophyProgress: { earned: 0, total: 56 },
  },
  {
    id: 'astro-bot',
    title: 'ASTRO BOT',
    category: 'game',
    genre: 'Action · Platformer',
    publisher: 'Team ASOBI',
    releaseYear: '2024',
    accentGlow: 'rgba(59, 130, 246, 0.38)',
    description:
      'Join Astro in a supersized space adventure across over 50 vibrant planets to rescue his scattered crew and rebuild the mothership.',
    sizeGB: 66.0,
    installed: true,
    playTimeMinutes: 0,
    trophyProgress: { earned: 0, total: 44 },
  },
  {
    id: 'cyberpunk-2077',
    title: 'Cyberpunk 2077',
    category: 'game',
    genre: 'Open-World RPG',
    publisher: 'CD PROJEKT RED',
    releaseYear: '2020',
    accentGlow: 'rgba(250, 204, 21, 0.38)',
    description:
      'Enter the dark future of Night City as V, a cyber-enhanced mercenary outlaw wrapped in a do-or-die fight for survival.',
    sizeGB: 105.0,
    installed: true,
    playTimeMinutes: 0,
    trophyProgress: { earned: 0, total: 58 },
  },
  {
    id: 'elden-ring',
    title: 'ELDEN RING',
    category: 'game',
    genre: 'Action RPG',
    publisher: 'FromSoftware · Bandai Namco',
    releaseYear: '2022',
    accentGlow: 'rgba(234, 179, 8, 0.36)',
    description:
      'Rise, Tarnished, and be guided by grace to brandish the power of the Elden Ring and become an Elden Lord in the Lands Between.',
    sizeGB: 60.0,
    installed: true,
    playTimeMinutes: 0,
    trophyProgress: { earned: 0, total: 42 },
  },
];

export const MEDIA_TILES: LauncherTile[] = [
  {
    id: 'media-music',
    title: 'Launcher',
    category: 'media',
    genre: 'Now Playing',
    publisher: 'PS Launcher Simulator',
    releaseYear: '2026',
    accentGlow: 'rgba(56, 189, 248, 0.34)',
    description: 'Ambient PS5 home soundtrack and launcher media player.',
    sizeGB: 0,
    installed: true,
    playTimeMinutes: 0,
  },
  {
    id: 'media-games',
    title: 'Games Available',
    category: 'system',
    genre: 'Game Library',
    publisher: 'System',
    releaseYear: '2026',
    accentGlow: 'rgba(99, 102, 241, 0.34)',
    description: 'Browse and launch all games currently available in your library.',
    sizeGB: 0,
    installed: true,
    playTimeMinutes: 0,
  },
];

export const CHANGELOG_ITEMS = [
  {
    version: '2.0.0',
    date: 'December 2026',
    highlights: [
      'Redesigned Welcome Hub with modular 4-column Bento widget grid.',
      'Added real-time Gamepad API detection and DualSense wireless pairing preview.',
      'New horizontal library rail with dynamic ambient lighting per focused title.',
      'Integrated Steam Friends bridge and instant Game Captures gallery drawer.',
    ],
  },
  {
    version: '1.9.4',
    date: 'October 2026',
    highlights: [
      'Improved keyboard arrow navigation and fast search overlay.',
      'Added Drive Storage analyzer breakdown for Games, Media, and System files.',
    ],
  },
];

export const SAMPLE_DRIVES: DriveInfo[] = [
  {
    id: 'nvme-0',
    name: 'NVMe SSD (Primary)',
    mount: 'C:\\Games',
    totalGB: 1000,
    gamesGB: 612,
    mediaGB: 84,
    otherGB: 46,
  },
  {
    id: 'nvme-1',
    name: 'M.2 Expansion Bay',
    mount: 'D:\\Library',
    totalGB: 2000,
    gamesGB: 940,
    mediaGB: 110,
    otherGB: 32,
  },
];
