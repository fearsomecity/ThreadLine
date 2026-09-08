import React from 'react';

export function Badge({ children, variant = 'neutral', size = 'sm', className = '' }) {
  const variants = {
    neutral: 'bg-dark-800 text-slate-300 border-dark-700',
    brand: 'bg-brand-500/10 text-brand-400 border-brand-500/30',
    critical: 'bg-accent-rose/10 text-accent-rose border-accent-rose/30',
    warning: 'bg-accent-amber/10 text-accent-amber border-accent-amber/30',
    success: 'bg-accent-emerald/10 text-accent-emerald border-accent-emerald/30',
    info: 'bg-accent-cyan/10 text-accent-cyan border-accent-cyan/30',
  };

  const sizes = {
    xs: 'px-1.5 py-0.5 text-[10px]',
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-xs',
  };

  return (
    <span
      className={`inline-flex items-center gap-1 font-mono font-medium rounded border ${variants[variant] || variants.neutral} ${sizes[size] || sizes.sm} ${className}`}
    >
      {children}
    </span>
  );
}
