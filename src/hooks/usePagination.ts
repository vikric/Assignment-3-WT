import { useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import type { PaginationState } from "../types/pagination.types";

export type UsePaginationResult = {
  pagination: PaginationState;
  setPagination: Dispatch<SetStateAction<PaginationState>>;
  resetPage: () => void;
  goToPage: (pageNumber: number) => void;
  goToNextPage: () => void;
  goToPreviousPage: () => void;
  changeLimit: (limit: number) => void;
};

/**
 * Manages pagination state and navigation actions.
 *
 * @param initialLimit - Initial page size.
 * @returns Pagination state and navigation actions.
 */
export function usePagination(initialLimit = 12): UsePaginationResult {
  const [pagination, setPagination] = useState<PaginationState>({
    totalEntries: 0,
    page: 1,
    limit: initialLimit,
    totalPages: 1,
    hasNextPage: false,
    hasPrevPage: false,
  });

  function resetPage(): void {
    setPagination((prev) => ({ ...prev, page: 1 }));
  }

  function goToPage(pageNumber: number): void {
    if (pageNumber < 1 || pageNumber > pagination.totalPages) {
      return;
    }

    setPagination((prev) => ({ ...prev, page: pageNumber }));
  }

  function goToNextPage(): void {
    if (!pagination.hasNextPage) {
      return;
    }

    setPagination((prev) => ({ ...prev, page: prev.page + 1 }));
  }

  function goToPreviousPage(): void {
    if (!pagination.hasPrevPage) {
      return;
    }

    setPagination((prev) => ({ ...prev, page: prev.page - 1 }));
  }

  function changeLimit(limit: number): void {
    setPagination((prev) => ({ ...prev, page: 1, limit }));
  }

  return {
    pagination,
    setPagination,
    resetPage,
    goToPage,
    goToNextPage,
    goToPreviousPage,
    changeLimit,
  };
}
