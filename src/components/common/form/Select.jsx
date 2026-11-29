import React, { forwardRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../../utils/cn';

/**
 * Accessible Select component with custom chevron and brand styling.
 */
const Select = forwardRef(function Select(
  {
    label,
    id,
    error,
    helperText,
    options = [],
    placeholder = 'Select an option',
    required = false,
    className = '',
    wrapperClassName = '',
    children,
    ...props
  },
  ref
) {
  const selectId = id || props.name;

  return (
    <div className={cn('w-full flex flex-col', wrapperClassName)}>
      {label && (
        <label
          htmlFor={selectId}
          className="block text-xs font-semibold uppercase tracking-wider text-ira-charcoal mb-2"
        >
          {label} {required && <span className="text-ira-gold">*</span>}
        </label>
      )}

      <div className="relative flex items-center">
        <select
          id={selectId}
          ref={ref}
          className={cn(
            'w-full appearance-none px-4 py-3 pr-10 rounded-lg border text-sm text-ira-charcoal bg-white transition-all duration-200 cursor-pointer',
            'focus:outline-none focus:border-ira-gold focus:ring-2 focus:ring-ira-gold/25',
            error
              ? 'border-red-500 focus:border-red-500 focus:ring-red-500/25'
              : 'border-ira-border-light hover:border-ira-grey-border',
            className
          )}
          aria-invalid={Boolean(error)}
          {...props}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.length > 0
            ? options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))
            : children}
        </select>

        <div className="absolute right-3.5 pointer-events-none text-ira-grey-warm">
          <ChevronDown className="w-4 h-4" />
        </div>
      </div>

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

export default Select;

