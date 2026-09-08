import React, { useState } from 'react';
import { Layers, LogIn, Sparkles, Lock, Mail } from 'lucide-react';
import { Button } from '../components/ui/Button';

export function LoginPage({ onLoginSuccess, onGoToRegister, onGoHome }) {
  const [email, setEmail] = useState('architect@threadline.dev');
  const [password, setPassword] = useState('password123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    setTimeout(() => {
      setLoading(false);
      onLoginSuccess({
        id: 'user_1',
        name: 'Staff Architect',
        email,
      });
    }, 400);
  };

  const handleDemoLogin = () => {
    onLoginSuccess({
      id: 'demo_user',
      name: 'Demo Architect',
      email: 'demo@threadline.dev',
    });
  };

  return (
    <div className="min-h-full bg-chatgpt-main flex items-center justify-center p-6 select-none">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-6">
          <button
            onClick={onGoHome}
            className="inline-flex items-center gap-2 mb-2 focus:outline-none"
          >
            <div className="h-8 w-8 rounded-xl bg-chatgpt-card border border-chatgpt-border flex items-center justify-center text-white shadow-sm">
              <Layers className="h-4 w-4" />
            </div>
            <span className="text-base font-medium text-white tracking-tight">Threadline</span>
          </button>
          <p className="text-xs text-chatgpt-dimmed font-mono">Sign in to your architecture workspace</p>
        </div>

        {/* Card */}
        <div className="bg-chatgpt-card border border-chatgpt-border rounded-2xl p-6 shadow-chatgpt">
          {error && (
            <div className="mb-4 p-2.5 rounded-xl bg-red-400/10 border border-red-400/25 text-red-300 text-xs font-mono">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-chatgpt-dimmed mb-1">
                Email
              </label>
              <div className="relative">
                <Mail className="h-3.5 w-3.5 text-chatgpt-dimmed absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-chatgpt-sidebar border border-chatgpt-border rounded-xl pl-9 pr-3 py-2 text-white focus:outline-none focus:border-white/30 transition-colors font-mono"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-[10px] font-mono uppercase tracking-wider text-chatgpt-dimmed">
                  Password
                </label>
              </div>
              <div className="relative">
                <Lock className="h-3.5 w-3.5 text-chatgpt-dimmed absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-chatgpt-sidebar border border-chatgpt-border rounded-xl pl-9 pr-3 py-2 text-white focus:outline-none focus:border-white/30 transition-colors font-mono"
                />
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full mt-2"
              loading={loading}
              icon={LogIn}
            >
              Sign In
            </Button>
          </form>

          <div className="relative my-5 text-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/[0.06]" />
            </div>
            <span className="relative bg-chatgpt-card px-2 text-[9px] uppercase font-mono text-chatgpt-dimmed">
              Or quick test
            </span>
          </div>

          <Button
            variant="secondary"
            className="w-full text-xs"
            icon={Sparkles}
            onClick={handleDemoLogin}
          >
            One-Click Guest Demo Login
          </Button>

          <div className="mt-5 text-center text-xs text-chatgpt-dimmed">
            Don't have an account?{' '}
            <button
              onClick={onGoToRegister}
              className="text-white hover:underline font-medium"
            >
              Create one now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
