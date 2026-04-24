import type { Game } from "../../types/game";
import { useState } from "react";
import { CalendarDays, Tag, Gamepad2 } from "lucide-react";
import { addGameToLibrary } from "../../services/libraryService";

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
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [buttonText, setButtonText] = useState<string>("+ Add to Library");

  /**
   * Handles add-to-library button clicks.
   *
   * @returns Promise that resolves when submission is complete.
   */
  async function handleAddToLibrary(): Promise<void> {
    try {
      setIsSubmitting(true);
      await addGameToLibrary(game.id);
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

        <p className=" text-white/80">Publisher: {game.publisher}</p>

        <div className="flex items-center gap-4 text-white/50">
          <span className="flex items-center gap-1 text-white/50">
            <Gamepad2 className="h-4 w-4" />
            {game.platform}
          </span>

          <span className="flex items-center gap-1">
            <Tag className="h-4 w-4" />
            {game.genre}
          </span>
        </div>

        <span className="flex items-center gap-1 text-white/50">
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
