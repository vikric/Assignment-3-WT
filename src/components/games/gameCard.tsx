import type { Game } from "../../types/game";
import { useState } from "react";
import { CalendarDays, Tag, Gamepad2 } from "lucide-react";

type GameCardProps = {
  game: Game;
};

/**
 * Renders a single game card.
 *
 * @param game - The game to display.
 * @returns A styled game card component.
 */
export default function GameCard({ game }: GameCardProps) {
  const API_BASE_URL = import.meta.env.VITE_API_URL;
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [buttonText, setButtonText] = useState<string>("+ Add to Library");

  /**
   * Sends a request to add the current game to the authenticated user's library.
   *
   * @returns Promise that resolves when the request is complete.
   * @throws Error when the request fails.
   */
  async function addGameToLibrary(): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/library`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        game_id: game.id,
      }),
    });

    if (response.status === 401) {
      throw new Error("You must be logged in to add a game.");
    }

    if (response.status === 409) {
      throw new Error("Game already exists in library.");
    }

    if (!response.ok) {
      throw new Error(`Could not add game to library. Status: ${response.status}`);
    }
  }

  /**
   * Handles add-to-library button clicks.
   *
   * @returns Promise that resolves when submission is complete.
   */
  async function handleAddToLibrary(): Promise<void> {
    try {
      setIsSubmitting(true);
      await addGameToLibrary();
      setButtonText("Added");
    } catch (error) {
      console.error("Failed to add game to library:", error);
      if (error instanceof Error) {
        if (error.message === "Game already exists in library.") {
          setButtonText("Already added");
        } else {
          setButtonText("Failed");
        }
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <article
      className="overflow-hidden rounded-2xl border border-white/10
              bg-white/5 shadow-lg transition hover:border-white/25"
    >
      <div className="flex h-full flex-col space-y-4 p-4 text-white">
        <div>
          <h2 className="text-2xl font-bold">{game.name}</h2>
        </div>

        <p className="text-sm text-white/80">Publisher: {game.publisher}</p>

        <div className="flex items-center gap-4 text-sm text-white/50">
          <span className="flex items-center gap-1 text-white/50">
            <Gamepad2 className="h-4 w-4" />
            {game.platform}
          </span>

          <span className="flex items-center gap-1">
            <Tag className="h-4 w-4" />
            {game.genre}
          </span>
        </div>

        <span className="flex items-center gap-1 text-sm text-white/50">
          <CalendarDays className="h-4 w-4" />
          {game.year}
        </span>

        <button
          type="button"
          onClick={() => void handleAddToLibrary()}
          disabled={isSubmitting}
          className="mt-auto w-full cursor-pointer rounded-xl bg-indigo-600 px-4 py-3 font-semibold text-white
          transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Adding..." : buttonText}
        </button>
      </div>
    </article>
  );
}
