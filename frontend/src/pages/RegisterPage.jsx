import React, { useState } from 'react';
import { UserPlus, Lock, Mail, User, Eye, EyeOff } from 'lucide-react';
import { Button } from '../components/ui/Button';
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

    if (password.length < 6) {
      setError('Password must be at least 6 characters long');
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
    <div className="min-h-full flex-1 bg-[#0d0d0d] flex items-center justify-center p-6 pt-16 select-none relative">
      <div className="w-full max-w-sm">
        {/* Brand Header */}
        <div className="text-center mb-6">
          <button
            onClick={onGoHome}
            className="inline-flex flex-col items-center gap-2 mb-2 focus:outline-none group cursor-pointer"
          >
            <img
              src="/logo-icon.png"
              alt="Threadline"
              className="h-20 w-20 object-contain transition-transform group-hover:scale-105 filter drop-shadow-[0_6px_20px_rgba(255,255,255,0.18)] mb-1"
            />
            <span className="text-xl font-semibold text-white tracking-tight">Threadline</span>
          </button>
          <h2 className="text-sm font-medium text-neutral-300">Create engineer account</h2>
          <p className="text-xs text-neutral-400 mt-0.5">Start designing and validating architectures</p>
        </div>

        {/* Card */}
        <div className="bg-[#141414] border border-neutral-800 rounded-2xl p-6 shadow-2xl">
          {error && (
            <div className="mb-4 p-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
            <div>
              <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <User className="h-3.5 w-3.5 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Chen"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#1c1c1c] border border-neutral-800 rounded-xl pl-9 pr-3 py-2 text-white placeholder:text-neutral-500 focus:outline-none focus:border-neutral-400 transition-colors text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                Work Email
              </label>
              <div className="relative">
                <Mail className="h-3.5 w-3.5 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  placeholder="alex@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#1c1c1c] border border-neutral-800 rounded-xl pl-9 pr-3 py-2 text-white placeholder:text-neutral-500 focus:outline-none focus:border-neutral-400 transition-colors text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="h-3.5 w-3.5 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  maxLength={128}
                  placeholder="At least 6 characters"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError('');
                  }}
                  className="w-full bg-[#1c1c1c] border border-neutral-800 rounded-xl pl-9 pr-9 py-2 text-white placeholder:text-neutral-500 focus:outline-none focus:border-neutral-400 transition-colors text-xs"
                />
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-300 focus:outline-none cursor-pointer"
                  title={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <EyeOff className="h-3.5 w-3.5" />
                  ) : (
                    <Eye className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
              {password.length > 0 && password.length < 6 && (
                <p className="text-[11px] text-amber-400/90 mt-1 pl-1">
                  Must be at least 6 characters ({password.length}/6)
                </p>
              )}
            </div>

            <Button
              type="submit"
              variant="gpt"
              className="w-full mt-3 h-9 !bg-white !text-neutral-900 hover:!bg-neutral-200 font-medium"
              loading={loading}
              icon={UserPlus}
            >
              Create Account
            </Button>
          </form>

          {/* Bottom Switch to Login */}
          <div className="mt-5 pt-4 border-t border-neutral-800/80 text-center text-xs text-neutral-400">
            Already have an account?{' '}
            <button
              onClick={onGoToLogin}
              className="text-white hover:text-neutral-200 font-medium hover:underline cursor-pointer ml-1"
            >
              Sign in instead
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
