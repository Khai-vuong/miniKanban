/**
 * Strips HTML tags from a string and returns plain text
 * @param html - HTML string to strip
 * @returns Plain text without HTML tags
 */
export function stripHtml(html: string): string {
  if (!html) return '';

  // Create a temporary div element to parse HTML
  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = html;

  // Return text content without HTML tags
  return tempDiv.textContent || tempDiv.innerText || '';
}

/**
 * Truncates text to a specified length with ellipsis
 * @param text - Text to truncate
 * @param maxLength - Maximum length before truncation
 * @returns Truncated text with ellipsis if needed
 */
export function truncateText(text: string, maxLength: number = 100): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}

/**
 * Strips HTML and truncates for card display
 * @param html - HTML string from rich text editor
 * @param maxLength - Maximum length for display
 * @returns Clean, truncated text for card display
 */
export function formatForCard(html: string, maxLength: number = 100): string {
  const plainText = stripHtml(html);
  return truncateText(plainText, maxLength);
}
