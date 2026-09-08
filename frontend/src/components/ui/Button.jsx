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
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-150 focus:outline-none focus:ring-1 focus:ring-slate-500 disabled:opacity-40 disabled:cursor-not-allowed select-none rounded-md';

  const variants = {
    primary: 'bg-dark-800 hover:bg-dark-700 text-slate-100 border border-dark-600 active:scale-[0.99]',
    accent: 'bg-accent-blue/90 hover:bg-accent-blue text-white active:scale-[0.99]',
    secondary: 'bg-dark-900 hover:bg-dark-850 text-slate-300 border border-dark-700 active:scale-[0.99]',
    ghost: 'bg-transparent hover:bg-dark-850 text-slate-400 hover:text-slate-200',
    danger: 'bg-dark-900 hover:bg-dark-850 text-accent-rose border border-dark-700 hover:border-accent-rose/50 active:scale-[0.99]',
  };

  const sizes = {
    xs: 'px-2 py-1 text-xs gap-1',
    sm: 'px-2.5 py-1.5 text-xs gap-1.5',
    md: 'px-3.5 py-1.5 text-xs gap-2',
    lg: 'px-4 py-2 text-sm gap-2',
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
