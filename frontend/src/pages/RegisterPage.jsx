import React, { useState } from 'react';
import { Layers, UserPlus, Lock, Mail, User } from 'lucide-react';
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
          <p className="text-xs text-chatgpt-dimmed font-mono">Create your engineer account</p>
        </div>

        {/* Card */}
        <div className="bg-chatgpt-card border border-chatgpt-border rounded-2xl p-6 shadow-chatgpt">
          <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-chatgpt-dimmed mb-1">
                Full Name
              </label>
              <div className="relative">
                <User className="h-3.5 w-3.5 text-chatgpt-dimmed absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Chen"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-chatgpt-sidebar border border-chatgpt-border rounded-xl pl-9 pr-3 py-2 text-white focus:outline-none focus:border-white/30 transition-colors font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-chatgpt-dimmed mb-1">
                Work Email
              </label>
              <div className="relative">
                <Mail className="h-3.5 w-3.5 text-chatgpt-dimmed absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  placeholder="alex@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-chatgpt-sidebar border border-chatgpt-border rounded-xl pl-9 pr-3 py-2 text-white focus:outline-none focus:border-white/30 transition-colors font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-chatgpt-dimmed mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="h-3.5 w-3.5 text-chatgpt-dimmed absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-chatgpt-sidebar border border-chatgpt-border rounded-xl pl-9 pr-3 py-2 text-white focus:outline-none focus:border-white/30 transition-colors font-mono"
                />
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full mt-3"
              loading={loading}
              icon={UserPlus}
            >
              Create Account
            </Button>
          </form>

          <div className="mt-5 text-center text-xs text-chatgpt-dimmed">
            Already registered?{' '}
            <button
              onClick={onGoToLogin}
              className="text-white hover:underline font-medium"
            >
              Sign in instead
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
