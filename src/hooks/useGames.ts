import { useEffect, useState } from "react";
import { fetchGames } from "../services/gameService";
import { normalizeFilter } from "../utils/filters";
import { usePagination } from "./usePagination";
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
 * Handles game fetching, filter state, and pagination.
 *
 * Changing any filter resets to page one atomically so only one request
 * is made per change.
 *
 * @returns Games, filter state, pagination state, loading state and actions.
 */
export function useGames(): UseGamesResult {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedGenre, setSelectedGenre] = useState<string>("All Genres");
  const [selectedPlatform, setSelectedPlatform] = useState<string>("All Platforms");
  const [selectedPublisher, setSelectedPublisher] = useState<string>("All Publishers");
  const [games, setGames] = useState<Game[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string>("");

  const { pagination, setPagination, resetPage, goToPage, goToNextPage, goToPreviousPage, changeLimit } =
    usePagination();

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

  function handleSearchTermChange(value: string): void { setSearchTerm(value); resetPage(); }
  function handleGenreChange(value: string): void { setSelectedGenre(value); resetPage(); }
  function handlePlatformChange(value: string): void { setSelectedPlatform(value); resetPage(); }
  function handlePublisherChange(value: string): void { setSelectedPublisher(value); resetPage(); }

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
