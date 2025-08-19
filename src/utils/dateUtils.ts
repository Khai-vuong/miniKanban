// Utility functions for working with date strings in the Redux store

/**
 * Converts a Date object to ISO string for Redux storage
 */
export function dateToString(date: Date): string {
  return date.toISOString();
}

/**
 * Converts an ISO string back to a Date object for display/manipulation
 */
export function stringToDate(dateString: string): Date {
  return new Date(dateString);
}

/**
 * Formats a date string for display
 */
export function formatDateString(
  dateString: string,
  options?: Intl.DateTimeFormatOptions
): string {
  const date = new Date(dateString);
  return date.toLocaleDateString(undefined, options);
}

/**
 * Gets current date as ISO string
 */
export function getCurrentDateString(): string {
  return new Date().toISOString();
}

/**
 * Simplifies ISO date string to DD-MM-YYYY format
 * @param isoDateString - ISO date string (e.g., "2024-07-15T00:00:00.000Z")
 * @returns Simplified date string in DD-MM-YYYY format (e.g., "15-07-2024")
 */
export function simplifyDateString(isoDateString: string): string {
  const date = new Date(isoDateString);

  // Get day, month, year with leading zeros if needed
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0'); // +1 because getMonth() is 0-indexed
  const year = date.getFullYear();

  return `${day}-${month}-${year}`;
}
