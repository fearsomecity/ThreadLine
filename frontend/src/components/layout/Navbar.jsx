import React from 'react';
import { Layers, Plus, LayoutDashboard, Compass, LogIn } from 'lucide-react';
import { Button } from '../ui/Button';

export function Navbar({ currentRoute, setCurrentRoute, user, onOpenNewProject }) {
  return (
    <header className="h-13 border-b border-dark-700 bg-dark-950/90 backdrop-blur px-5 flex items-center justify-between sticky top-0 z-40 select-none">
      {/* Brand & Nav items */}
      <div className="flex items-center gap-6">
        <button
          onClick={() => setCurrentRoute('landing')}
          className="flex items-center gap-2.5 focus:outline-none group"
        >
          <div className="h-7 w-7 rounded-lg bg-dark-850 border border-dark-700 flex items-center justify-center group-hover:border-dark-600 transition-colors">
            <Layers className="h-3.5 w-3.5 text-accent-blue" />
          </div>
          <div className="flex items-center">
            <span className="font-semibold text-slate-100 tracking-tight text-sm group-hover:text-white transition-colors">
              Threadline
            </span>
            <span className="ml-2 px-1.5 py-0.2 text-[10px] font-mono rounded bg-dark-850 border border-dark-700 text-slate-400">
              v1.0
            </span>
          </div>
        </button>

        <nav className="hidden md:flex items-center gap-1 border-l border-dark-800 pl-5">
          <button
            onClick={() => setCurrentRoute('dashboard')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors flex items-center gap-1.5 ${
              currentRoute === 'dashboard'
                ? 'bg-dark-850 text-slate-100 border border-dark-700'
                : 'text-slate-400 hover:text-slate-200 hover:bg-dark-900'
            }`}
          >
            <LayoutDashboard className="h-3.5 w-3.5 text-slate-400" />
            <span>Projects</span>
          </button>

          <button
            onClick={() => setCurrentRoute('editor')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors flex items-center gap-1.5 ${
              currentRoute === 'editor'
                ? 'bg-dark-850 text-slate-100 border border-dark-700'
                : 'text-slate-400 hover:text-slate-200 hover:bg-dark-900'
            }`}
          >
            <Compass className="h-3.5 w-3.5 text-accent-blue" />
            <span>Visualizer</span>
          </button>
        </nav>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2.5">
        {currentRoute !== 'editor' && (
          <Button
            size="sm"
            variant="primary"
            icon={Plus}
            onClick={onOpenNewProject}
          >
            New Architecture
          </Button>
        )}

        {user ? (
          <div className="flex items-center gap-2 pl-2 border-l border-dark-800">
            <div className="h-7 w-7 rounded-full bg-dark-850 border border-dark-700 flex items-center justify-center text-xs font-medium text-slate-300">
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
