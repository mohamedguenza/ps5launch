// PS5 selection & focus audio + Web Audio API playback for zero-latency launcher sound effects

const UI_SELECT_SOUND_URL = '/assets/aistudio/ps5-selection-button__1__86306cd2.mp3';
const GAME_FOCUS_SOUND_URL =
  '/assets/aistudio/16._Focus_Move_in_Keyboard_Psfx_Focus_Move_52811758.mp3';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function createSamplePlayer(url: string, volume = 0.85): () => void {
  let rawBytesPromise: Promise<ArrayBuffer | null> | null = null;
  let audioBuffer: AudioBuffer | null = null;
  let decoding = false;
  let fallbackTemplate: HTMLAudioElement | null = null;

  const fetchBytes = (): Promise<ArrayBuffer | null> => {
    if (typeof window === 'undefined') return Promise.resolve(null);
    if (!rawBytesPromise) {
      rawBytesPromise = fetch(url)
        .then((res) => (res.ok ? res.arrayBuffer() : null))
        .catch(() => null);
    }
    return rawBytesPromise;
  };

  const ensureDecoded = () => {
    if (audioBuffer || decoding) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    decoding = true;
    fetchBytes()
      .then((bytes) => (bytes ? ctx.decodeAudioData(bytes.slice(0)) : null))
      .then((decoded) => {
        if (decoded) {
          audioBuffer = decoded;
        }
      })
      .catch(() => {})
      .finally(() => {
        decoding = false;
      });
  };

  if (typeof window !== 'undefined') {
    fetchBytes();
    fallbackTemplate = new Audio(url);
    fallbackTemplate.preload = 'auto';
  }

  return () => {
    if (typeof window === 'undefined') return;

    const ctx = getAudioContext();
    if (ctx && audioBuffer) {
      const source = ctx.createBufferSource();
      source.buffer = audioBuffer;
      const gain = ctx.createGain();
      gain.gain.value = volume;
      source.connect(gain);
      gain.connect(ctx.destination);
      source.start(0);
      return;
    }

    ensureDecoded();

    if (fallbackTemplate) {
      const audio = fallbackTemplate.cloneNode(true) as HTMLAudioElement;
      audio.volume = volume;
      audio.play().catch(() => {});
    }
  };
}

const triggerUiSelectSound = createSamplePlayer(UI_SELECT_SOUND_URL, 0.85);
const triggerGameFocusSound = createSamplePlayer(GAME_FOCUS_SOUND_URL, 0.9);

/**
 * Plays when clicking UI items like Settings, Profile, Media section, or option menus.
 */
export function playSelectSound(): void {
  triggerUiSelectSound();
}

/**
 * Plays when clicking or focusing a game in the launcher.
 */
export function playGameFocusSound(): void {
  triggerGameFocusSound();
}

/**
 * Plays when clicking Play / launching a game.
 */
export function playLaunchSound(): void {
  triggerGameFocusSound();
}

/**
 * Plays a soft downward back/cancel tone.
 */
export function playBackSound(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(620, now);
  osc.frequency.exponentialRampToValueAtTime(360, now + 0.14);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.16, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.16);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.18);
}
