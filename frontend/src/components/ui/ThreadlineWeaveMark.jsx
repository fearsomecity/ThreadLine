import React from 'react';

export function ThreadlineWeaveMark({ className = 'h-4 w-4 shrink-0' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className={className}>
      <path d="M2 6.25C5.2 6.25 5.2 13.75 10 13.75s4.8-7.5 8-7.5" fill="none" stroke="#ef4444" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M2 13.75C5.2 13.75 5.2 6.25 10 6.25s4.8 7.5 8 7.5" fill="none" stroke="#a1a1aa" strokeWidth="1.55" strokeLinecap="round" />
    </svg>
  );
}
