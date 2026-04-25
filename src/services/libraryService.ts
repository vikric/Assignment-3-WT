import type { Library } from "../types/library";
import type { PaginationState } from "../types/pagination.types";
import { logoutUser } from "./OAuth";

const LIBRARY_API_URL = `${import.meta.env.VITE_API_URL}/library`;

export type FetchLibraryParams = {
  page?: number;
  limit?: number;
  name?: string;
  genre?: string;
  platform?: string;
  publisher?: string;
};

export type PaginatedLibraryResponse = {
  data: Library[];
  meta: PaginationState;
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

/**
 * Builds the library endpoint URL with pagination and optional filters.
 *
 * @param params - Query parameters for pagination and filtering.
 * @returns Full request URL.
 */
function buildLibraryUrl({
  page = 1,
  limit = 12,
  name,
  genre,
  platform,
  publisher,
}: FetchLibraryParams): string {
  const url = new URL(LIBRARY_API_URL);

  appendQueryParam(url, "page", page);
  appendQueryParam(url, "limit", limit);
  appendQueryParam(url, "name", name);
  appendQueryParam(url, "genre", genre);
  appendQueryParam(url, "platform", platform);
  appendQueryParam(url, "publisher", publisher);

  return url.toString();
}

/**
 * Fetches paginated library entries for the authenticated user.
 *
 * @param params - Pagination and filter parameters.
 * @returns Library data with pagination metadata.
 * @throws Error when the request fails.
 */
export async function fetchLibrary(
  params: FetchLibraryParams = {},
): Promise<PaginatedLibraryResponse> {
  const url = buildLibraryUrl(params);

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
    throw new Error(`Could not fetch library. Status: ${response.status}`);
  }

  const result: PaginatedLibraryResponse = await response.json();
  return result;
}

/**
 * Adds game to users library.
 *
 * @param game_id - The game id to be added.
 * @returns Library data with pagination metadata.
 * @throws Error when the request fails.
 */
export async function addGameToLibrary(game_id: number): Promise<void> {
  const response = await fetch(`${LIBRARY_API_URL}`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      game_id: game_id,
    }),
  });

  if (response.status === 401) {
    await logoutUser();
    throw new Error("Your session has expired. Please sign in again.");
  }

  if (response.status === 409) {
    throw new Error("Game already exists in library.");
  }

  if (!response.ok) {
    throw new Error(
      `Could not add game to library. Status: ${response.status}`,
    );
  }
}

/**
 * Deletes one library entry by library row id.
 *
 * @param libraryId - Library entry id.
 * @returns Promise that resolves when deletion succeeds.
 * @throws Error when the request fails.
 */
export async function deleteLibraryEntry(libraryId: number): Promise<void> {
  const response = await fetch(`${LIBRARY_API_URL}/${libraryId}`, {
    method: "DELETE",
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
    throw new Error(
      `Could not delete library entry. Status: ${response.status}`,
    );
  }
}

/**
 * Updates a library entry with status and/or rating.
 *
 * @param libraryId - Library entry id.
 * @param updates - Fields to update.
 * @returns Updated response payload from API.
 * @throws Error when the request fails.
 */
export async function updateLibraryEntry(
  libraryId: number,
  updates: { status?: Library["status"]; rating?: number | null },
): Promise<unknown> {
  const response = await fetch(`${LIBRARY_API_URL}/${libraryId}`, {
    method: "PUT",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updates),
  });

  if (response.status === 401) {
    await logoutUser();
    throw new Error("Your session has expired. Please sign in again.");
  }

  if (!response.ok) {
    throw new Error(
      `Could not update library entry. Status: ${response.status}`,
    );
  }

  return response.json();
}
