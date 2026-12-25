import React, { useState } from 'react';
import { LogIn, Lock, Mail } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { GoogleAuthButton } from '../components/auth/GoogleAuthButton';
import { AuthSchematicPanel } from '../components/auth/AuthSchematicPanel';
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
    <div className="h-full w-full overflow-y-auto bg-[#0d0d0d] select-none relative">
      <div className="min-h-full w-full flex flex-col items-center justify-center px-4 sm:px-6 pt-24 sm:pt-28 pb-8">
        <div className="w-full max-w-md md:max-w-4xl my-auto">
          {authNotice && (
            <div className="mb-3.5 p-3 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-neutral-300 flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-amber-400 shrink-0" />
              <span>{authNotice}</span>
            </div>
          )}

          {/* Blueprint Schematic + Form Split Workspace */}
          <div className="rounded-2xl border border-white/10 bg-[#131418]/90 backdrop-blur-xl shadow-[0_28px_80px_rgba(0,0,0,0.75)] overflow-hidden grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-5">
              <AuthSchematicPanel
                mode="login"
                activeStep={email || password ? 'typing' : 'idle'}
                isSubmitting={loading}
                onGoHome={onGoHome}
              />
            </div>

            <div className="md:col-span-7 p-6 md:p-8 flex flex-col justify-center">
              {/* Top Mode Switcher */}
              <div className="flex items-center justify-between gap-3 mb-5">
                <div>
                  <h1 className="text-base font-semibold text-white tracking-tight">Welcome back</h1>
                  <p className="text-xs text-neutral-400 mt-0.5">Sign in to open your workspace</p>
                </div>
                <div className="inline-flex p-0.5 rounded-lg bg-black/50 border border-white/[0.08] text-[11px]">
                  <span className="px-2.5 py-1 rounded-md bg-neutral-800 text-white font-medium">
                    Sign In
                  </span>
                  <button
                    type="button"
                    onClick={onGoToRegister}
                    className="px-2.5 py-1 rounded-md text-neutral-400 hover:text-white transition-colors cursor-pointer"
                  >
                    Sign Up
                  </button>
                </div>
              </div>

              {error && (
                <div className="mb-4 p-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs font-medium">
                  {error}
                </div>
              )}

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
                      className="w-full bg-[#1a1c22] border border-white/10 rounded-xl pl-9 pr-3 py-2 text-white placeholder:text-neutral-500 focus:outline-none focus:border-sky-300/60 transition-colors text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="login-password" className="block text-xs font-medium text-neutral-300 mb-1.5">
                    Password
                  </label>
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
                      className="w-full bg-[#1a1c22] border border-white/10 rounded-xl pl-9 pr-3 py-2 text-white placeholder:text-neutral-500 focus:outline-none focus:border-sky-300/60 transition-colors text-xs"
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

              <div className="my-4 flex items-center gap-3" aria-hidden="true">
                <div className="h-px flex-1 bg-white/[0.08]" />
                <span className="text-[10px] font-medium uppercase tracking-wider text-neutral-500">or</span>
                <div className="h-px flex-1 bg-white/[0.08]" />
              </div>
              <GoogleAuthButton label="Continue with Google" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
