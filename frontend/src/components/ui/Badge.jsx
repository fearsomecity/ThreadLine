import React from 'react';

export function Badge({ children, variant = 'neutral', size = 'sm', className = '' }) {
  const variants = {
    neutral: 'bg-white/[0.06] text-chatgpt-muted border-white/[0.08]',
    gpt: 'bg-chatgpt-green/15 text-chatgpt-green border-chatgpt-green/30',
    brand: 'bg-chatgpt-green/15 text-chatgpt-green border-chatgpt-green/30',
    critical: 'bg-red-400/10 text-red-300 border-red-400/25',
    warning: 'bg-amber-400/10 text-amber-300 border-amber-400/25',
    success: 'bg-chatgpt-green/15 text-chatgpt-green border-chatgpt-green/30',
    info: 'bg-white/[0.08] text-chatgpt-text border-white/[0.1]',
  };

  const sizes = {
    xs: 'px-1.5 py-0.2 text-[9px]',
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-xs',
  };

  return (
    <span
      className={`inline-flex items-center gap-1 font-mono rounded-full border ${variants[variant] || variants.neutral} ${sizes[size] || sizes.sm} ${className}`}
    >
      {children}
    </span>
  );
}
