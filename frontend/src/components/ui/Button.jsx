import React from 'react';

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  icon: Icon,
  disabled = false,
  loading = false,
  onClick,
  type = 'button',
  ...props
}) {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#101114] disabled:opacity-40 disabled:cursor-not-allowed select-none rounded-lg';

  const variants = {
    primary: 'bg-white text-neutral-950 font-semibold primary-pill-btn shadow-sm',
    gpt: 'bg-white text-neutral-950 font-semibold primary-pill-btn shadow-sm',
    accent: 'bg-white text-neutral-950 font-semibold primary-pill-btn shadow-sm',
    secondary: 'bg-neutral-900 text-neutral-200 border border-neutral-800 hover:border-neutral-600 tactile-btn',
    ghost: 'bg-transparent text-neutral-400 hover:text-white toolbar-action-btn',
    danger: 'relative overflow-hidden bg-gradient-to-b from-red-500/35 via-red-600/25 to-red-700/35 hover:from-red-500/45 hover:via-red-600/35 hover:to-red-700/45 text-red-50 font-semibold backdrop-blur-md border border-red-400/35 hover:border-red-300/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_6px_20px_rgba(239,68,68,0.28)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_8px_24px_rgba(239,68,68,0.42)] active:scale-[0.98] transition-all',
  };

  const sizes = {
    xs: 'px-2.5 py-1 text-xs gap-1',
    sm: 'px-3 py-1.5 text-xs gap-1.5',
    md: 'px-4 py-2 text-xs gap-2',
    lg: 'px-5 py-2.5 text-sm gap-2.5',
    icon: 'p-1.5 text-xs',
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
      {...props}
    >
      {loading ? (
        <span className="h-3.5 w-3.5 rounded-full border-2 border-current border-t-transparent animate-spin shrink-0" />
      ) : (
        Icon && <Icon className="h-3.5 w-3.5 shrink-0" />
      )}
      {children}
    </button>
  );
}
