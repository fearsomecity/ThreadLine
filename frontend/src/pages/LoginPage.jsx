import React, { useState } from 'react';
import { LogIn, Lock, Mail } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { SphericalBallMark } from '../components/ui/SphericalBallMark';
import { GoogleAuthButton } from '../components/auth/GoogleAuthButton';
import { authApi } from '../services/authApi';

export function LoginPage({ onLoginSuccess, onGoToRegister, onGoHome, authNotice }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please enter your email and password');
      return;
    }
    setLoading(true);
    setError('');

    try {
      const user = await authApi.login(email.trim(), password);
      setLoading(false);
      onLoginSuccess(user);
    } catch (err) {
      setLoading(false);
      setError(err.message || 'Failed to sign in. Please verify your credentials.');
    }
  };

  return (
    <div className="min-h-full flex-1 bg-[#0d0d0d] flex items-center justify-center p-6 pt-16 select-none relative">
      <div className="w-full max-w-sm">
        {/* Brand Header */}
        <div className="text-center mb-6">
          <button
            onClick={onGoHome}
            className="inline-flex flex-col items-center gap-2 mb-2 focus:outline-none group cursor-pointer"
          >
            <SphericalBallMark
              className="h-20 w-20 transition-transform group-hover:scale-105 filter drop-shadow-[0_6px_20px_rgba(255,255,255,0.18)] mb-1"
            />
            <span className="text-xl font-semibold text-white tracking-tight">Threadline</span>
          </button>
          <h2 className="text-sm font-medium text-neutral-300">Welcome back</h2>
          <p className="text-xs text-neutral-400 mt-0.5">Sign in to your distributed system workspace</p>
        </div>

        {/* Auth Notice if redirected */}
        {authNotice && (
          <div className="mb-4 p-3 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-neutral-300 flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-amber-400 shrink-0" />
            <span>{authNotice}</span>
          </div>
        )}

        {/* Card */}
        <div className="bg-[#141414] border border-neutral-800 rounded-2xl p-6 shadow-2xl">
          {error && (
            <div className="mb-4 p-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs font-medium">
              {error}
            </div>
          )}

          {/* Email / Password Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
            <div>
              <label htmlFor="login-email" className="block text-xs font-medium text-neutral-300 mb-1.5">
                Email
              </label>
              <div className="relative">
                <Mail className="h-3.5 w-3.5 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="login-email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#1c1c1c] border border-neutral-800 rounded-xl pl-9 pr-3 py-2 text-white placeholder:text-neutral-500 focus:outline-none focus:border-neutral-400 transition-colors text-xs"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="login-password" className="text-xs font-medium text-neutral-300">
                  Password
                </label>
              </div>
              <div className="relative">
                <Lock className="h-3.5 w-3.5 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="login-password"
                  type="password"
                  required
                  autoComplete="current-password"
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#1c1c1c] border border-neutral-800 rounded-xl pl-9 pr-3 py-2 text-white placeholder:text-neutral-500 focus:outline-none focus:border-neutral-400 transition-colors text-xs"
                />
              </div>
            </div>

            <Button
              type="submit"
              variant="gpt"
              className="w-full mt-2 h-9 !bg-white !text-neutral-900 hover:!bg-neutral-200 font-medium"
              loading={loading}
              icon={LogIn}
            >
              Sign In to Workspace
            </Button>
          </form>

          <div className="my-5 flex items-center gap-3" aria-hidden="true">
            <div className="h-px flex-1 bg-neutral-800" />
            <span className="text-[10px] font-medium uppercase tracking-wider text-neutral-500">or</span>
            <div className="h-px flex-1 bg-neutral-800" />
          </div>
          <GoogleAuthButton label="Continue with Google" />

          {/* Bottom Switch to Register */}
          <div className="mt-5 pt-4 border-t border-neutral-800/80 text-center text-xs text-neutral-400">
            Don't have an account?{' '}
            <button
              onClick={onGoToRegister}
              className="text-white hover:text-neutral-200 font-medium hover:underline cursor-pointer ml-1"
            >
              Create an account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
