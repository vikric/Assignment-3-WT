import { useEffect, useState } from "react";
import { fetchLibrary, deleteLibraryEntry, updateLibraryEntry } from "../services/libraryService";
import { normalizeFilter } from "../utils/filters";
import { usePagination } from "./usePagination";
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
 * Changing any filter resets to page one atomically so only one request
 * is made per change.
 *
 * @returns Library data, filter state, pagination state and actions.
 */
export function useLibrary(): UseLibraryResult {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedGenre, setSelectedGenre] = useState<string>("All Genres");
  const [selectedPlatform, setSelectedPlatform] = useState<string>("All Platforms");
  const [selectedPublisher, setSelectedPublisher] = useState<string>("All Publishers");
  const [library, setLibrary] = useState<Library[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [refreshKey, setRefreshKey] = useState<number>(0);

  const { pagination, setPagination, resetPage, goToPage, goToNextPage, goToPreviousPage, changeLimit } =
    usePagination();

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

  function handleSearchTermChange(value: string): void { setSearchTerm(value); resetPage(); }
  function handleGenreChange(value: string): void { setSelectedGenre(value); resetPage(); }
  function handlePlatformChange(value: string): void { setSelectedPlatform(value); resetPage(); }
  function handlePublisherChange(value: string): void { setSelectedPublisher(value); resetPage(); }

  function refreshLibrary(): void { setRefreshKey((k) => k + 1); }

  async function removeLibraryEntry(libraryId: number): Promise<void> {
    try {
      await deleteLibraryEntry(libraryId);
      setRefreshKey((k) => k + 1);
    } catch (error) {
      console.error("Error deleting library entry:", error);
      setErrorMessage("Could not delete game from library.");
    }
  }

  async function updateEntryStatus(libraryId: number, status: Library["status"]): Promise<void> {
    try {
      await updateLibraryEntry(libraryId, { status });
      setRefreshKey((k) => k + 1);
    } catch (error) {
      console.error("Error updating status:", error);
      setErrorMessage("Could not update game status.");
    }
  }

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
