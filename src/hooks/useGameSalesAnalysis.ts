import { useEffect, useMemo, useState } from "react";
import {
  fetchSalesByGenre,
  fetchSalesByYear,
  fetchTopGamesByGlobalSales,
  fetchTopGamesByUserRating,
} from "../services/analysisService";

import type {
  SalesByGenrePoint,
  SalesByYearPoint,
  TopGameByGlobalSales,
  TopGameByUserRating,
} from "../types/analysis";

type UseGameSalesAnalysisFilters = {
  selectedGenre: string;
  selectedPlatform: string;
  selectedPublisher: string;
};

type UseGameSalesAnalysisResult = {
  salesByYear: SalesByYearPoint[];
  salesByGenre: SalesByGenrePoint[];
  topGamesByGlobalSales: TopGameByGlobalSales[];
  topGamesByUserRating: TopGameByUserRating[];
  selectedYear: number | null;
  isLoadingOverview: boolean;
  isLoadingBreakdown: boolean;
  isLoadingTopLists: boolean;
  errorMessage: string;
  selectYear: (year: number) => void;
  clearSelectedYear: () => void;
};

/**
 * Loads aggregated sales analysis data for the analysis page.
 *
 * @param filters - Selected analysis filter values.
 * @returns Overview, drill-down datasets and toplists with loading state and actions.
 */
export function useGameSalesAnalysis({
  selectedGenre,
  selectedPlatform,
  selectedPublisher,
}: UseGameSalesAnalysisFilters): UseGameSalesAnalysisResult {
  const [salesByYear, setSalesByYear] = useState<SalesByYearPoint[]>([]);
  const [salesByGenre, setSalesByGenre] = useState<SalesByGenrePoint[]>([]);
  const [topGamesByGlobalSales, setTopGamesByGlobalSales] = useState<
    TopGameByGlobalSales[]
  >([]);
  const [topGamesByUserRating, setTopGamesByUserRating] = useState<
    TopGameByUserRating[]
  >([]);
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [isLoadingOverview, setIsLoadingOverview] = useState<boolean>(true);
  const [isLoadingBreakdown, setIsLoadingBreakdown] = useState<boolean>(false);
  const [isLoadingTopLists, setIsLoadingTopLists] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string>("");

  const normalizedFilters = useMemo(
    () => ({
      genre: selectedGenre === "All Genres" ? undefined : selectedGenre,
      platform:
        selectedPlatform === "All Platforms" ? undefined : selectedPlatform,
      publisher:
        selectedPublisher === "All Publishers" ? undefined : selectedPublisher,
    }),
    [selectedGenre, selectedPlatform, selectedPublisher],
  );

  useEffect(() => {
    let isMounted = true;

    /**
     * Loads overview chart data.
     *
     * @returns Promise that resolves when loading completes.
     */
    async function loadSalesByYear(): Promise<void> {
      try {
        setIsLoadingOverview(true);
        setErrorMessage("");

        const result = await fetchSalesByYear(normalizedFilters);

        if (!isMounted) {
          return;
        }

        setSalesByYear(result.data);
      } catch (error) {
        console.error("Could not load yearly sales analysis:", error);

        if (isMounted) {
          setErrorMessage("Could not fetch analysis data from API.");
          setSalesByYear([]);
          setSelectedYear(null);
        }
      } finally {
        if (isMounted) {
          setIsLoadingOverview(false);
        }
      }
    }

    void loadSalesByYear();

    return () => {
      isMounted = false;
    };
  }, [normalizedFilters]);

  useEffect(() => {
    let isMounted = true;

    /**
     * Loads both top 10 lists for the current filters.
     *
     * @returns Promise that resolves when loading completes.
     */
    async function loadTopLists(): Promise<void> {
      try {
        setIsLoadingTopLists(true);
        setErrorMessage("");

        const [globalSalesResult, userRatingResult] = await Promise.all([
          fetchTopGamesByGlobalSales(normalizedFilters),
          fetchTopGamesByUserRating(normalizedFilters),
        ]);

        if (!isMounted) {
          return;
        }

        setTopGamesByGlobalSales(globalSalesResult.data);
        setTopGamesByUserRating(userRatingResult.data);
      } catch (error) {
        console.error("Could not load analysis toplists:", error);

        if (isMounted) {
          setErrorMessage("Could not fetch analysis toplists from API.");
          setTopGamesByGlobalSales([]);
          setTopGamesByUserRating([]);
        }
      } finally {
        if (isMounted) {
          setIsLoadingTopLists(false);
        }
      }
    }

    void loadTopLists();

    return () => {
      isMounted = false;
    };
  }, [normalizedFilters]);

  useEffect(() => {
    if (selectedYear === null) {
      return;
    }

    let isMounted = true;
    const year = selectedYear;

    /**
     * Loads genre drill-down data for the selected year.
     *
     * @returns Promise that resolves when loading completes.
     */
    async function loadSalesByGenre(): Promise<void> {
      try {
        setIsLoadingBreakdown(true);
        setErrorMessage("");

        const result = await fetchSalesByGenre(year, normalizedFilters);

        if (!isMounted) {
          return;
        }

        setSalesByGenre(result.data);
      } catch (error) {
        console.error("Could not load genre breakdown analysis:", error);

        if (isMounted) {
          setErrorMessage("Could not fetch drill-down analysis data from API.");
          setSalesByGenre([]);
        }
      } finally {
        if (isMounted) {
          setIsLoadingBreakdown(false);
        }
      }
    }

    void loadSalesByGenre();

    return () => {
      isMounted = false;
    };
  }, [normalizedFilters, selectedYear]);

  /**
   * Selects one year in the overview chart.
   *
   * @param year - Year to show detailed analysis for.
   * @returns Nothing.
   */
  function selectYear(year: number): void {
    setSelectedYear(year);
  }

  /**
   * Clears the selected year and hides the drill-down chart.
   *
   * @returns Nothing.
   */
  function clearSelectedYear(): void {
    setSelectedYear(null);
    setSalesByGenre([]);
  }

  return {
    salesByYear,
    salesByGenre,
    topGamesByGlobalSales,
    topGamesByUserRating,
    selectedYear,
    isLoadingOverview,
    isLoadingBreakdown,
    isLoadingTopLists,
    errorMessage,
    selectYear,
    clearSelectedYear,
  };
}
