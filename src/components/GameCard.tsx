import type { Game } from "../types/game";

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
    <article className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-lg backdrop-blur-sm">
      <div className="space-y-4 p-4 text-white">
        <div>
          <h2 className="text-2xl font-bold">{game.name}</h2>
        </div>
        <p className="text-sm text-white/50">Publisher: {game.publisher}</p>
        <p className="text-sm text-white/50">Platform: {game.platform}</p>
        <p className="text-sm text-white/50">Relase year: {game.year}</p>

        <button
          type="button"
          className="w-full rounded-xl bg-gradient-to-r from-fuchsia-500 to-purple-500 px-4 py-3 font-semibold text-white transition hover:opacity-70 cursor-pointer"
        >
          + Add to Library
        </button>
      </div>
    </article>
  );
}
