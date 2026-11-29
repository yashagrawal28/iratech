import React from 'react';
import { cn } from '../../utils/cn';

/**
 * Pill badge for categories, status indicators, and section overlines.
 */
export default function Badge({
  children,
  variant = 'gold',
  size = 'md',
  className = '',
  icon: Icon,
  ...props
}) {
  const variants = {
    gold: 'bg-ira-gold/10 text-ira-gold border-ira-gold/25',
    charcoal: 'bg-ira-charcoal/5 text-ira-charcoal border-ira-border-light',
    neutral: 'bg-white text-ira-grey-warm border-ira-border-light',
  };

  const sizes = {
    sm: 'text-[10px] px-2.5 py-0.5 tracking-wider',
    md: 'text-xs px-3 py-1 tracking-wider',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 font-semibold uppercase rounded-full border transition-colors',
        variants[variant] || variants.gold,
        sizes[size] || sizes.md,
        className
      )}
      {...props}
    >
      {Icon && <Icon className="w-3 h-3" />}
      <span>{children}</span>
    </span>
  );
}

