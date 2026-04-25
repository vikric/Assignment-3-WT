import { logoutUser } from "./OAuth";
import type {
  AnalysisFilters,
  SalesByGenreResponse,
  SalesByYearResponse,
  TopGamesByGlobalSalesResponse,
  TopGamesByUserRatingResponse,
} from "../types/analysis";

const ANALYSIS_API_URL = import.meta.env.VITE_API_URL + "/analysis";

function appendQueryParam(
  url: URL,
  key: string,
  value?: string | number,
): void {
  if (value === undefined || value === "") {
    return;
  }

  url.searchParams.set(key, String(value));
}

function appendAnalysisFilters(url: URL, filters: AnalysisFilters): void {
  appendQueryParam(url, "genre", filters.genre);
  appendQueryParam(url, "platform", filters.platform);
  appendQueryParam(url, "publisher", filters.publisher);
}

function buildSalesByYearUrl(filters: AnalysisFilters): string {
  const url = new URL(`${ANALYSIS_API_URL}/sales-by-year`);
  appendAnalysisFilters(url, filters);
  return url.toString();
}

function buildSalesByGenreUrl(year: number, filters: AnalysisFilters): string {
  const url = new URL(`${ANALYSIS_API_URL}/sales-by-year/${year}/genres`);
  appendAnalysisFilters(url, filters);
  return url.toString();
}

function buildTopGamesByGlobalSalesUrl(filters: AnalysisFilters): string {
  const url = new URL(`${ANALYSIS_API_URL}/top-games/global-sales`);
  appendAnalysisFilters(url, filters);
  return url.toString();
}

function buildTopGamesByUserRatingUrl(filters: AnalysisFilters): string {
  const url = new URL(`${ANALYSIS_API_URL}/top-games/user-rating`);
  appendAnalysisFilters(url, filters);
  return url.toString();
}

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    method: "GET",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (response.status === 401) {
    await logoutUser();
    throw new Error("Your session has expired. Please sign in again.");
  }

  if (!response.ok) {
    throw new Error(`Could not fetch data. Status: ${response.status}`);
  }

  return (await response.json()) as T;
}

/**
 * Fetches aggregated global sales by year.
 *
 * @param filters - Optional analysis filters.
 * @returns Aggregated sales points grouped by year.
 */
export async function fetchSalesByYear(
  filters: AnalysisFilters = {},
): Promise<SalesByYearResponse> {
  const url = buildSalesByYearUrl(filters);
  return fetchJson<SalesByYearResponse>(url);
}

/**
 * Fetches aggregated global sales by genre for one year.
 *
 * @param year - Selected year for drill-down.
 * @param filters - Optional analysis filters.
 * @returns Aggregated sales points grouped by genre.
 */
export async function fetchSalesByGenre(
  year: number,
  filters: AnalysisFilters = {},
): Promise<SalesByGenreResponse> {
  const url = buildSalesByGenreUrl(year, filters);
  return fetchJson<SalesByGenreResponse>(url);
}

/**
 * Fetches the top games ranked by global sales.
 *
 * @param filters - Optional analysis filters.
 * @returns Top games ordered by global sales descending.
 */
export async function fetchTopGamesByGlobalSales(
  filters: AnalysisFilters = {},
): Promise<TopGamesByGlobalSalesResponse> {
  const url = buildTopGamesByGlobalSalesUrl(filters);
  return fetchJson<TopGamesByGlobalSalesResponse>(url);
}

/**
 * Fetches the top games ranked by user rating.
 *
 * @param filters - Optional analysis filters.
 * @returns Top games ordered by user rating descending.
 */
export async function fetchTopGamesByUserRating(
  filters: AnalysisFilters = {},
): Promise<TopGamesByUserRatingResponse> {
  const url = buildTopGamesByUserRatingUrl(filters);
  return fetchJson<TopGamesByUserRatingResponse>(url);
}
