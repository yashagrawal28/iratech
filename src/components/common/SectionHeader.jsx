import React from 'react';
import Badge from './Badge';
import { cn } from '../../utils/cn';

/**
 * Standardized Section Heading Component for IRA TECH.
 * Features Manrope headings, Inter subtext, and pill badge overlines.
 */
export default function SectionHeader({
  badge,
  badgeIcon,
  title,
  subtitle,
  align = 'center',
  theme = 'light', // 'light' or 'dark'
  divider = false,
  className = '',
  maxWidth = 'max-w-3xl',
}) {
  const alignments = {
    center: 'text-center mx-auto items-center',
    left: 'text-left items-start',
    right: 'text-right items-end ml-auto',
  };

  const isDark = theme === 'dark';

  return (
    <div className={cn('flex flex-col mb-12 sm:mb-14 md:mb-16', alignments[align], maxWidth, className)}>
      {badge && (
        <div className="mb-4">
          <Badge
            variant={isDark ? 'gold' : 'gold'}
            icon={badgeIcon}
          >
            {badge}
          </Badge>
        </div>
      )}

      <h2
        className={cn(
          'text-2xl sm:text-3xl md:text-4xl lg:text-section-2 font-bold font-heading tracking-tight mb-4',
          isDark ? 'text-white' : 'text-ira-charcoal'
        )}
      >
        {title}
      </h2>

      {divider && (
        <div className={cn('h-0.5 w-12 bg-ira-gold rounded-full mb-4', align === 'center' ? 'mx-auto' : '')} />
      )}

      {subtitle && (
        <p
          className={cn(
            'text-base md:text-body-lead leading-relaxed',
            isDark ? 'text-ira-grey-light' : 'text-ira-grey-warm'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
