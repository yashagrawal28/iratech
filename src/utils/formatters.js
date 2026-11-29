/**
 * Phone and currency formatting utilities supporting India and international clients.
 */

// E.164 phone pattern validator: + followed by 7 to 15 digits
export const E164_PHONE_REGEX = /^\+[1-9]\d{6,14}$/;

/**
 * Validates international phone numbers
 * @param {string} phone
 * @returns {boolean}
 */
export function isValidInternationalPhone(phone) {
  if (!phone) return false;
  const cleanPhone = phone.replace(/[\s\-\(\)]/g, '');
  return E164_PHONE_REGEX.test(cleanPhone);
}

/**
 * Normalize and clean phone numbers into E.164 standard format
 * @param {string} phone
 * @returns {string}
 */
export function normalizePhone(phone) {
  if (!phone) return '';
  return phone.replace(/[^\d+]/g, '');
}

