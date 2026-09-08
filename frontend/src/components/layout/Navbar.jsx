import React from 'react';
import { Layers, Plus, LayoutDashboard, Compass, LogIn } from 'lucide-react';
import { Button } from '../ui/Button';

export function Navbar({ currentRoute, setCurrentRoute, user, onOpenNewProject }) {
  return (
    <header className="h-12 border-b border-chatgpt-border bg-chatgpt-sidebar px-4 flex items-center justify-between sticky top-0 z-40 select-none">
      {/* Brand & Nav items */}
      <div className="flex items-center gap-5">
        <button
          onClick={() => setCurrentRoute('landing')}
          className="flex items-center gap-2 focus:outline-none group"
        >
          <div className="h-7 w-7 rounded-lg bg-chatgpt-card border border-chatgpt-border flex items-center justify-center text-chatgpt-text group-hover:border-white/30 transition-colors">
            <Layers className="h-3.5 w-3.5" />
          </div>
          <div className="flex items-center">
            <span className="font-medium text-chatgpt-text text-xs tracking-tight group-hover:text-white transition-colors">
              Threadline
            </span>
            <span className="ml-2 px-1.5 py-0.2 text-[9px] font-mono rounded-full bg-white/[0.06] border border-white/[0.08] text-chatgpt-muted">
              v1.0
            </span>
          </div>
        </button>

        <nav className="hidden md:flex items-center gap-1 border-l border-white/[0.08] pl-4">
          <button
            onClick={() => setCurrentRoute('dashboard')}
            className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-colors flex items-center gap-1.5 ${
              currentRoute === 'dashboard'
                ? 'bg-chatgpt-card text-white border border-white/10'
                : 'text-chatgpt-muted hover:text-white hover:bg-chatgpt-card'
            }`}
          >
            <LayoutDashboard className="h-3.5 w-3.5 text-chatgpt-muted" />
            <span>Projects</span>
          </button>

          <button
            onClick={() => setCurrentRoute('editor')}
            className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-colors flex items-center gap-1.5 ${
              currentRoute === 'editor'
                ? 'bg-chatgpt-card text-white border border-white/10'
                : 'text-chatgpt-muted hover:text-white hover:bg-chatgpt-card'
            }`}
          >
            <Compass className="h-3.5 w-3.5 text-chatgpt-text" />
            <span>Visualizer</span>
          </button>
        </nav>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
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
