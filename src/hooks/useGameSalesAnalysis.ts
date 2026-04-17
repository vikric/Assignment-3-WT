import { useEffect, useMemo, useState } from "react";
import { fetchSalesByGenre, fetchSalesByYear } from "../services/analysisService";
import type { SalesByGenrePoint, SalesByYearPoint } from "../types/analysis";

type UseGameSalesAnalysisFilters = {
  selectedGenre: string;
  selectedPlatform: string;
  selectedPublisher: string;
};

type UseGameSalesAnalysisResult = {
  salesByYear: SalesByYearPoint[];
  salesByGenre: SalesByGenrePoint[];
  selectedYear: number | null;
  isLoadingOverview: boolean;
  isLoadingBreakdown: boolean;
  errorMessage: string;
  selectYear: (year: number) => void;
  clearSelectedYear: () => void;
};

/**
 * Loads aggregated sales analysis data for the analysis page.
 *
 * @param filters - Selected analysis filter values.
 * @returns Overview and drill-down datasets with loading state and actions.
 */
export function useGameSalesAnalysis({
  selectedGenre,
  selectedPlatform,
  selectedPublisher,
}: UseGameSalesAnalysisFilters): UseGameSalesAnalysisResult {
  const [salesByYear, setSalesByYear] = useState<SalesByYearPoint[]>([]);
  const [salesByGenre, setSalesByGenre] = useState<SalesByGenrePoint[]>([]);
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [isLoadingOverview, setIsLoadingOverview] = useState<boolean>(true);
  const [isLoadingBreakdown, setIsLoadingBreakdown] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");

  const normalizedFilters = useMemo(
    () => ({
      genre: selectedGenre === "All Genres" ? undefined : selectedGenre,
      platform: selectedPlatform === "All Platforms" ? undefined : selectedPlatform,
      publisher: selectedPublisher === "All Publishers" ? undefined : selectedPublisher,
    }),
    [selectedGenre, selectedPlatform, selectedPublisher],
  );

  useEffect(() => {
    let isMounted = true;

    /**
     * Loads overview chart data and picks a default year when available.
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
        setSelectedYear((currentYear) => {
          if (result.data.length === 0) {
            return null;
          }

          if (currentYear && result.data.some((entry) => entry.year === currentYear)) {
            return currentYear;
          }

          return result.data[result.data.length - 1].year;
        });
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
    if (selectedYear === null) {
      setSalesByGenre([]);
      return;
    }

    let isMounted = true;

    /**
     * Loads genre drill-down data for the selected year.
     *
     * @returns Promise that resolves when loading completes.
     */
    async function loadSalesByGenre(): Promise<void> {
      try {
        setIsLoadingBreakdown(true);
        setErrorMessage("");

        const result = await fetchSalesByGenre(selectedYear, normalizedFilters);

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
    selectedYear,
    isLoadingOverview,
    isLoadingBreakdown,
    errorMessage,
    selectYear,
    clearSelectedYear,
  };
}
