import { useEffect, useMemo, useState } from "react";
import {
  fetchSalesByGenre,
  fetchSalesByYear,
  fetchTopGamesByGlobalSales,
  fetchTopGamesByUserRating,
} from "../services/analysisService";
import { normalizeFilter } from "../utils/filters";

import type {
  SalesByGenrePoint,
  SalesByYearPoint,
  TopGameByGlobalSales,
  TopGameByUserRating,
} from "../types/analysis";

type NormalizedFilters = {
  genre: string | undefined;
  platform: string | undefined;
  publisher: string | undefined;
};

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
  selectYear: (year: number | null) => void;
  clearSelectedYear: () => void;
};

function useSalesByYear(filters: NormalizedFilters) {
  const [salesByYear, setSalesByYear] = useState<SalesByYearPoint[]>([]);
  const [isLoadingOverview, setIsLoadingOverview] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    let isMounted = true;

    async function load(): Promise<void> {
      try {
        setIsLoadingOverview(true);
        setError("");
        const result = await fetchSalesByYear(filters);
        if (!isMounted) {
          return;
        }
        setSalesByYear(result.data);
      } catch (err) {
        console.error("Could not load yearly sales analysis:", err);
        if (isMounted) {
          setError("Could not fetch analysis data from API.");
          setSalesByYear([]);
        }
      } finally {
        if (isMounted) {
          setIsLoadingOverview(false);
        }
      }
    }

    void load();
    return () => {
      isMounted = false;
    };
  }, [filters]);

  return { salesByYear, isLoadingOverview, error };
}

function useTopLists(filters: NormalizedFilters) {
  const [topGamesByGlobalSales, setTopGamesByGlobalSales] = useState<TopGameByGlobalSales[]>([]);
  const [topGamesByUserRating, setTopGamesByUserRating] = useState<TopGameByUserRating[]>([]);
  const [isLoadingTopLists, setIsLoadingTopLists] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    let isMounted = true;

    async function load(): Promise<void> {
      try {
        setIsLoadingTopLists(true);
        setError("");
        const [globalSalesResult, userRatingResult] = await Promise.all([
          fetchTopGamesByGlobalSales(filters),
          fetchTopGamesByUserRating(filters),
        ]);
        if (!isMounted) {
          return;
        }
        setTopGamesByGlobalSales(globalSalesResult.data);
        setTopGamesByUserRating(userRatingResult.data);
      } catch (err) {
        console.error("Could not load analysis toplists:", err);
        if (isMounted) {
          setError("Could not fetch analysis toplists from API.");
          setTopGamesByGlobalSales([]);
          setTopGamesByUserRating([]);
        }
      } finally {
        if (isMounted) {
          setIsLoadingTopLists(false);
        }
      }
    }

    void load();
    return () => {
      isMounted = false;
    };
  }, [filters]);

  return { topGamesByGlobalSales, topGamesByUserRating, isLoadingTopLists, error };
}

function useSalesByGenre(selectedYear: number | null, filters: NormalizedFilters) {
  const [salesByGenre, setSalesByGenre] = useState<SalesByGenrePoint[]>([]);
  const [isLoadingBreakdown, setIsLoadingBreakdown] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (selectedYear === null) {
      return;
    }

    const year = selectedYear;
    let isMounted = true;

    async function load(): Promise<void> {
      try {
        setIsLoadingBreakdown(true);
        setError("");
        const result = await fetchSalesByGenre(year, filters);
        if (!isMounted) {
          return;
        }
        setSalesByGenre(result.data);
      } catch (err) {
        console.error("Could not load genre breakdown analysis:", err);
        if (isMounted) {
          setError("Could not fetch drill-down analysis data from API.");
          setSalesByGenre([]);
        }
      } finally {
        if (isMounted) {
          setIsLoadingBreakdown(false);
        }
      }
    }

    void load();
    return () => {
      isMounted = false;
    };
  }, [filters, selectedYear]);

  return { salesByGenre, isLoadingBreakdown, error };
}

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
  const [selectedYear, setSelectedYear] = useState<number | null>(null);

  const normalizedFilters = useMemo<NormalizedFilters>(
    () => ({
      genre: normalizeFilter(selectedGenre),
      platform: normalizeFilter(selectedPlatform),
      publisher: normalizeFilter(selectedPublisher),
    }),
    [selectedGenre, selectedPlatform, selectedPublisher],
  );

  const { salesByYear, isLoadingOverview, error: overviewError } = useSalesByYear(normalizedFilters);
  const { topGamesByGlobalSales, topGamesByUserRating, isLoadingTopLists, error: topListsError } = useTopLists(normalizedFilters);
  const { salesByGenre, isLoadingBreakdown, error: breakdownError } = useSalesByGenre(selectedYear, normalizedFilters);

  return {
    salesByYear,
    salesByGenre: selectedYear !== null ? salesByGenre : [],
    topGamesByGlobalSales,
    topGamesByUserRating,
    selectedYear,
    isLoadingOverview,
    isLoadingBreakdown,
    isLoadingTopLists,
    errorMessage: overviewError || topListsError || breakdownError,
    selectYear: setSelectedYear,
    clearSelectedYear: () => setSelectedYear(null),
  };
}
