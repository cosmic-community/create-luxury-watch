/**
 * Safely extract a string value from a Cosmic metadata field.
 * Handles plain strings, numbers, booleans, and legacy object-shaped
 * select values like { key, value }.
 */
export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return '';
  if (typeof field === 'string') return field;
  if (typeof field === 'number' || typeof field === 'boolean') return String(field);
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value);
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key);
  }
  return '';
}

/**
 * Format a numeric price as USD currency. Falls back gracefully
 * when the value is undefined.
 */
export function formatPrice(price?: number): string {
  if (price === undefined || price === null) return 'Price upon request';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price);
}