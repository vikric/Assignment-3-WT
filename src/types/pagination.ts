import type { Game } from "./game";
/**
 * Represents pagination metadata returned by the API.
 */
export type PaginationState = {
  totalEntries: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
};

export type PaginatedGamesResponse = {
  data: Game[];
  meta: PaginationState;
};
