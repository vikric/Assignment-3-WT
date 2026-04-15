import type { PaginatedGamesResponse } from "../types/pagination";
const GAMES_API_URL = "http://localhost:3000/games";

export type FetchGamesParams = {
  page?: number;
  limit?: number;
};

function buildGamesUrl({ page = 1, limit = 12 }: FetchGamesParams): string {
  const url = new URL(GAMES_API_URL);
  url.searchParams.set("page", String(page));
  url.searchParams.set("limit", String(limit));
  return url.toString();
}

/**
 * Fetches paginated games from the backend API.
 *
 * @param params - Pagination parameters.
 * @returns A paginated response containing games and metadata.
 * @throws Error when the request fails or returns a non-OK response.
 */
export async function fetchGames(params: FetchGamesParams = {}): Promise<PaginatedGamesResponse> {
  const url = buildGamesUrl(params);

  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Could not fetch games. Status: ${response.status}`);
  }

  const result: PaginatedGamesResponse = await response.json();
  return result;
}
