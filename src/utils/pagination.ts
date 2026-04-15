/**
 * Builds an array of visible page numbers around the current page.
 *
 * @param currentPage - The currently active page.
 * @param totalPages - Total number of pages.
 * @param visibleOffset - Number of pages to show after the current page.
 * @returns Array of visible page numbers.
 */
export function getVisiblePageNumbers(currentPage: number, totalPages: number, visibleOffset: number = 4): number[] {
  const startPage = Math.max(1, currentPage - 1);
  const endPage = Math.min(totalPages, currentPage + visibleOffset);

  const pageNumbers: number[] = [];

  for (let pageNumber = startPage; pageNumber <= endPage; pageNumber += 1) {
    pageNumbers.push(pageNumber);
  }

  return pageNumbers;
}
