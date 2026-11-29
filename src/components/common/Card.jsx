import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

/**
 * Luxury minimal card with subtle border and elevation.
 */
export default function Card({
  children,
  className = '',
  hoverEffect = true,
  variant = 'default',
  ...props
}) {
  const variants = {
    default: 'bg-white border-ira-border-light text-ira-charcoal',
    warm: 'bg-ira-white-warm border-ira-border-light text-ira-charcoal',
    dark: 'bg-ira-charcoal text-white border-ira-border-dark',
  };

  const Component = hoverEffect ? motion.div : 'div';
  const motionProps = hoverEffect
    ? {
        whileHover: { y: -4 },
        transition: { duration: 0.2, ease: 'easeOut' },
      }
    : {};

  return (
    <Component
      className={cn(
        'rounded-luxury border p-6 md:p-8 transition-shadow duration-300',
        variants[variant] || variants.default,
        hoverEffect ? 'hover:shadow-luxury-hover hover:border-ira-gold/40' : 'shadow-luxury',
        className
      )}
      {...motionProps}
      {...props}
    >
      {children}
    </Component>
  );
}

