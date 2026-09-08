import React from 'react';
import { Layers, Plus, LayoutDashboard, Compass, LogIn } from 'lucide-react';
import { Button } from '../ui/Button';

export function Navbar({ currentRoute, setCurrentRoute, user, onOpenNewProject }) {
  return (
    <header className="h-12 border-b border-chatgpt-border bg-chatgpt-black px-4 flex items-center justify-between sticky top-0 z-40 select-none">
      {/* Brand & Nav items */}
      <div className="flex items-center gap-5">
        <button
          onClick={() => setCurrentRoute('landing')}
          className="flex items-center gap-2 focus:outline-none group"
        >
          <div className="h-7 w-7 rounded-lg bg-white/10 flex items-center justify-center text-white">
            <Layers className="h-4 w-4" />
          </div>
          <div className="flex items-center">
            <span className="font-semibold text-white text-sm tracking-tight">
              Threadline
            </span>
            <span className="ml-2 text-xs text-neutral-500 font-normal">
              v1.0
            </span>
          </div>
        </button>

        <nav className="hidden md:flex items-center gap-1 border-l border-white/10 pl-4">
          <button
            onClick={() => setCurrentRoute('dashboard')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors flex items-center gap-1.5 ${
              currentRoute === 'dashboard'
                ? 'bg-white/10 text-white'
                : 'text-neutral-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <LayoutDashboard className="h-3.5 w-3.5" />
            <span>Projects</span>
          </button>

          <button
            onClick={() => setCurrentRoute('editor')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors flex items-center gap-1.5 ${
              currentRoute === 'editor'
                ? 'bg-white/10 text-white'
                : 'text-neutral-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Compass className="h-3.5 w-3.5" />
            <span>Visualizer</span>
          </button>
        </nav>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        {currentRoute !== 'editor' && (
          <Button
            size="sm"
            variant="gpt"
            icon={Plus}
            onClick={onOpenNewProject}
          >
            New Architecture
          </Button>
        )}

        {user ? (
          <div className="flex items-center gap-2 pl-2 border-l border-white/[0.08]">
            <div className="h-6 w-6 rounded-full bg-chatgpt-card border border-white/10 flex items-center justify-center text-[11px] font-medium text-white">
              {user.name ? user.name[0].toUpperCase() : 'U'}
            </div>
            <span className="text-xs text-chatgpt-muted hidden sm:inline-block">
              {user.name || 'Architect'}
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
