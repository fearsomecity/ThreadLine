import React from 'react';
import { SphericalBallMark } from './SphericalBallMark';

export function ThreadlineLoader({
  label = 'Loading workspace…',
  size = 'md',
  fullScreen = false,
  className = '',
}) {
  const iconSize = size === 'sm' ? 'h-8 w-8' : 'h-11 w-11';
  const ringSize = size === 'sm' ? 'h-11 w-11' : 'h-14 w-14';

  const content = (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center gap-3 select-none ${className}`}
    >
      <div className="relative flex items-center justify-center">
        <div
          aria-hidden="true"
          className={`absolute ${ringSize} rounded-full border border-white/10 bg-white/[0.03] shadow-[0_0_24px_rgba(255,255,255,0.08)]`}
        />
        <SphericalBallMark
          alwaysPlay
          className={`relative ${iconSize}`}
        />
      </div>
      {label && (
        <p className="text-xs font-medium text-neutral-400 tracking-wide">
          {label}
        </p>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="flex flex-1 min-h-screen w-full items-center justify-center bg-[#0d0d0d]">
        {content}
      </div>
    );
  }

  return content;
}
