import { useEffect, useState } from "react";
import { fetchLibrary, deleteLibraryEntry, updateLibraryEntry } from "../services/libraryService";
import { normalizeFilter } from "../utils/filters";
import type { Library } from "../types/library";
import type { PaginationState } from "../types/pagination.types";

type UseLibraryResult = {
  library: Library[];
  pagination: PaginationState;
  isLoading: boolean;
  errorMessage: string;
  searchTerm: string;
  selectedGenre: string;
  selectedPlatform: string;
  selectedPublisher: string;
  handleSearchTermChange: (value: string) => void;
  handleGenreChange: (value: string) => void;
  handlePlatformChange: (value: string) => void;
  handlePublisherChange: (value: string) => void;
  goToPage: (pageNumber: number) => void;
  goToNextPage: () => void;
  goToPreviousPage: () => void;
  changeLimit: (limit: number) => void;
  refreshLibrary: () => void;
  removeLibraryEntry: (libraryId: number) => Promise<void>;
  updateEntryStatus: (libraryId: number, status: Library["status"]) => Promise<void>;
  updateEntryRating: (libraryId: number, rating: number | null) => Promise<void>;
};

/**
 * Handles fetching, filter state, and pagination for the authenticated user's library.
 *
 * Filters are applied server-side. Changing any filter resets to page one
 * atomically so only one request is made per change.
 *
 * @returns Library data, filter state, pagination state and actions.
 */
export function useLibrary(): UseLibraryResult {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedGenre, setSelectedGenre] = useState<string>("All Genres");
  const [selectedPlatform, setSelectedPlatform] = useState<string>("All Platforms");
  const [selectedPublisher, setSelectedPublisher] = useState<string>("All Publishers");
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
  const [refreshKey, setRefreshKey] = useState<number>(0);

  useEffect(() => {
    let isMounted = true;

    /**
     * Loads the current library page from the API.
     *
     * @returns Promise that resolves when loading is complete.
     */
    async function loadLibrary(): Promise<void> {
      try {
        setIsLoading(true);
        setErrorMessage("");

        const result = await fetchLibrary({
          page: pagination.page,
          limit: pagination.limit,
          name: searchTerm.trim() || undefined,
          genre: normalizeFilter(selectedGenre),
          platform: normalizeFilter(selectedPlatform),
          publisher: normalizeFilter(selectedPublisher),
        });

        if (!isMounted) {
          return;
        }

        setLibrary(result.data);
        setPagination(result.meta);
      } catch (error) {
        console.error("Error loading library:", error);

        if (isMounted) {
          setErrorMessage("Could not fetch library from API.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    void loadLibrary();

    return () => {
      isMounted = false;
    };
  }, [pagination.page, pagination.limit, searchTerm, selectedGenre, selectedPlatform, selectedPublisher, refreshKey]);

  /**
   * Updates the search term and resets to page one.
   *
   * @param value - New search input value.
   */
  function handleSearchTermChange(value: string): void {
    setSearchTerm(value);
    setPagination((prev) => ({ ...prev, page: 1 }));
  }

  /**
   * Updates the selected genre and resets to page one.
   *
   * @param value - Selected genre value.
   */
  function handleGenreChange(value: string): void {
    setSelectedGenre(value);
    setPagination((prev) => ({ ...prev, page: 1 }));
  }

  /**
   * Updates the selected platform and resets to page one.
   *
   * @param value - Selected platform value.
   */
  function handlePlatformChange(value: string): void {
    setSelectedPlatform(value);
    setPagination((prev) => ({ ...prev, page: 1 }));
  }

  /**
   * Updates the selected publisher and resets to page one.
   *
   * @param value - Selected publisher value.
   */
  function handlePublisherChange(value: string): void {
    setSelectedPublisher(value);
    setPagination((prev) => ({ ...prev, page: 1 }));
  }

  /**
   * Navigates to a specific page.
   *
   * @param pageNumber - Desired page number.
   */
  function goToPage(pageNumber: number): void {
    if (pageNumber < 1 || pageNumber > pagination.totalPages) {
      return;
    }

    setPagination((prev) => ({ ...prev, page: pageNumber }));
  }

  /**
   * Navigates to the next page.
   */
  function goToNextPage(): void {
    if (!pagination.hasNextPage) {
      return;
    }

    setPagination((prev) => ({ ...prev, page: prev.page + 1 }));
  }

  /**
   * Navigates to the previous page.
   */
  function goToPreviousPage(): void {
    if (!pagination.hasPrevPage) {
      return;
    }

    setPagination((prev) => ({ ...prev, page: prev.page - 1 }));
  }

  /**
   * Changes page size and resets to page one.
   *
   * @param limit - New page size.
   */
  function changeLimit(limit: number): void {
    setPagination((prev) => ({ ...prev, page: 1, limit }));
  }

  /**
   * Refreshes the current page.
   */
  function refreshLibrary(): void {
    setRefreshKey((k) => k + 1);
  }

  /**
   * Deletes one entry and refreshes the page.
   *
   * @param libraryId - Library entry id.
   */
  async function removeLibraryEntry(libraryId: number): Promise<void> {
    try {
      await deleteLibraryEntry(libraryId);
      setRefreshKey((k) => k + 1);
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
      setRefreshKey((k) => k + 1);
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
      setRefreshKey((k) => k + 1);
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
    searchTerm,
    selectedGenre,
    selectedPlatform,
    selectedPublisher,
    handleSearchTermChange,
    handleGenreChange,
    handlePlatformChange,
    handlePublisherChange,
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
