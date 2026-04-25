/**
 * Converts a filter dropdown value to an API query parameter.
 *
 * "All X" sentinel values and empty strings are mapped to undefined so they
 * are omitted from the request URL entirely.
 *
 * @param value - Raw dropdown value.
 * @returns Normalised filter string, or undefined when no filter is active.
 */
export function normalizeFilter(value: string): string | undefined {
  return value.startsWith("All ") ? undefined : value || undefined;
}
