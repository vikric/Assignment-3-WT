import type { Game } from "../types/game";
import { CalendarDays, Tag, Gamepad2 } from "lucide-react";

type GameCardProps = {
  game: Game;
};

/**
 * Renders a single game card.
 *
 * @param game The game to display.
 * @returns A styled game card component.
 */
export default function GameCard({ game }: GameCardProps) {
  return (
    <article className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-lg backdrop-blur-sm transition hover:border-white/25 ">
      <div className="space-y-4 p-4 text-white">
        <div>
          <h2 className="text-2xl font-bold">{game.name}</h2>
        </div>
        <p className="text-sm text-white/80">Publisher: {game.publisher}</p>
        <div className="flex items-center gap-4 text-sm text-white/50">
          <span className="flex items-center gap-1 text-white/50">
            <Gamepad2 className="h-4 w-4" />
            {game.platform}
          </span>
          <span className="flex items-center gap-1 text-white/50">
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
          className="w-full rounded-xl bg-indigo-600 px-4 py-3 font-semibold text-white transition hover:bg-indigo-500 cursor-pointer"
        >
          + Add to Library
        </button>
      </div>
    </article>
  );
}
