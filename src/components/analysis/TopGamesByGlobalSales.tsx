import type { TopGameByGlobalSales } from "../../types/analysis";

type TopGamesByGlobalSalesSectionProps = {
  games: TopGameByGlobalSales[];
  isLoading: boolean;
};

/**
 * Renders the top 10 games ranked by global sales.
 *
 * @param props - Section data and loading state.
 * @returns Top games by global sales section.
 */
export default function TopGamesByGlobalSalesSection({
  games,
  isLoading,
}: TopGamesByGlobalSalesSectionProps) {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg">
      <div className="mb-4">
        <h2 className="text-2xl font-semibold">Top 10 Games by Global Sales</h2>
        <p className="text-white/65">
          Ranked by global sales for the currently selected filters.
        </p>
      </div>

      {isLoading ? <p className="text-white/70">Loading top games...</p> : null}

      {!isLoading && games.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-white/70">
          No games matched the selected filters.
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
                <th className="px-3 py-3 text-right">Global Sales</th>
              </tr>
            </thead>
            <tbody>
              {games.map((game, index) => (
                <tr key={game.id} className="border-b border-white/5">
                  <td className="px-3 py-3 text-white/70">{index + 1}</td>
                  <td className="px-3 py-3 font-medium">{game.name}</td>
                  <td className="px-3 py-3 text-white/70">{game.year ?? "—"}</td>
                  <td className="px-3 py-3 text-white/70">{game.platform}</td>
                  <td className="px-3 py-3 text-white/70">{game.publisher}</td>
                  <td className="px-3 py-3 text-white/70">{game.genre}</td>
                  <td className="px-3 py-3 text-right font-semibold">{game.globalSales}M</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </section>
  );
}