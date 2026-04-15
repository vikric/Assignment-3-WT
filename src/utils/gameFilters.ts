import type { Game } from "../types/game";

export type GameFilterValues = {
  searchTerm: string;
  selectedGenre: string;
  selectedPlatform: string;
  selectedPublisher: string;
}

// TODO: Filter only looks at games

/**
 * Returns a unique list of genres from the provided games.
 *
 * @param games - List of games.
 * @returns List of genres including the default option.
 */
export function getGenres(games: Game[]): string[] {
  const uniqueGenres = new Set(games.map((game) => game.genre));
  return ["All Genres", ...Array.from(uniqueGenres)];
}

/**
 * Returns a unique list of platforms from the provided games.
 *
 * @param games - List of games.
 * @returns List of platforms including the default option.
 */
export function getPlatforms(games: Game[]): string[] {
  const uniquePlatforms = new Set(games.map((game) => game.platform));
  return ["All Platforms", ...Array.from(uniquePlatforms)];
}

/**
 * Returns a unique list of publishers from the provided games.
 *
 * @param games - List of games.
 * @returns List of publishers including the default option.
 */
export function getPublishers(games: Game[]): string[] {
  const uniquePublishers = new Set(games.map((game) => game.publisher));
  return ["All Publishers", ...Array.from(uniquePublishers)];
}

/**
 * Filters a list of games based on search and selected filters.
 *
 * @param games - List of games to filter.
 * @param filters - Selected filter values.
 * @returns Filtered list of games.
 */
export function filterGames(games: Game[], filters: GameFilterValues): Game[] {
  const { searchTerm, selectedGenre, selectedPlatform, selectedPublisher } = filters;

  return games.filter((game) => {
    const matchesSearch = game.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGenre = selectedGenre === "All Genres" || game.genre === selectedGenre;
    const matchesPlatform = selectedPlatform === "All Platforms" || game.platform === selectedPlatform;
    const matchesPublisher = selectedPublisher === "All Publishers" || game.publisher === selectedPublisher;

    return matchesSearch && matchesGenre && matchesPlatform && matchesPublisher;
  });
}
