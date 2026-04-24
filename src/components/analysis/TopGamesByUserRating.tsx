import type { TopGameByUserRating } from "../../types/analysis";

type TopGamesByUserRatingSectionProps = {
  games: TopGameByUserRating[];
  isLoading: boolean;
};

/**
 * Renders the top 10 games ranked by average user rating.
 *
 * @param props - Section data and loading state.
 * @returns Top games by user rating section.
 */
export default function TopGamesByUserRatingSection({
  games,
  isLoading,
}: TopGamesByUserRatingSectionProps) {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg">
      <div className="mb-4">
        <h2 className="text-2xl font-semibold">Top 10 Games by User Rating</h2>
        <p className="text-white/65">
          Ranked by average rating from all users in the library.
        </p>
      </div>

      {isLoading ? (
        <p className="text-white/70">Loading user ratings...</p>
      ) : null}

      {!isLoading && games.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-white/70">
          No rated games matched the selected filters.
        </div>
      ) : null}

      {!isLoading && games.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="text-left text-white/70">
              <tr className="border-b border-white/10">
                <th className="px-3 py-3">#</th>
                <th className="px-3 py-3">Game</th>
                <th className="px-3 py-3">Year</th>
                <th className="px-3 py-3">Platform</th>
                <th className="px-3 py-3">Publisher</th>
                <th className="px-3 py-3">Genre</th>
                <th className="px-3 py-3 text-right">Avg Rating</th>
                <th className="px-3 py-3 text-right">Votes</th>
              </tr>
            </thead>
            <tbody>
              {games.map((game, index) => (
                <tr key={game.id} className="border-b border-white/5">
                  <td className="px-3 py-3 text-white/70">{index + 1}</td>
                  <td className="px-3 py-3 font-medium">{game.name}</td>
                  <td className="px-3 py-3 text-white/70">
                    {game.year ?? "—"}
                  </td>
                  <td className="px-3 py-3 text-white/70">{game.platform}</td>
                  <td className="px-3 py-3 text-white/70">{game.publisher}</td>
                  <td className="px-3 py-3 text-white/70">{game.genre}</td>
                  <td className="px-3 py-3 text-right font-semibold">
                    {game.averageRating}
                  </td>
                  <td className="px-3 py-3 text-right text-white/70">
                    {game.ratingCount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </section>
  );
}
