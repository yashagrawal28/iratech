import React from 'react';
import { cn } from '../../utils/cn';

/**
 * Global responsive container system.
 * Enforces standardized gutters and max-widths across all screen sizes.
 */
export default function Container({
  children,
  className = '',
  size = 'default',
  as: Component = 'div',
  ...props
}) {
  const sizeStyles = {
    default: 'max-w-7xl',
    narrow: 'max-w-5xl',
    wide: 'max-w-8xl',
    full: 'max-w-full',
  };

  return (
    <Component
      className={cn(
        'mx-auto w-full px-4 sm:px-6 md:px-8 lg:px-12',
        sizeStyles[size] || sizeStyles.default,
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

