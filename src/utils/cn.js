/**
 * Utility for combining conditional CSS class names cleanly.
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

