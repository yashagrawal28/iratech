/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ira: {
          gold: {
            DEFAULT: '#C6A15B', // Champagne Gold
            soft: '#E4C98A',    // Soft Gold
            dark: '#A6833D',    // Deep Gold for active/hover states
            tint: 'rgba(198, 161, 91, 0.08)',
          },
          white: {
            warm: '#FAF9F6',    // Warm White base
            pure: '#FFFFFF',    // Pure White card surfaces
          },
          charcoal: {
            DEFAULT: '#202124', // Primary Charcoal
            soft: '#2D2E32',    // Elevated dark surface
            card: '#1A1B1D',    // Deep slate card surface
            darkest: '#141517', // Pure dark background
          },
          grey: {
            warm: '#77736C',    // Warm Grey body / captions
            light: '#9E9A93',   // Subtle muted text
            border: '#D5D1C7',  // Mid-tone border
          },
          border: {
            light: '#E9E5DC',   // Light Border
            dark: '#35373B',    // Dark theme subtle border
          }
        }
      },
      fontFamily: {
        heading: ['Manrope', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      fontSize: {
        'display-1': ['3.5rem', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        'display-2': ['2.75rem', { lineHeight: '1.2', letterSpacing: '-0.02em' }],
        'section-2': ['2.25rem', { lineHeight: '1.25', letterSpacing: '-0.015em' }],
        'card-3': ['1.75rem', { lineHeight: '1.3', letterSpacing: '-0.01em' }],
        'subhead-4': ['1.25rem', { lineHeight: '1.4', letterSpacing: '-0.005em' }],
        'body-lg': ['1.125rem', { lineHeight: '1.6', letterSpacing: '0' }],
        'body-base': ['1rem', { lineHeight: '1.65', letterSpacing: '0' }],
        'body-sm': ['0.875rem', { lineHeight: '1.5', letterSpacing: '0.005em' }],
        'caption': ['0.75rem', { lineHeight: '1.4', letterSpacing: '0.04em' }],
      },
      maxWidth: {
        '8xl': '88rem', // 1408px
        'prose-narrow': '45ch',
        'prose-wide': '68ch',
      },
      boxShadow: {
        'luxury': '0 4px 20px -2px rgba(32, 33, 36, 0.05), 0 2px 6px -1px rgba(32, 33, 36, 0.02)',
        'luxury-hover': '0 14px 34px -4px rgba(198, 161, 91, 0.14), 0 4px 12px -2px rgba(32, 33, 36, 0.04)',
        'gold-glow': '0 0 24px rgba(198, 161, 91, 0.25)',
        'subtle': '0 1px 3px 0 rgba(32, 33, 36, 0.04), 0 1px 2px -1px rgba(32, 33, 36, 0.04)',
        'inner-light': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.6)',
      },
      borderRadius: {
        'luxury': '0.875rem', // 14px
        'luxury-lg': '1.25rem', // 20px
      },
      transitionTimingFunction: {
        'luxury': 'cubic-bezier(0.16, 1, 0.3, 1)',
      }
    },
  },
  plugins: [],
}
