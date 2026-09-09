import React, { useState } from 'react';
import { Layers, Plus, LayoutDashboard, Compass, LogIn, LogOut, Menu, X } from 'lucide-react';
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavToProtected = (route) => {
    setMobileMenuOpen(false);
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
    setMobileMenuOpen(false);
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

  const handleVisualizerClick = () => {
    setMobileMenuOpen(false);
    if (onOpenVisualizer) {
      onOpenVisualizer();
    } else {
      handleNavToProtected('editor');
    }
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 h-14 w-full border-b border-white/10 bg-[#0d0d0d]/40 backdrop-blur-xl backdrop-saturate-180 px-4 sm:px-6 flex items-center justify-between z-50 select-none transition-colors">
        {/* Brand & Nav items */}
        <div className="flex items-center gap-4 sm:gap-5">
          <button
            onClick={() => { setCurrentRoute('landing'); setMobileMenuOpen(false); }}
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

          {/* Desktop Nav */}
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
              onClick={handleVisualizerClick}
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

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-2">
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

        {/* Mobile: Right side — user avatar + hamburger */}
        <div className="flex md:hidden items-center gap-2">
          {user && (
            <div className="flex items-center gap-1.5">
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="h-7 w-7 rounded-full object-cover border border-white/15"
                />
              ) : (
                <div className="h-7 w-7 rounded-full bg-neutral-800 border border-white/15 flex items-center justify-center text-xs font-medium text-white">
                  {user.name ? user.name[0].toUpperCase() : 'U'}
                </div>
              )}
            </div>
          )}
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="p-2 rounded-md text-neutral-300 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Slide-Down Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-x-0 top-14 z-40 md:hidden bg-[#0d0d0d]/95 backdrop-blur-xl border-b border-white/10 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col p-4 gap-1">
            <button
              onClick={() => handleNavToProtected('dashboard')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                currentRoute === 'dashboard'
                  ? 'bg-white/10 text-white'
                  : 'text-neutral-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <LayoutDashboard className="h-4 w-4" />
              Projects
            </button>

            <button
              onClick={handleVisualizerClick}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                currentRoute === 'editor'
                  ? 'bg-white/10 text-white'
                  : 'text-neutral-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <Compass className="h-4 w-4" />
              Visualizer
            </button>

            {user && currentRoute !== 'editor' && (
              <button
                onClick={handleNewProjectClick}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-white bg-white/10 hover:bg-white/15 transition-all mt-1"
              >
                <Plus className="h-4 w-4" />
                New Architecture
              </button>
            )}

            <div className="border-t border-white/10 mt-2 pt-2">
              {user ? (
                <button
                  onClick={() => { onLogout(); setMobileMenuOpen(false); }}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-neutral-400 hover:text-white hover:bg-white/5 transition-all w-full"
                >
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </button>
              ) : (
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => { setCurrentRoute('login'); setMobileMenuOpen(false); }}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-neutral-300 hover:text-white hover:bg-white/5 transition-all"
                  >
                    <LogIn className="h-4 w-4" />
                    Sign In
                  </button>
                  <button
                    onClick={() => { setCurrentRoute('register'); setMobileMenuOpen(false); }}
                    className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold bg-white text-neutral-950 hover:bg-neutral-200 transition-all"
                  >
                    Get Started Free
                  </button>
                </div>
              )}
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
