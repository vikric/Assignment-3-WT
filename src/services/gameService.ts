import type { Game } from "../types/game";

const GAMES_API_URL = "http://localhost:3000/games";

/**
 * Fetches all games from the backend API.
 *
 * @returns A promise that resolves to a list of games.
 * @throws Error when the request fails or returns a non-OK response.
 */
export async function fetchGames(): Promise<Game[]> {
  const response = await fetch(GAMES_API_URL, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Could not fetch games. Status: ${response.status}`);
  }
  const test = await response.json();
  console.log(test.data);

  const data: Game[] = test.data;
  return data;
}
