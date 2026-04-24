import type { PaginatedGamesResponse } from "../types/pagination.types";
import { logoutUser } from "./OAuth";

const GAMES_API_URL = import.meta.env.VITE_API_URL + "/games";

export type FetchGamesParams = {
  page?: number;
  limit?: number;
  name?: string;
  genre?: string;
  platform?: string;
  publisher?: string;
};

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

function buildGamesUrl({
  page = 1,
  limit = 12,
  name,
  genre,
  platform,
  publisher,
}: FetchGamesParams): string {
  const url = new URL(GAMES_API_URL);

  appendQueryParam(url, "page", page);
  appendQueryParam(url, "limit", limit);
  appendQueryParam(url, "name", name);
  appendQueryParam(url, "genre", genre);
  appendQueryParam(url, "platform", platform);
  appendQueryParam(url, "publisher", publisher);

  return url.toString();
}

/**
 * Fetches paginated games from the backend API.
 *
 * @param params - Pagination parameters.
 * @returns A paginated response containing games and metadata.
 * @throws Error when the request fails or returns a non-OK response.
 */
export async function fetchGames(
  params: FetchGamesParams = {},
): Promise<PaginatedGamesResponse> {
  const url = buildGamesUrl(params);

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
    throw new Error(`Could not fetch games. Status: ${response.status}`);
  }

  const result: PaginatedGamesResponse = await response.json();
  return result;
}
