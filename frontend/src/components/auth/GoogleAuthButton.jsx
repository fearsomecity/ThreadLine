import React, { useState } from 'react';
import { authApi } from '../../services/authApi';

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 shrink-0">
      <path fill="#4285F4" d="M21.35 12.23c0-.71-.06-1.39-.18-2.03H12v3.84h5.24a4.48 4.48 0 0 1-1.94 2.94v2.49h3.14c1.84-1.69 2.91-4.19 2.91-7.24Z" />
      <path fill="#34A853" d="M12 21.75c2.63 0 4.84-.87 6.45-2.28l-3.14-2.49c-.87.58-1.99.92-3.31.92-2.53 0-4.67-1.71-5.44-4v2.57H3.32v2.57A9.75 9.75 0 0 0 12 21.75Z" />
      <path fill="#FBBC05" d="M6.56 13.9a5.85 5.85 0 0 1 0-3.79V7.54H3.32a9.75 9.75 0 0 0 0 8.92l3.24-2.56Z" />
      <path fill="#EA4335" d="M12 6.1c1.43 0 2.71.49 3.71 1.45l2.78-2.78C16.83 3.22 14.63 2.25 12 2.25a9.75 9.75 0 0 0-8.68 5.29l3.24 2.57c.77-2.29 2.91-4 5.44-4Z" />
    </svg>
  );
}

export function GoogleAuthButton({ label = 'Continue with Google' }) {
  const [redirecting, setRedirecting] = useState(false);

  const startSignIn = () => {
    setRedirecting(true);
    authApi.beginGoogleSignIn();
  };

  return (
    <button
      type="button"
      onClick={startSignIn}
      disabled={redirecting}
      className="flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white text-xs font-semibold text-neutral-900 transition-colors hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414] disabled:cursor-wait disabled:opacity-70"
    >
      <GoogleMark />
      <span>{redirecting ? 'Redirecting to Google…' : label}</span>
    </button>
  );
}
