import { useCallback, useEffect, useState } from "react";
import { fetchLibrary, deleteLibraryEntry, updateLibraryEntry } from "../services/libraryService";
import type { Library } from "../types/library";
import type { PaginationState } from "../types/pagination.types";

type UseLibraryFilters = {
  searchTerm: string;
  selectedGenre: string;
  selectedPlatform: string;
  selectedPublisher: string;
};

type UseLibraryResult = {
  library: Library[];
  pagination: PaginationState;
  isLoading: boolean;
  errorMessage: string;
  goToPage: (pageNumber: number) => void;
  goToNextPage: () => void;
  goToPreviousPage: () => void;
  changeLimit: (limit: number) => void;
  refreshLibrary: () => Promise<void>;
  removeLibraryEntry: (libraryId: number) => Promise<void>;
  updateEntryStatus: (libraryId: number, status: Library["status"]) => Promise<void>;
  updateEntryRating: (libraryId: number, rating: number | null) => Promise<void>;
};

/**
 * Handles fetching and pagination for the authenticated user's library.
 *
 * @param filters - Selected filter values from the UI.
 * @returns Library data, pagination state and actions.
 */
export function useLibrary({
  searchTerm,
  selectedGenre,
  selectedPlatform,
  selectedPublisher,
}: UseLibraryFilters): UseLibraryResult {
  const [library, setLibrary] = useState<Library[]>([]);
  const [pagination, setPagination] = useState<PaginationState>({
    totalEntries: 0,
    page: 1,
    limit: 12,
    totalPages: 1,
    hasNextPage: false,
    hasPrevPage: false,
  });
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string>("");

  /**
   * Loads the current library page from the API.
   *
   * @returns Promise that resolves when loading is complete.
   */
  const loadLibrary = useCallback(async (): Promise<void> => {
    try {
      setIsLoading(true);
      setErrorMessage("");

      const trimmedSearchTerm = searchTerm.trim();
      const nameFilter = trimmedSearchTerm === "" ? undefined : trimmedSearchTerm;
      const genreFilter = selectedGenre === "All Genres" ? undefined : selectedGenre;
      const platformFilter = selectedPlatform === "All Platforms" ? undefined : selectedPlatform;
      const publisherFilter = selectedPublisher === "All Publishers" ? undefined : selectedPublisher;

      const result = await fetchLibrary({
        page: pagination.page,
        limit: pagination.limit,
        name: nameFilter,
        genre: genreFilter,
        platform: platformFilter,
        publisher: publisherFilter,
      });

      setLibrary(result.data);
      setPagination(result.meta);
    } catch (error) {
      console.error("Error loading library:", error);
      setErrorMessage("Could not fetch library from API.");
    } finally {
      setIsLoading(false);
    }
  }, [pagination.limit, pagination.page, searchTerm, selectedGenre, selectedPlatform, selectedPublisher]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      void loadLibrary();
    }, 0);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [loadLibrary]);

  /**
   * Navigates to a specific page.
   *
   * @param pageNumber - Desired page number.
   */
  function goToPage(pageNumber: number): void {
    if (pageNumber < 1 || pageNumber > pagination.totalPages) {
      return;
    }

    setPagination((previousState) => ({
      ...previousState,
      page: pageNumber,
    }));
  }

  /**
   * Navigates to the next page.
   */
  function goToNextPage(): void {
    if (!pagination.hasNextPage) {
      return;
    }

    setPagination((previousState) => ({
      ...previousState,
      page: previousState.page + 1,
    }));
  }

  /**
   * Navigates to the previous page.
   */
  function goToPreviousPage(): void {
    if (!pagination.hasPrevPage) {
      return;
    }

    setPagination((previousState) => ({
      ...previousState,
      page: previousState.page - 1,
    }));
  }

  /**
   * Changes page size and resets to page one.
   *
   * @param limit - New page size.
   */
  function changeLimit(limit: number): void {
    setPagination((previousState) => ({
      ...previousState,
      page: 1,
      limit,
    }));
  }

  /**
   * Refreshes the current page.
   */
  async function refreshLibrary(): Promise<void> {
    await loadLibrary();
  }

  /**
   * Deletes one entry and refreshes the page.
   *
   * @param libraryId - Library entry id.
   */
  async function removeLibraryEntry(libraryId: number): Promise<void> {
    try {
      await deleteLibraryEntry(libraryId);
      await loadLibrary();
    } catch (error) {
      console.error("Error deleting library entry:", error);
      setErrorMessage("Could not delete game from library.");
    }
  }

  /**
   * Updates entry status and refreshes the page.
   *
   * @param libraryId - Library entry id.
   * @param status - New status.
   */
  async function updateEntryStatus(libraryId: number, status: Library["status"]): Promise<void> {
    try {
      await updateLibraryEntry(libraryId, { status });
      await loadLibrary();
    } catch (error) {
      console.error("Error updating status:", error);
      setErrorMessage("Could not update game status.");
    }
  }

  /**
   * Updates entry rating and refreshes the page.
   *
   * @param libraryId - Library entry id.
   * @param rating - New rating or null.
   */
  async function updateEntryRating(libraryId: number, rating: number | null): Promise<void> {
    try {
      await updateLibraryEntry(libraryId, { rating });
      await loadLibrary();
    } catch (error) {
      console.error("Error updating rating:", error);
      setErrorMessage("Could not update game rating.");
    }
  }

  return {
    library,
    pagination,
    isLoading,
    errorMessage,
    goToPage,
    goToNextPage,
    goToPreviousPage,
    changeLimit,
    refreshLibrary,
    removeLibraryEntry,
    updateEntryStatus,
    updateEntryRating,
  };
}
