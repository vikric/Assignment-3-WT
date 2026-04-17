import { useEffect, useState } from "react";
import { fetchGames } from "../services/gameService";
import type { Game } from "../types/game";
import type { PaginationState } from "../types/pagination.types";

type UseGamesFilters = {
  searchTerm: string;
  selectedGenre: string;
  selectedPlatform: string;
  selectedPublisher: string;
};

type UseGamesResult = {
  games: Game[];
  pagination: PaginationState;
  isLoading: boolean;
  errorMessage: string;
  goToPage: (pageNumber: number) => void;
  goToNextPage: () => void;
  goToPreviousPage: () => void;
  changeLimit: (limit: number) => void;
};

/**
 * Handles game fetching and pagination state.
 *
 * Genre, platform, publisher and name filters are sent to the API so filtering
 * is applied to the full dataset before pagination.
 *
 * @param filters - Selected filter values from the UI.
 * @returns Games, pagination state, loading state, error state and pagination actions.
 */
export function useGames({
  searchTerm,
  selectedGenre,
  selectedPlatform,
  selectedPublisher,
}: UseGamesFilters): UseGamesResult {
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

        const trimmedSearchTerm = searchTerm.trim();
        const nameFilter = trimmedSearchTerm === "" ? undefined : trimmedSearchTerm;
        const genreFilter = selectedGenre === "All Genres" ? undefined : selectedGenre;
        const platformFilter = selectedPlatform === "All Platforms" ? undefined : selectedPlatform;
        const publisherFilter = selectedPublisher === "All Publishers" ? undefined : selectedPublisher;

        const result = await fetchGames({
          page: pagination.page,
          limit: pagination.limit,
          name: nameFilter,
          genre: genreFilter,
          platform: platformFilter,
          publisher: publisherFilter,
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
   * Navigates to a specific page.
   *
   * @param pageNumber - Target page number.
   * @returns Nothing.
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
   * Navigates to the next page if available.
   *
   * @returns Nothing.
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
   * Navigates to the previous page if available.
   *
   * @returns Nothing.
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
   * Changes page size and resets to the first page.
   *
   * @param limit - New page size.
   * @returns Nothing.
   */
  function changeLimit(limit: number): void {
    setPagination((previousState) => ({
      ...previousState,
      page: 1,
      limit,
    }));
  }

  return {
    games,
    pagination,
    isLoading,
    errorMessage,
    goToPage,
    goToNextPage,
    goToPreviousPage,
    changeLimit,
  };
}
