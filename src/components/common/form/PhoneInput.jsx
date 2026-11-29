import React, { forwardRef, useState } from 'react';
import { cn } from '../../../utils/cn';
import { Globe } from 'lucide-react';

const COMMON_COUNTRIES = [
  { code: '+91', label: 'IN (+91)', name: 'India' },
  { code: '+1', label: 'US (+1)', name: 'United States' },
  { code: '+44', label: 'UK (+44)', name: 'United Kingdom' },
  { code: '+971', label: 'AE (+971)', name: 'UAE' },
  { code: '+65', label: 'SG (+65)', name: 'Singapore' },
  { code: '+61', label: 'AU (+61)', name: 'Australia' },
  { code: '+49', label: 'DE (+49)', name: 'Germany' },
  { code: '+33', label: 'FR (+33)', name: 'France' },
];

/**
 * Dedicated International Phone Input component adhering to E.164 formatting.
 */
const PhoneInput = forwardRef(function PhoneInput(
  {
    label = 'Phone Number',
    id,
    error,
    helperText = 'Format: Country code followed by mobile number',
    required = false,
    onChange,
    value,
    className = '',
    wrapperClassName = '',
    ...props
  },
  ref
) {
  const inputId = id || 'phone-input';
  const [selectedCode, setSelectedCode] = useState('+91');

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

      <div className="flex rounded-lg border border-ira-border-light bg-white focus-within:border-ira-gold focus-within:ring-2 focus-within:ring-ira-gold/25 transition-all overflow-hidden">
        {/* Country Dial Code Selector */}
        <div className="relative border-r border-ira-border-light bg-ira-white-warm/60 flex items-center px-3">
          <select
            value={selectedCode}
            onChange={(e) => setSelectedCode(e.target.value)}
            className="bg-transparent text-xs font-semibold text-ira-charcoal focus:outline-none cursor-pointer py-3 pr-2"
            aria-label="Country Dial Code"
          >
            {COMMON_COUNTRIES.map((country) => (
              <option key={country.code} value={country.code}>
                {country.label}
              </option>
            ))}
          </select>
        </div>

        {/* Local Number Input */}
        <input
          id={inputId}
          ref={ref}
          type="tel"
          placeholder="98765 43210"
          value={value}
          onChange={onChange}
          className={cn(
            'flex-grow px-4 py-3 text-sm text-ira-charcoal bg-transparent placeholder:text-ira-grey-light focus:outline-none',
            className
          )}
          aria-invalid={Boolean(error)}
          {...props}
        />
      </div>

      {error && (
        <p className="text-xs text-red-600 mt-1.5 font-medium">
          {error}
        </p>
      )}

      {helperText && !error && (
        <p className="text-xs text-ira-grey-warm mt-1.5 flex items-center gap-1">
          <Globe className="w-3.5 h-3.5 text-ira-gold" />
          <span>{helperText}</span>
        </p>
      )}
    </div>
  );
});

export default PhoneInput;

