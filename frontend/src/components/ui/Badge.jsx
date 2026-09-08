import React from 'react';

export function Badge({ children, variant = 'neutral', size = 'sm', className = '' }) {
  const variants = {
    neutral: 'bg-neutral-800 text-neutral-300 border-neutral-700',
    gpt: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
    brand: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
    critical: 'bg-red-500/20 text-red-300 border-red-500/40',
    warning: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    success: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
    info: 'bg-neutral-800 text-neutral-300 border-neutral-700',
  };

  const sizes = {
    xs: 'px-1.5 py-0.5 text-[10px]',
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-xs',
  };

  return (
    <span
      className={`inline-flex items-center gap-1 font-medium rounded-md border ${variants[variant] || variants.neutral} ${sizes[size] || sizes.sm} ${className}`}
    >
      {children}
    </span>
  );
}
