import React from 'react';

export function Badge({ children, variant = 'neutral', size = 'sm', className = '' }) {
  const variants = {
    neutral: 'bg-dark-850 text-slate-400 border-dark-700',
    brand: 'bg-dark-850 text-accent-blue border-dark-700',
    critical: 'bg-accent-rose/10 text-accent-rose border-accent-rose/25',
    warning: 'bg-accent-amber/10 text-accent-amber border-accent-amber/25',
    success: 'bg-accent-emerald/10 text-accent-emerald border-accent-emerald/25',
    info: 'bg-accent-sky/10 text-accent-sky border-accent-sky/25',
  };

  const sizes = {
    xs: 'px-1.5 py-0.2 text-[10px]',
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-xs',
  };

  return (
    <span
      className={`inline-flex items-center gap-1 font-mono rounded border ${variants[variant] || variants.neutral} ${sizes[size] || sizes.sm} ${className}`}
    >
      {children}
    </span>
  );
}
