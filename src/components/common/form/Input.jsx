import React, { forwardRef } from 'react';
import { cn } from '../../../utils/cn';

/**
 * Accessible Input component adhering to IRA TECH design system.
 */
const Input = forwardRef(function Input(
  {
    label,
    id,
    error,
    helperText,
    icon: Icon,
    iconPosition = 'left',
    required = false,
    className = '',
    wrapperClassName = '',
    ...props
  },
  ref
) {
  const inputId = id || props.name;

  return (
    <div className={cn('w-full flex flex-col', wrapperClassName)}>
      {label && (
        <label
          htmlFor={inputId}
          className="block text-xs font-semibold uppercase tracking-wider text-ira-charcoal mb-2"
        >
          {label} {required && <span className="text-ira-gold">*</span>}
        </label>
      )}

      <div className="relative flex items-center">
        {Icon && iconPosition === 'left' && (
          <div className="absolute left-3.5 text-ira-grey-warm pointer-events-none">
            <Icon className="w-4 h-4" />
          </div>
        )}

        <input
          id={inputId}
          ref={ref}
          className={cn(
            'w-full px-4 py-3 rounded-lg border text-sm text-ira-charcoal bg-white transition-all duration-200 placeholder:text-ira-grey-light',
            'focus:outline-none focus:border-ira-gold focus:ring-2 focus:ring-ira-gold/25',
            Icon && iconPosition === 'left' ? 'pl-10' : '',
            Icon && iconPosition === 'right' ? 'pr-10' : '',
            error
              ? 'border-red-500 focus:border-red-500 focus:ring-red-500/25'
              : 'border-ira-border-light hover:border-ira-grey-border',
            className
          )}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined}
          {...props}
        />

        {Icon && iconPosition === 'right' && (
          <div className="absolute right-3.5 text-ira-grey-warm pointer-events-none">
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>

      {error && (
        <p id={`${inputId}-error`} className="text-xs text-red-600 mt-1.5 font-medium">
          {error}
        </p>
      )}

      {helperText && !error && (
        <p id={`${inputId}-helper`} className="text-xs text-ira-grey-warm mt-1.5">
          {helperText}
        </p>
      )}
    </div>
  );
});

export default Input;

