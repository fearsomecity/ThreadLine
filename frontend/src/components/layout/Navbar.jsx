import React from 'react';
import { Layers, Plus, LayoutDashboard, Compass, LogIn, User, Sparkles } from 'lucide-react';
import { Button } from '../ui/Button';

export function Navbar({ currentRoute, setCurrentRoute, user, onOpenNewProject }) {
  return (
    <header className="h-14 border-b border-dark-800 bg-dark-950/80 backdrop-blur px-6 flex items-center justify-between sticky top-0 z-40">
      {/* Brand & Nav items */}
      <div className="flex items-center gap-6">
        <button
          onClick={() => setCurrentRoute('landing')}
          className="flex items-center gap-2.5 focus:outline-none group"
        >
          <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-brand-600 via-accent-cyan to-accent-violet flex items-center justify-center shadow-glow group-hover:scale-105 transition-transform">
            <Layers className="h-4 w-4 text-white" />
          </div>
          <div className="flex items-center">
            <span className="font-bold text-white tracking-tight text-base group-hover:text-brand-400 transition-colors">
              Threadline
            </span>
            <span className="ml-2 px-1.5 py-0.5 text-[10px] font-mono rounded bg-dark-850 border border-dark-700 text-accent-cyan">
              v1.0
            </span>
          </div>
        </button>

        <nav className="hidden md:flex items-center gap-1 border-l border-dark-800 pl-6">
          <button
            onClick={() => setCurrentRoute('dashboard')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors flex items-center gap-1.5 ${
              currentRoute === 'dashboard'
                ? 'bg-dark-800 text-white border border-dark-700'
                : 'text-slate-400 hover:text-white hover:bg-dark-900'
            }`}
          >
            <LayoutDashboard className="h-3.5 w-3.5 text-brand-500" />
            <span>Projects</span>
          </button>

          <button
            onClick={() => setCurrentRoute('editor')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors flex items-center gap-1.5 ${
              currentRoute === 'editor'
                ? 'bg-dark-800 text-white border border-dark-700'
                : 'text-slate-400 hover:text-white hover:bg-dark-900'
            }`}
          >
            <Compass className="h-3.5 w-3.5 text-accent-cyan" />
            <span>Visualizer</span>
          </button>
        </nav>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        {currentRoute !== 'editor' && (
          <Button
            size="sm"
            variant="accent"
            icon={Plus}
            onClick={onOpenNewProject}
          >
            New Architecture
          </Button>
        )}

        {user ? (
          <div className="flex items-center gap-2 pl-2 border-l border-dark-800">
            <div className="h-8 w-8 rounded-full bg-dark-800 border border-dark-700 flex items-center justify-center text-xs font-semibold text-slate-200">
              {user.name ? user.name[0].toUpperCase() : 'U'}
            </div>
            <span className="text-xs font-medium text-slate-300 hidden sm:inline-block">
              {user.name || 'Engineer'}
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="ghost"
              icon={LogIn}
              onClick={() => setCurrentRoute('login')}
            >
              Sign In
            </Button>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => setCurrentRoute('register')}
            >
              Get Started
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
