import { useEffect, useState } from "react";
import { fetchGames } from "../services/gameService";
import { normalizeFilter } from "../utils/filters";
import type { Game } from "../types/game";
import type { PaginationState } from "../types/pagination.types";

type UseGamesResult = {
  games: Game[];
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
};

/**
 * Handles game fetching, filter state, and pagination state.
 *
 * Filters are applied server-side. Changing any filter resets to page one
 * atomically so only one request is made per change.
 *
 * @returns Games, filter state, pagination state, loading state and actions.
 */
export function useGames(): UseGamesResult {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedGenre, setSelectedGenre] = useState<string>("All Genres");
  const [selectedPlatform, setSelectedPlatform] = useState<string>("All Platforms");
  const [selectedPublisher, setSelectedPublisher] = useState<string>("All Publishers");
  const [games, setGames] = useState<Game[]>([]);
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

  useEffect(() => {
    let isMounted = true;

    /**
     * Loads games for the current page, limit and filters.
     *
     * @returns Promise that resolves when loading completes.
     */
    async function loadGames(): Promise<void> {
      try {
        setIsLoading(true);
        setErrorMessage("");

        const result = await fetchGames({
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

        setGames(result.data);
        setPagination(result.meta);
      } catch (error) {
        console.error("Error with loading of games:", error);

        if (isMounted) {
          setErrorMessage("Could not fetch games from API.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    void loadGames();

    return () => {
      isMounted = false;
    };
  }, [pagination.page, pagination.limit, searchTerm, selectedGenre, selectedPlatform, selectedPublisher]);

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
   * @param pageNumber - Target page number.
   */
  function goToPage(pageNumber: number): void {
    if (pageNumber < 1 || pageNumber > pagination.totalPages) {
      return;
    }

    setPagination((prev) => ({ ...prev, page: pageNumber }));
  }

  /**
   * Navigates to the next page if available.
   */
  function goToNextPage(): void {
    if (!pagination.hasNextPage) {
      return;
    }

    setPagination((prev) => ({ ...prev, page: prev.page + 1 }));
  }

  /**
   * Navigates to the previous page if available.
   */
  function goToPreviousPage(): void {
    if (!pagination.hasPrevPage) {
      return;
    }

    setPagination((prev) => ({ ...prev, page: prev.page - 1 }));
  }

  /**
   * Changes page size and resets to the first page.
   *
   * @param limit - New page size.
   */
  function changeLimit(limit: number): void {
    setPagination((prev) => ({ ...prev, page: 1, limit }));
  }

  return {
    games,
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
  };
}
