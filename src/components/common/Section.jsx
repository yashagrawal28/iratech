import React from 'react';
import Container from './Container';
import { cn } from '../../utils/cn';

/**
 * Standardized Section component that encapsulates brand padding, background tokens, and optional container framing.
 */
export default function Section({
  children,
  className = '',
  id,
  theme = 'warm', // 'warm', 'pure', 'dark', 'charcoal-soft'
  spacing = 'default', // 'default', 'sm', 'lg', 'none'
  containerSize = 'default', // 'default', 'narrow', 'wide', 'full'
  withContainer = true,
  ...props
}) {
  const themes = {
    warm: 'bg-ira-white-warm text-ira-charcoal',
    pure: 'bg-white text-ira-charcoal border-y border-ira-border-light',
    dark: 'bg-ira-charcoal text-white',
    darkSoft: 'bg-ira-charcoal-soft text-white',
  };

  const spacings = {
    default: 'py-16 sm:py-20 md:py-24 lg:py-28',
    sm: 'py-10 sm:py-12 md:py-16',
    lg: 'py-20 sm:py-28 md:py-36',
    none: '',
  };

  const sectionClasses = cn(
    'relative w-full',
    themes[theme] || themes.warm,
    spacings[spacing],
    className
  );

  return (
    <section id={id} className={sectionClasses} {...props}>
      {withContainer ? (
        <Container size={containerSize}>
          {children}
        </Container>
      ) : (
        children
      )}
    </section>
  );
}

