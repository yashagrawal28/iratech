import React, { forwardRef } from 'react';
import { cn } from '../../../utils/cn';

/**
 * Accessible Textarea component for IRA TECH inquiry and message flows.
 */
const Textarea = forwardRef(function Textarea(
  {
    label,
    id,
    error,
    helperText,
    required = false,
    rows = 4,
    className = '',
    wrapperClassName = '',
    ...props
  },
  ref
) {
  const textareaId = id || props.name;

  return (
    <div className={cn('w-full flex flex-col', wrapperClassName)}>
      {label && (
        <label
          htmlFor={textareaId}
          className="block text-xs font-semibold uppercase tracking-wider text-ira-charcoal mb-2"
        >
          {label} {required && <span className="text-ira-gold">*</span>}
        </label>
      )}

      <textarea
        id={textareaId}
        ref={ref}
        rows={rows}
        className={cn(
          'w-full px-4 py-3 rounded-lg border text-sm text-ira-charcoal bg-white transition-all duration-200 placeholder:text-ira-grey-light resize-y',
          'focus:outline-none focus:border-ira-gold focus:ring-2 focus:ring-ira-gold/25',
          error
            ? 'border-red-500 focus:border-red-500 focus:ring-red-500/25'
            : 'border-ira-border-light hover:border-ira-grey-border',
          className
        )}
        aria-invalid={Boolean(error)}
        {...props}
      />

      {error && (
        <p className="text-xs text-red-600 mt-1.5 font-medium">
          {error}
        </p>
      )}

      {helperText && !error && (
        <p className="text-xs text-ira-grey-warm mt-1.5">
          {helperText}
        </p>
      )}
    </div>
  );
});

export default Textarea;

