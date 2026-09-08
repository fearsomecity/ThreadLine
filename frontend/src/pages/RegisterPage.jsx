import React, { useState } from 'react';
import { Layers, UserPlus, Lock, Mail, User, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';

export function RegisterPage({ onRegisterSuccess, onGoToLogin, onGoHome }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      onRegisterSuccess({
        id: `user_${Date.now()}`,
        name: name || 'System Architect',
        email,
      });
    }, 400);
  };

  return (
    <div className="min-h-full bg-dark-950 flex items-center justify-center p-6 select-none">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-6">
          <button
            onClick={onGoHome}
            className="inline-flex items-center gap-2 mb-2 focus:outline-none"
          >
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-brand-600 to-accent-cyan flex items-center justify-center shadow-glow">
              <Layers className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">Threadline</span>
          </button>
          <p className="text-xs text-slate-400 font-mono">Create your engineer account</p>
        </div>

        {/* Card */}
        <div className="bg-dark-900 border border-dark-800 rounded-2xl p-6 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <User className="h-3.5 w-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Chen"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-dark-950 border border-dark-700 rounded-lg pl-9 pr-3 py-2 text-slate-200 focus:outline-none focus:border-brand-500 transition-colors font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                Work Email
              </label>
              <div className="relative">
                <Mail className="h-3.5 w-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  placeholder="alex@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-dark-950 border border-dark-700 rounded-lg pl-9 pr-3 py-2 text-slate-200 focus:outline-none focus:border-brand-500 transition-colors font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="h-3.5 w-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-dark-950 border border-dark-700 rounded-lg pl-9 pr-3 py-2 text-slate-200 focus:outline-none focus:border-brand-500 transition-colors font-mono"
                />
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full mt-4"
              loading={loading}
              icon={UserPlus}
            >
              Create Account
            </Button>
          </form>

          <div className="mt-6 text-center text-xs text-slate-400">
            Already registered?{' '}
            <button
              onClick={onGoToLogin}
              className="text-brand-400 hover:text-brand-300 font-medium hover:underline"
            >
              Sign in instead
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
