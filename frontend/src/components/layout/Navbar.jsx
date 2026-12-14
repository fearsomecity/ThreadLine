import React, { useState, useEffect, useRef } from 'react';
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
  ChevronDown,
  ShieldCheck,
  Copy,
  Check,
  Mail,
  Fingerprint,
  Calendar,
} from 'lucide-react';
import { Button } from '../ui/Button';

function ProfilePopover({ user, userId, copiedId, onCopyId, formattedJoinedDate, onSignOut, className = 'w-80' }) {
  return (
    <div
      role="dialog"
      aria-label="Account information"
      className={`absolute right-0 top-[calc(100%+12px)] ${className} rounded-2xl bg-[#141418]/95 backdrop-blur-xl border border-white/12 shadow-[0_20px_50px_rgba(0,0,0,0.65)] p-4 z-50`}
    >
      <div className="flex items-center gap-3 pb-3.5 border-b border-white/10">
        {user.avatar ? (
          <img
            src={user.avatar}
            alt={user.name}
            className="h-11 w-11 rounded-full object-cover border border-white/15 shrink-0"
          />
        ) : (
          <div className="h-11 w-11 rounded-xl bg-neutral-800 border border-white/15 flex items-center justify-center text-sm font-bold text-white shrink-0">
            {user.name ? user.name[0].toUpperCase() : 'U'}
          </div>
        )}
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-white truncate">
            {user.name || 'Architect'}
          </p>
          <p className="text-[11px] text-neutral-400 truncate">
            {user.email || 'Threadline Workspace'}
          </p>
        </div>
      </div>

      <div className="py-3 space-y-2.5 text-xs">
        <div className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl bg-white/[0.04] border border-white/[0.07]">
          <div className="flex items-center gap-2 min-w-0">
            <Fingerprint className="h-3.5 w-3.5 text-neutral-400 shrink-0" />
            <div className="min-w-0">
              <div className="text-[10px] uppercase tracking-wider text-neutral-500">
                User ID
              </div>
              <div className="font-mono text-[11px] text-neutral-200 truncate">
                {userId || 'Unavailable'}
              </div>
            </div>
          </div>
          {userId && (
            <button
              type="button"
              onClick={onCopyId}
              title="Copy User ID"
              className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
            >
              {copiedId ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
            </button>
          )}
        </div>

        {user.email && (
          <div className="flex items-center gap-2 px-2.5 py-2 rounded-xl bg-white/[0.04] border border-white/[0.07]">
            <Mail className="h-3.5 w-3.5 text-neutral-400 shrink-0" />
            <div className="min-w-0">
              <div className="text-[10px] uppercase tracking-wider text-neutral-500">
                Email
              </div>
              <div className="text-[11px] text-neutral-200 truncate">
                {user.email}
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2 px-2.5 py-2 rounded-xl bg-white/[0.04] border border-white/[0.07]">
            <ShieldCheck className="h-3.5 w-3.5 text-neutral-400 shrink-0" />
            <div className="min-w-0">
              <div className="text-[10px] uppercase tracking-wider text-neutral-500">
                Auth
              </div>
              <div className="text-[11px] text-neutral-200 capitalize truncate">
                {user.provider || 'Email'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 px-2.5 py-2 rounded-xl bg-white/[0.04] border border-white/[0.07]">
            <Calendar className="h-3.5 w-3.5 text-neutral-400 shrink-0" />
            <div className="min-w-0">
              <div className="text-[10px] uppercase tracking-wider text-neutral-500">
                Joined
              </div>
              <div className="text-[11px] text-neutral-200 truncate">
                {formattedJoinedDate || 'Active'}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-2.5 border-t border-white/10 flex items-center justify-between">
        <span className="text-[11px] text-neutral-400">
          Personal Workspace
        </span>
        <button
          type="button"
          onClick={onSignOut}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-neutral-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
}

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
  const [profileOpen, setProfileOpen] = useState(false);
  const [copiedId, setCopiedId] = useState(false);
  const profileContainerRef = useRef(null);
  const mobileProfileRef = useRef(null);

  const userId = user?.id || user?._id || '';

  useEffect(() => {
    if (!profileOpen) return undefined;

    const handlePointerDown = (event) => {
      const inDesktop = profileContainerRef.current?.contains(event.target);
      const inMobile = mobileProfileRef.current?.contains(event.target);
      if (!inDesktop && !inMobile) {
        setProfileOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setProfileOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [profileOpen]);

  const handleCopyId = async () => {
    if (!userId) return;
    try {
      await navigator.clipboard.writeText(String(userId));
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const formattedJoinedDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : null;

  const handleNavToProtected = (route) => {
    setMobileMenuOpen(false);
    setProfileOpen(false);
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
    setProfileOpen(false);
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
    setProfileOpen(false);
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
        <div className="relative h-full w-full rounded-2xl sm:rounded-3xl bg-[#121212]/65 backdrop-blur-xl border border-white/10 shadow-[0_12px_36px_rgba(0,0,0,0.45)] px-4 sm:px-6 flex items-center justify-between transition-all duration-200">
          {/* Subtle Top Specular Bevel */}
          <div className="absolute top-0 inset-x-6 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />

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
              <div className="relative flex items-center gap-2 pl-2 border-l border-white/10" ref={profileContainerRef}>
                <button
                  type="button"
                  onClick={() => setProfileOpen((prev) => !prev)}
                  aria-expanded={profileOpen}
                  aria-haspopup="dialog"
                  title="View account info"
                  className={`flex items-center gap-2.5 px-3 py-1.5 rounded-xl border transition-colors cursor-pointer ${
                    profileOpen
                      ? 'bg-white/10 border-white/20'
                      : 'bg-white/5 hover:bg-white/[0.08] border-white/10'
                  }`}
                >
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
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-neutral-400 transition-transform duration-150 ${
                      profileOpen ? 'rotate-180 text-white' : ''
                    }`}
                  />
                </button>

                <button
                  onClick={() => {
                    setProfileOpen(false);
                    onLogout();
                  }}
                  title="Sign Out"
                  className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer toolbar-action-btn"
                >
                  <LogOut className="h-4 w-4" />
                </button>

                {profileOpen && (
                  <ProfilePopover
                    user={user}
                    userId={userId}
                    copiedId={copiedId}
                    onCopyId={handleCopyId}
                    formattedJoinedDate={formattedJoinedDate}
                    onSignOut={() => {
                      setProfileOpen(false);
                      onLogout();
                    }}
                  />
                )}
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
          <div className="relative flex md:hidden items-center gap-2.5" ref={mobileProfileRef}>
            {user && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setProfileOpen((prev) => !prev);
                }}
                aria-expanded={profileOpen}
                aria-label="View account info"
                className="flex items-center gap-1.5 rounded-full cursor-pointer"
              >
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
              </button>
            )}
            <button
              onClick={() => {
                setProfileOpen(false);
                setMobileMenuOpen((prev) => !prev);
              }}
              className="p-2 rounded-xl text-neutral-300 hover:text-white hover:bg-white/10 transition-colors tactile-btn border border-white/5"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            {user && profileOpen && (
              <ProfilePopover
                user={user}
                userId={userId}
                copiedId={copiedId}
                onCopyId={handleCopyId}
                formattedJoinedDate={formattedJoinedDate}
                onSignOut={() => {
                  setProfileOpen(false);
                  onLogout();
                }}
                className="w-72"
              />
            )}
          </div>
        </div>

        {/* Mobile Slide-Down Menu — Floating Island Design */}
        {mobileMenuOpen && (
          <div className="mt-2.5 w-full md:hidden bg-[#161616]/75 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-3 animate-in fade-in slide-in-from-top-2 duration-150">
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
