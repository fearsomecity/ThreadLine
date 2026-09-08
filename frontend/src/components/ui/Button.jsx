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
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-150 focus:outline-none disabled:opacity-40 disabled:cursor-not-allowed select-none rounded-lg';

  const variants = {
    primary: 'bg-[#e11d48] hover:bg-[#be123c] text-white shadow-sm active:scale-[0.98]',
    gpt: 'bg-[#e11d48] hover:bg-[#be123c] text-white shadow-sm active:scale-[0.98]',
    accent: 'bg-[#e11d48] hover:bg-[#be123c] text-white shadow-sm active:scale-[0.98]',
    secondary: 'bg-neutral-900 hover:bg-neutral-800 text-neutral-200 border border-neutral-800 active:scale-[0.98]',
    ghost: 'bg-transparent hover:bg-neutral-800 text-neutral-400 hover:text-white',
    danger: 'bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 active:scale-[0.98]',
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
