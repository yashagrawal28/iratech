import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { cn } from '../../utils/cn';

/**
 * Reusable official IRA TECH Button component.
 * Supports primary gold, secondary charcoal, outline, goldOutline, ghost, and dark surface variants.
 */
export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  loading = false,
  fullWidth = false,
  onClick,
  type = 'button',
  icon: Icon,
  iconPosition = 'right',
  ...props
}) {
  const baseStyles = 'inline-flex items-center justify-center font-medium font-sans rounded-lg transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ira-gold focus-visible:ring-offset-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none group';

  const variants = {
    primary: 'bg-ira-gold text-white hover:bg-ira-gold-dark shadow-sm hover:shadow-luxury-hover border border-ira-gold',
    secondary: 'bg-ira-charcoal text-white hover:bg-ira-charcoal-soft border border-ira-charcoal shadow-sm',
    outline: 'border border-ira-border-light text-ira-charcoal hover:border-ira-gold hover:text-ira-gold bg-transparent',
    goldOutline: 'border border-ira-gold text-ira-gold hover:bg-ira-gold hover:text-white bg-transparent',
    ghost: 'text-ira-charcoal hover:text-ira-gold hover:bg-ira-gold-tint bg-transparent',
    white: 'bg-white text-ira-charcoal hover:bg-ira-white-warm border border-white shadow-sm',
    darkOutline: 'border border-ira-border-dark text-white hover:border-ira-gold hover:text-ira-gold bg-transparent',
  };

  const sizes = {
    sm: 'text-xs px-3.5 py-1.5 gap-1.5 tracking-wide',
    md: 'text-sm px-5 py-2.5 gap-2 tracking-wide font-medium',
    lg: 'text-base px-6 py-3.5 gap-2.5 tracking-wide font-semibold',
  };

  const combinedClasses = cn(
    baseStyles,
    variants[variant] || variants.primary,
    sizes[size] || sizes.md,
    fullWidth ? 'w-full' : '',
    className
  );

  const content = (
    <>
      {loading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        <>
          {Icon && iconPosition === 'left' && (
            <Icon className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5 flex-shrink-0" />
          )}
          <span>{children}</span>
          {Icon && iconPosition === 'right' && (
            <Icon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 flex-shrink-0" />
          )}
        </>
      )}
    </>
  );

  const motionProps = {
    whileHover: disabled || loading ? undefined : { scale: 1.012 },
    whileTap: disabled || loading ? undefined : { scale: 0.985 },
    transition: { type: 'spring', stiffness: 450, damping: 25 },
  };

  if (to && !disabled) {
    return (
      <motion.div {...motionProps} className={fullWidth ? 'w-full' : 'inline-block'}>
        <Link to={to} className={combinedClasses} {...props}>
          {content}
        </Link>
      </motion.div>
    );
  }

  if (href && !disabled) {
    return (
      <motion.div {...motionProps} className={fullWidth ? 'w-full' : 'inline-block'}>
        <a href={href} className={combinedClasses} target="_blank" rel="noopener noreferrer" {...props}>
          {content}
        </a>
      </motion.div>
    );
  }

  return (
    <motion.button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={combinedClasses}
      {...motionProps}
      {...props}
    >
      {content}
    </motion.button>
  );
}
