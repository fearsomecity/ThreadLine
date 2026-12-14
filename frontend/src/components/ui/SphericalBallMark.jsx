import React, { useEffect, useRef, useState } from 'react';

export function SphericalBallMark({
  className = 'h-10 w-10',
  alwaysPlay = false,
  alt = 'Threadline',
}) {
  const videoRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  const shouldPlay = alwaysPlay || hovered;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (shouldPlay) {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    } else {
      video.pause();
    }
  }, [shouldPlay]);

  return (
    <span
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative inline-flex items-center justify-center rounded-full overflow-hidden shrink-0 ${className}`}
    >
      <img
        src="/logo-icon.png"
        alt={alt}
        className={`h-full w-full object-contain transition-opacity duration-200 ${
          shouldPlay && videoReady ? 'opacity-0' : 'opacity-100'
        }`}
      />
      <video
        ref={videoRef}
        src="/spherical-ball.mp4"
        loop
        muted
        playsInline
        autoPlay={alwaysPlay}
        preload="metadata"
        aria-hidden="true"
        onCanPlay={() => setVideoReady(true)}
        className={`absolute inset-0 h-full w-full rounded-full object-cover mix-blend-screen pointer-events-none transition-opacity duration-200 ${
          shouldPlay && videoReady ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </span>
  );
}
