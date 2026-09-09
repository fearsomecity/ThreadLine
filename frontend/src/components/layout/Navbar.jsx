import React from 'react';
import { Layers, Plus, LayoutDashboard, Compass, LogIn, LogOut } from 'lucide-react';
import { Button } from '../ui/Button';

export function Navbar({
  currentRoute,
  setCurrentRoute,
  user,
  onLogout,
  onOpenNewProject,
  onOpenVisualizer,
  onRequireAuth,
}) {
  const handleNavToProtected = (route) => {
    if (!user) {
      if (onRequireAuth) {
        onRequireAuth('Please sign in to your account to access this area.');
      } else {
        setCurrentRoute('login');
      }
      return;
    }
    setCurrentRoute(route);
  };

  const handleNewProjectClick = () => {
    if (!user) {
      if (onRequireAuth) {
        onRequireAuth('Please sign in to create and save architecture diagrams.');
      } else {
        setCurrentRoute('login');
      }
      return;
    }
    onOpenNewProject();
  };

  return (
    <header className="fixed top-0 inset-x-0 h-14 w-full border-b border-white/10 bg-[#0d0d0d]/40 backdrop-blur-xl backdrop-saturate-180 px-4 sm:px-6 flex items-center justify-between z-50 select-none transition-colors">
      {/* Brand & Nav items */}
      <div className="flex items-center gap-4 sm:gap-5">
        <button
          onClick={() => setCurrentRoute('landing')}
          className="flex items-center gap-2.5 focus:outline-none group cursor-pointer"
        >
          <img
            src="/logo-icon.png"
            alt="Threadline"
            className="h-10 w-10 object-contain transition-transform group-hover:scale-105 filter drop-shadow-[0_2px_10px_rgba(255,255,255,0.15)]"
          />
          <span className="font-semibold text-white text-lg tracking-tight group-hover:text-neutral-200 transition-colors">
            Threadline
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-1 border-l border-white/10 pl-4">
          <button
            onClick={() => handleNavToProtected('dashboard')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-all flex items-center gap-2 cursor-pointer ${
              currentRoute === 'dashboard'
                ? 'bg-white/10 text-white border border-white/10 shadow-sm'
                : 'text-neutral-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <LayoutDashboard className="h-4 w-4" />
            <span>Projects</span>
          </button>

          <button
            onClick={onOpenVisualizer || (() => handleNavToProtected('editor'))}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-all flex items-center gap-2 cursor-pointer ${
              currentRoute === 'editor'
                ? 'bg-white/10 text-white border border-white/10 shadow-sm'
                : 'text-neutral-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Compass className="h-4 w-4" />
            <span>Visualizer</span>
          </button>
        </nav>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        {user && currentRoute !== 'editor' && (
          <Button
            size="sm"
            variant="gpt"
            icon={Plus}
            onClick={handleNewProjectClick}
            className="rounded-md !bg-white !text-neutral-950 hover:!bg-neutral-200 shadow-sm text-sm py-1.5 px-4"
          >
            New Architecture
          </Button>
        )}

        {user ? (
          <div className="flex items-center gap-2.5 pl-3 border-l border-white/10">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-white/5 border border-white/10">
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="h-6 w-6 rounded-full object-cover border border-white/15"
                />
              ) : (
                <div className="h-6 w-6 rounded bg-neutral-800 border border-white/15 flex items-center justify-center text-xs font-medium text-white">
                  {user.name ? user.name[0].toUpperCase() : 'U'}
                </div>
              )}
              <div className="hidden sm:flex flex-col text-left pr-1">
                <span className="text-sm font-medium text-white leading-tight">
                  {user.name || 'Architect'}
                </span>
              </div>
            </div>

            <button
              onClick={onLogout}
              title="Sign Out"
              className="p-2 rounded-md text-neutral-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentRoute('login')}
              className="text-sm font-medium text-neutral-300 hover:text-white hover:bg-white/5 px-4 py-2 rounded-md transition-colors flex items-center gap-2 cursor-pointer"
            >
              <LogIn className="h-4 w-4" />
              <span>Sign In</span>
            </button>
            <button
              onClick={() => setCurrentRoute('register')}
              className="text-sm font-semibold bg-white text-neutral-950 hover:bg-neutral-200 px-4 py-2 rounded-md shadow-sm transition-all cursor-pointer"
            >
              Get Started
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
