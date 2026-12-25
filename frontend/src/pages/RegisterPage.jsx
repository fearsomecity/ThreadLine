import React, { useState } from 'react';
import { UserPlus, Lock, Mail, User, Eye, EyeOff } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { GoogleAuthButton } from '../components/auth/GoogleAuthButton';
import { AuthSchematicPanel } from '../components/auth/AuthSchematicPanel';
import { authApi } from '../services/authApi';

export function RegisterPage({ onRegisterSuccess, onGoToLogin, onGoHome }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password) {
      setError('Please complete all required fields');
      return;
    }

    if (name.trim().length < 2 || name.trim().length > 80) {
      setError('Name must be between 2 and 80 characters long');
      return;
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters long');
      return;
    }

    if (password.length > 128) {
      setError('Password cannot exceed 128 characters');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const user = await authApi.register(name.trim(), email.trim(), password);
      setLoading(false);
      onRegisterSuccess(user);
    } catch (err) {
      setLoading(false);
      setError(err.message || 'Failed to create account. Please try again.');
    }
  };

  return (
    <div className="h-full w-full overflow-y-auto bg-[#0d0d0d] select-none relative">
      <div className="min-h-full w-full flex flex-col items-center justify-center px-4 sm:px-6 pt-24 sm:pt-28 pb-8">
        <div className="w-full max-w-md md:max-w-4xl my-auto">
          {/* Blueprint Schematic + Form Split Workspace */}
          <div className="rounded-2xl border border-white/10 bg-[#131418]/90 backdrop-blur-xl shadow-[0_28px_80px_rgba(0,0,0,0.75)] overflow-hidden grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-5">
              <AuthSchematicPanel
                mode="register"
                activeStep={name || email || password ? 'typing' : 'idle'}
                isSubmitting={loading}
                onGoHome={onGoHome}
              />
            </div>

            <div className="md:col-span-7 p-6 md:p-8 flex flex-col justify-center">
              {/* Top Mode Switcher */}
              <div className="flex items-center justify-between gap-3 mb-5">
                <div>
                  <h1 className="text-base font-semibold text-white tracking-tight">Create account</h1>
                  <p className="text-xs text-neutral-400 mt-0.5">Start designing and validating topologies</p>
                </div>
                <div className="inline-flex p-0.5 rounded-lg bg-black/50 border border-white/[0.08] text-[11px]">
                  <button
                    type="button"
                    onClick={onGoToLogin}
                    className="px-2.5 py-1 rounded-md text-neutral-400 hover:text-white transition-colors cursor-pointer"
                  >
                    Sign In
                  </button>
                  <span className="px-2.5 py-1 rounded-md bg-neutral-800 text-white font-medium">
                    Sign Up
                  </span>
                </div>
              </div>

              {error && (
                <div className="mb-4 p-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs font-medium">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-3 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="register-name" className="block text-xs font-medium text-neutral-300 mb-1.5">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="h-3.5 w-3.5 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        id="register-name"
                        type="text"
                        required
                        minLength={2}
                        maxLength={80}
                        autoComplete="name"
                        placeholder="Alex Chen"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-[#1a1c22] border border-white/10 rounded-xl pl-9 pr-3 py-2 text-white placeholder:text-neutral-500 focus:outline-none focus:border-sky-300/60 transition-colors text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="register-email" className="block text-xs font-medium text-neutral-300 mb-1.5">
                      Work Email
                    </label>
                    <div className="relative">
                      <Mail className="h-3.5 w-3.5 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        id="register-email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="alex@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-[#1a1c22] border border-white/10 rounded-xl pl-9 pr-3 py-2 text-white placeholder:text-neutral-500 focus:outline-none focus:border-sky-300/60 transition-colors text-xs"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="register-password" className="block text-xs font-medium text-neutral-300 mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="h-3.5 w-3.5 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="register-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={8}
                      maxLength={128}
                      autoComplete="new-password"
                      placeholder="At least 8 characters"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (error) setError('');
                      }}
                      className="w-full bg-[#1a1c22] border border-white/10 rounded-xl pl-9 pr-9 py-2 text-white placeholder:text-neutral-500 focus:outline-none focus:border-sky-300/60 transition-colors text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 rounded cursor-pointer"
                      title={showPassword ? 'Hide password' : 'Show password'}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? (
                        <EyeOff className="h-3.5 w-3.5" />
                      ) : (
                        <Eye className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                  {password.length > 0 && password.length < 8 && (
                    <p className="text-[11px] text-amber-400/90 mt-1 pl-1">
                      Must be at least 8 characters ({password.length}/8)
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  variant="gpt"
                  className="w-full mt-2 h-9 !bg-white !text-neutral-900 hover:!bg-neutral-200 font-medium"
                  loading={loading}
                  icon={UserPlus}
                >
                  Create Account
                </Button>
              </form>

              <div className="my-4 flex items-center gap-3" aria-hidden="true">
                <div className="h-px flex-1 bg-white/[0.08]" />
                <span className="text-[10px] font-medium uppercase tracking-wider text-neutral-500">or</span>
                <div className="h-px flex-1 bg-white/[0.08]" />
              </div>
              <GoogleAuthButton label="Sign up with Google" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
