import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, LogIn } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { ThreadlineLoader } from '../components/ui/ThreadlineLoader';
import { authApi } from '../services/authApi';

const messages = {
  google_signin_cancelled: 'Google sign-in was cancelled. You can try again whenever you are ready.',
  oauth_state_invalid: 'This sign-in request could not be verified. Please start again from Threadline.',
  google_signin_failed: 'Google sign-in could not be completed. Please try again.',
};

// Deduplicate one-time OAuth code exchanges across React StrictMode remounts.
const exchangePromises = new Map();

export function OAuthCallbackPage({ code, error, onSuccess, onGoToLogin }) {
  const [status, setStatus] = useState(error ? 'error' : 'loading');
  const [message, setMessage] = useState(error ? messages[error] || messages.google_signin_failed : 'Completing your secure Google sign-in…');
  const onSuccessRef = useRef(onSuccess);
  onSuccessRef.current = onSuccess;

  useEffect(() => {
    if (error || !code) {
      if (!error) {
        setStatus('error');
        setMessage('This sign-in response is missing or has expired. Please try again.');
      }
      return undefined;
    }

    // Keep the short-lived handoff code out of the address bar before any more UI loads.
    window.history.replaceState({}, '', '/auth/callback');
    let active = true;

    let exchangePromise = exchangePromises.get(code);
    if (!exchangePromise) {
      exchangePromise = authApi.exchangeGoogleCode(code);
      exchangePromises.set(code, exchangePromise);
    }

    exchangePromise
      .then((user) => {
        if (active) onSuccessRef.current(user);
      })
      .catch((requestError) => {
        if (!active) return;
        setStatus('error');
        setMessage(requestError.message || messages.google_signin_failed);
      });

    return () => {
      active = false;
    };
  }, [code, error]);

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-[#0d0d0d] p-6 text-neutral-100">
      <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#141418] p-7 text-center shadow-2xl">
        {status === 'loading' ? (
          <ThreadlineLoader label="" size="sm" className="mx-auto" />
        ) : (
          <AlertCircle className="mx-auto h-7 w-7 text-rose-300" aria-hidden="true" />
        )}
        <h1 className="mt-4 text-base font-semibold text-white">
          {status === 'loading' ? 'Signing you in' : 'Google sign-in needs attention'}
        </h1>
        <p className="mt-2 text-xs leading-relaxed text-neutral-400">{message}</p>
        {status === 'error' && (
          <Button className="mt-5 w-full" icon={LogIn} onClick={onGoToLogin}>
            Back to sign in
          </Button>
        )}
      </div>
    </div>
  );
}
