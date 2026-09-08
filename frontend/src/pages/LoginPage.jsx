import React, { useState } from 'react';
import { Layers, LogIn, Sparkles, ArrowRight, Lock, Mail } from 'lucide-react';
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
          <p className="text-xs text-slate-400 font-mono">Sign in to your system design workspace</p>
        </div>

        {/* Card */}
        <div className="bg-dark-900 border border-dark-800 rounded-2xl p-6 shadow-2xl">
          {error && (
            <div className="mb-4 p-3 rounded-lg bg-accent-rose/10 border border-accent-rose/30 text-accent-rose text-xs font-mono">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                Work Email
              </label>
              <div className="relative">
                <Mail className="h-3.5 w-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-dark-950 border border-dark-700 rounded-lg pl-9 pr-3 py-2 text-slate-200 focus:outline-none focus:border-brand-500 transition-colors font-mono"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  Password
                </label>
                <a href="#forgot" className="text-[11px] text-brand-400 hover:underline">
                  Forgot?
                </a>
              </div>
              <div className="relative">
                <Lock className="h-3.5 w-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-dark-950 border border-dark-700 rounded-lg pl-9 pr-3 py-2 text-slate-200 focus:outline-none focus:border-brand-500 transition-colors font-mono"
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

          <div className="relative my-6 text-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-dark-800" />
            </div>
            <span className="relative bg-dark-900 px-2 text-[10px] uppercase font-mono text-slate-500">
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

          <div className="mt-6 text-center text-xs text-slate-400">
            Don't have an account?{' '}
            <button
              onClick={onGoToRegister}
              className="text-brand-400 hover:text-brand-300 font-medium hover:underline"
            >
              Create one now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
