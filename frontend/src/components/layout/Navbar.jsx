import React, { useState } from 'react';
import {
  Layers,
  Plus,
  LayoutDashboard,
  Compass,
  LogIn,
  LogOut,
  Menu,
  X,
  Sparkles,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';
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
      {/* Floating Architectural Island Dock */}
      <header className="fixed top-3.5 sm:top-5 inset-x-0 mx-auto max-w-6xl w-[calc(100%-1.75rem)] sm:w-[calc(100%-3rem)] h-16 sm:h-[68px] z-50 select-none">
        <div className="relative h-full w-full rounded-2xl sm:rounded-3xl bg-[#131313]/90 backdrop-blur-2xl border border-white/10 shadow-[0_12px_36px_rgba(0,0,0,0.6)] px-4 sm:px-6 flex items-center justify-between transition-all duration-200">
          {/* Subtle Top Specular Bevel */}
          <div className="absolute top-0 inset-x-6 h-[1px] bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none" />

          {/* Left: Brand Identity & Version Tag */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => { setCurrentRoute('landing'); setMobileMenuOpen(false); }}
              className="flex items-center gap-3 focus:outline-none group cursor-pointer bg-transparent border-none shadow-none"
            >
              <img
                src="/logo-icon.png"
                alt="Threadline"
                className="h-9 w-9 sm:h-10 sm:w-10 object-contain transition-transform duration-200 group-hover:scale-105"
              />
              <div className="flex flex-col text-left">
                <span className="font-semibold text-white text-base sm:text-lg tracking-tight group-hover:text-neutral-200 transition-colors leading-tight">
                  Threadline
                </span>
                <span className="hidden sm:block text-[10px] text-neutral-400 font-normal tracking-wide">
                  Distributed System Design
                </span>
              </div>
            </button>
          </div>

          {/* Center: Tactile Segmented Navigation Dock */}
          <nav className="hidden md:flex items-center gap-[2px] p-1 rounded-xl bg-black/40 border border-white/[0.08] shadow-inner">
            <button
              onClick={() => handleNavToProtected('dashboard')}
              className={`relative px-4 py-2 text-xs font-semibold rounded-lg transition-all flex items-center gap-2 cursor-pointer tactile-btn ${
                currentRoute === 'dashboard'
                  ? 'bg-neutral-800 text-white shadow-sm border border-white/10'
                  : 'text-neutral-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <LayoutDashboard className="h-3.5 w-3.5" />
              <span>Projects</span>
            </button>

            <button
              onClick={handleVisualizerClick}
              className={`relative px-4 py-2 text-xs font-semibold rounded-lg transition-all flex items-center gap-2 cursor-pointer tactile-btn ${
                currentRoute === 'editor'
                  ? 'bg-neutral-800 text-white shadow-sm border border-white/10'
                  : 'text-neutral-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <Compass className="h-3.5 w-3.5" />
              <span>Visualizer</span>
            </button>
          </nav>

          {/* Right: Actions & User Profile */}
          <div className="hidden md:flex items-center gap-3">
            {user && currentRoute !== 'editor' && (
              <button
                onClick={handleNewProjectClick}
                className="px-4 py-2 rounded-xl bg-white hover:bg-neutral-200 text-neutral-950 font-semibold text-xs flex items-center gap-1.5 transition-all shadow-sm primary-pill-btn cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
                <span>New Architecture</span>
              </button>
            )}

            {user ? (
              <div className="flex items-center gap-2 pl-2 border-l border-white/10">
                <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/[0.08] border border-white/10 transition-colors">
                  {user.avatar ? (
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="h-6 w-6 rounded-full object-cover border border-white/15"
                    />
                  ) : (
                    <div className="h-6 w-6 rounded-lg bg-neutral-800 border border-white/15 flex items-center justify-center text-[11px] font-bold text-white shadow-inner">
                      {user.name ? user.name[0].toUpperCase() : 'U'}
                    </div>
                  )}
                  <div className="flex flex-col text-left">
                    <span className="text-xs font-semibold text-white leading-tight">
                      {user.name || 'Architect'}
                    </span>
                    <span className="text-[10px] text-neutral-400 leading-none">
                      Workspace
                    </span>
                  </div>
                </div>

                <button
                  onClick={onLogout}
                  title="Sign Out"
                  className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer toolbar-action-btn"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentRoute('login')}
                  className="text-xs font-semibold text-neutral-300 hover:text-white hover:bg-white/5 px-3.5 py-2 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer tactile-btn"
                >
                  <LogIn className="h-3.5 w-3.5" />
                  <span>Sign In</span>
                </button>
                <Button
                  size="sm"
                  variant="primary"
                  onClick={() => setCurrentRoute('register')}
                  className="py-2 px-4 text-xs font-semibold rounded-xl shadow-sm primary-pill-btn"
                >
                  Get Started
                </Button>
              </div>
            )}
          </div>

          {/* Mobile Right: Avatar & Hamburger Toggle */}
          <div className="flex md:hidden items-center gap-2.5">
            {user && (
              <div className="flex items-center gap-1.5">
                {user.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="h-7 w-7 rounded-full object-cover border border-white/15"
                  />
                ) : (
                  <div className="h-7 w-7 rounded-lg bg-neutral-800 border border-white/15 flex items-center justify-center text-xs font-bold text-white">
                    {user.name ? user.name[0].toUpperCase() : 'U'}
                  </div>
                )}
              </div>
            )}
            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="p-2 rounded-xl text-neutral-300 hover:text-white hover:bg-white/10 transition-colors tactile-btn border border-white/5"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-Down Menu — Floating Island Design */}
        {mobileMenuOpen && (
          <div className="mt-2.5 w-full md:hidden bg-[#161616]/95 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl p-3 animate-in fade-in slide-in-from-top-2 duration-150">
            <nav className="flex flex-col gap-1.5">
              <button
                onClick={() => handleNavToProtected('dashboard')}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  currentRoute === 'dashboard'
                    ? 'bg-white/10 text-white border border-white/10'
                    : 'text-neutral-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <LayoutDashboard className="h-4 w-4" />
                <span>Projects</span>
              </button>

              <button
                onClick={handleVisualizerClick}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  currentRoute === 'editor'
                    ? 'bg-white/10 text-white border border-white/10'
                    : 'text-neutral-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <Compass className="h-4 w-4" />
                <span>Visualizer</span>
              </button>

              {user && currentRoute !== 'editor' && (
                <button
                  onClick={handleNewProjectClick}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-neutral-950 bg-white hover:bg-neutral-200 transition-all mt-1 shadow-sm"
                >
                  <Plus className="h-4 w-4 stroke-[2.5]" />
                  <span>New Architecture</span>
                </button>
              )}

              <div className="border-t border-white/10 mt-1.5 pt-2">
                {user ? (
                  <button
                    onClick={() => { onLogout(); setMobileMenuOpen(false); }}
                    className="flex items-center gap-3 px-4 py-2 rounded-xl text-xs font-medium text-neutral-400 hover:text-white hover:bg-white/5 transition-all w-full"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Sign Out</span>
                  </button>
                ) : (
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => { setCurrentRoute('login'); setMobileMenuOpen(false); }}
                      className="flex items-center gap-3 px-4 py-2 rounded-xl text-xs font-medium text-neutral-300 hover:text-white hover:bg-white/5 transition-all"
                    >
                      <LogIn className="h-4 w-4" />
                      <span>Sign In</span>
                    </button>
                    <Button
                      size="sm"
                      variant="primary"
                      onClick={() => { setCurrentRoute('register'); setMobileMenuOpen(false); }}
                      className="w-full py-2.5 rounded-xl"
                    >
                      Get Started Free
                    </Button>
                  </div>
                )}
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
