import React, { useEffect, useRef } from 'react';

interface ParticleBackdropProps {
  accentGlow: string;
  particlesEnabled: boolean;
  soundEnabled: boolean;
  bgMusicPlaying?: boolean;
  isHiddenVisual?: boolean;
}

export const ParticleBackdrop: React.FC<ParticleBackdropProps> = ({
  accentGlow,
  particlesEnabled,
  soundEnabled,
  bgMusicPlaying = true,
  isHiddenVisual = false,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const shouldPlayAudio = soundEnabled && bgMusicPlaying;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const startPlayback = async () => {
      try {
        video.muted = !shouldPlayAudio;
        await video.play();
      } catch {
        // Browser blocked unmuted autoplay before user interaction:
        // start muted immediately so the looping video is visible,
        // then unmute as soon as the user interacts.
        try {
          video.muted = true;
          await video.play();
        } catch {
          // Ignore if playback cannot start yet
        }
      }
    };

    startPlayback();

    const unlockAudioOnGesture = () => {
      if (!video) return;
      video.muted = !shouldPlayAudio;
      if (video.paused) {
        video.play().catch(() => {});
      }
      if (!shouldPlayAudio || (!video.muted && !video.paused)) {
        window.removeEventListener('pointerdown', unlockAudioOnGesture);
        window.removeEventListener('keydown', unlockAudioOnGesture);
      }
    };

    window.addEventListener('pointerdown', unlockAudioOnGesture);
    window.addEventListener('keydown', unlockAudioOnGesture);

    return () => {
      window.removeEventListener('pointerdown', unlockAudioOnGesture);
      window.removeEventListener('keydown', unlockAudioOnGesture);
    };
  }, [shouldPlayAudio]);

  return (
    <div
      className={`fixed inset-0 pointer-events-none overflow-hidden z-0 bg-[#080b14] transition-opacity duration-500 ${
        isHiddenVisual ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Looping PS5 menu background video */}
      <video
        ref={videoRef}
        src="/assets/aistudio/PlayStation_5_-_Menu_Background__with_particles__6ecdbca8.mp4"
        autoPlay
        loop
        playsInline
        preload="auto"
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
          particlesEnabled ? 'opacity-100' : 'opacity-30'
        }`}
      />

      {/* Subtle focused tile atmospheric radial tint */}
      <div
        key={accentGlow}
        className="ps5-backdrop-bloom ambient-glow absolute -top-28 -left-16 w-[62vw] h-[54vh] rounded-full blur-[110px] mix-blend-screen opacity-40 transition-colors duration-700"
        style={{
          background: `radial-gradient(circle at 42% 38%, ${accentGlow} 0%, transparent 72%)`,
        }}
      />

      {/* Subtle top/bottom vignette for UI text legibility without hiding particles */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/35"
      />
    </div>
  );
};
