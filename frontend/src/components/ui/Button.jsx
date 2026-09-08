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
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-brand-500/50 disabled:opacity-50 disabled:cursor-not-allowed select-none rounded-lg';

  const variants = {
    primary: 'bg-brand-600 hover:bg-brand-500 text-white shadow-glow hover:shadow-brand-500/30 border border-brand-500/30 active:scale-[0.98]',
    secondary: 'bg-dark-850 hover:bg-dark-800 text-slate-200 border border-dark-700 hover:border-dark-600 active:scale-[0.98]',
    ghost: 'bg-transparent hover:bg-dark-800 text-slate-300 hover:text-white',
    danger: 'bg-accent-rose/15 hover:bg-accent-rose/25 text-accent-rose border border-accent-rose/30 active:scale-[0.98]',
    accent: 'bg-gradient-to-r from-brand-600 to-accent-cyan text-white shadow-glow-cyan hover:opacity-95 active:scale-[0.98]',
  };

  const sizes = {
    xs: 'px-2 py-1 text-xs gap-1',
    sm: 'px-2.5 py-1.5 text-xs gap-1.5',
    md: 'px-4 py-2 text-sm gap-2',
    lg: 'px-5 py-2.5 text-base gap-2.5',
    icon: 'p-2 text-sm',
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
        <span className="h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin shrink-0" />
      ) : (
        Icon && <Icon className="h-4 w-4 shrink-0" />
      )}
      {children}
    </button>
  );
}
