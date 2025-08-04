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
