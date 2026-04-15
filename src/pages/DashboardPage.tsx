import { useMemo, useState } from "react";
import GameCard from "../components/GameCard";
import GameFilters from "../components/gameFilters";
import Pagination from "../components/pagination";
import { useGames } from "../hooks/useGames";
import { filterGames, getGenres, getPlatforms, getPublishers } from "../utils/gameFilters";
import type { Game } from "../types/game";
import "./Dashboard.css";

/**
 * Renders the dashboard page and displays paginated games.
 *
 * @returns The dashboard page component.
 */
export default function DashboardPage() {
  const { games, pagination, isLoading, errorMessage, goToPage, goToNextPage, goToPreviousPage, changeLimit } =
    useGames();

  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedGenre, setSelectedGenre] = useState<string>("All Genres");
  const [selectedPlatform, setSelectedPlatform] = useState<string>("All Platforms");
  const [selectedPublisher, setSelectedPublisher] = useState<string>("All Publishers");

  const genres = useMemo<string[]>(() => getGenres(games), [games]);
  const platforms = useMemo<string[]>(() => getPlatforms(games), [games]);
  const publishers = useMemo<string[]>(() => getPublishers(games), [games]);

  const filteredGames = useMemo<Game[]>(() => {
    return filterGames(games, {
      searchTerm,
      selectedGenre,
      selectedPlatform,
      selectedPublisher,
    });
  }, [games, searchTerm, selectedGenre, selectedPlatform, selectedPublisher]);

  return (
    <main className="min-h-screen bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 px-6 py-8 text-white">
      <section className="mx-auto max-w-7xl space-y-8">
        <header className="space-y-2">
          <h1 className="text-5xl font-bold tracking-tight">Discover Games</h1>
          <p className="text-lg text-white/65">
            Page {pagination.page} of {pagination.totalPages} · total {pagination.totalEntries} games
          </p>
        </header>

        <GameFilters
          searchTerm={searchTerm}
          selectedGenre={selectedGenre}
          selectedPlatform={selectedPlatform}
          selectedPublisher={selectedPublisher}
          genres={genres}
          platforms={platforms}
          publishers={publishers}
          limit={pagination.limit}
          onSearchChange={setSearchTerm}
          onGenreChange={setSelectedGenre}
          onPlatformChange={setSelectedPlatform}
          onPublisherChange={setSelectedPublisher}
          onLimitChange={changeLimit}
        />

        {isLoading ? <p className="text-white/70">Loading games...</p> : null}

        {errorMessage ? (
          <div className="rounded-xl border border-red-400/20 bg-red-500/10 p-4 text-red-200">{errorMessage}</div>
        ) : null}

        {!isLoading && !errorMessage ? (
          <>
            {filteredGames.length === 0 ? (
              <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-white/70">
                No games matched your filter.
              </div>
            ) : (
              <section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
                {filteredGames.map((game) => (
                  <GameCard key={game.id} game={game} />
                ))}
              </section>
            )}

            <Pagination
              pagination={pagination}
              onPrevious={goToPreviousPage}
              onNext={goToNextPage}
              onPageSelect={goToPage}
            />
          </>
        ) : null}
      </section>
    </main>
  );
}
