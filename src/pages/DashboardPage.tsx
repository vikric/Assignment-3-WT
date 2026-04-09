import { useEffect, useMemo, useState } from "react";
import GameCard from "../components/GameCard";
import { fetchGames } from "../services/gameService";
import type { Game } from "../types/game";

/**
 * Renders the dashboard page and loads games from the API.
 *
 * @returns The dashboard page component.
 */
export default function DashboardPage() {
  const [games, setGames] = useState<Game[]>([]);
  /*   const [images, setImages] = useState<Game[]>([]); */
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedGenre, setSelectedGenre] = useState<string>("All Genres");
  const [selectedPlatform, setSelectedPlatform] = useState<string>("All Platforms");
  const [selectedPublisher, setSelectedPublisher] = useState<string>("All Publishers");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string>("");

  useEffect(() => {
    let isMounted = true;

    /**
     * Loads games from the API and updates local state.
     *
     * @returns Promise that resolves when loading is complete.
     */
    async function loadGames(): Promise<void> {
      try {
        setIsLoading(true);
        setErrorMessage("");

        const fetchedGames = await fetchGames();
        /*         const fetchedImages = await fetchImages(); */

        if (isMounted) {
          setGames(fetchedGames);
          /*           setImages(fetchedImages); */
        }
      } catch (error) {
        console.error("Fel vid hämtning av spel:", error);

        if (isMounted) {
          setErrorMessage("Kunde inte hämta spel från servern.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    void loadGames();

    return () => {
      isMounted = false;
    };
  }, []);

  const genres = useMemo<string[]>(() => {
    const uniqueGenres = new Set(games.map((game) => game.genre));
    return ["All Genres", ...Array.from(uniqueGenres)];
  }, [games]);

  const platforms = useMemo<string[]>(() => {
    const uniquePlatforms = new Set(games.map((game) => game.platform));
    return ["All Platforms", ...Array.from(uniquePlatforms)];
  }, [games]);

  const publishers = useMemo<string[]>(() => {
    const uniquePublishers = new Set(games.map((game) => game.publisher));
    return ["All Publishers", ...Array.from(uniquePublishers)];
  }, [games]);

  const filteredGames = useMemo<Game[]>(() => {
    return games.filter((game) => {
      const matchesSearch = game.name.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesGenre = selectedGenre === "All Genres" || game.genre === selectedGenre;

      const matchesPlatform = selectedPlatform === "All Platforms" || game.platform === selectedPlatform;

      const matchesPublisher = selectedPublisher === "All Publishers" || game.publisher === selectedPublisher;

      return matchesSearch && matchesGenre && matchesPlatform && matchesPublisher;
    });
  }, [games, searchTerm, selectedGenre, selectedPlatform, selectedPublisher]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-purple-800 px-6 py-8 text-white">
      <section className="mx-auto max-w-7xl space-y-8">
        <header className="space-y-2">
          <h1 className="text-5xl font-bold tracking-tight">Discover Games</h1>
          <p className="text-lg text-white/65">Browse our collection of {filteredGames.length} amazing games</p>
        </header>

        <section className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
            <input
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search games..."
              className="rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-white/45"
            />

            <select
              value={selectedGenre}
              onChange={(event) => setSelectedGenre(event.target.value)}
              className="rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none cursor-pointer"
            >
              {genres.map((genre) => (
                <option key={genre} value={genre} className="bg-slate-900">
                  {genre}
                </option>
              ))}
            </select>

            <select
              value={selectedPlatform}
              onChange={(event) => setSelectedPlatform(event.target.value)}
              className="rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none cursor-pointer"
            >
              {platforms.map((platform) => (
                <option key={platform} value={platform} className="bg-slate-900">
                  {platform}
                </option>
              ))}
            </select>

            <select
              value={selectedPublisher}
              onChange={(event) => setSelectedPublisher(event.target.value)}
              className="rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none cursor-pointer"
            >
              {publishers.map((publisher) => (
                <option key={publisher} value={publisher} className="bg-slate-900">
                  {publisher}
                </option>
              ))}
            </select>
          </div>
        </section>

        {isLoading ? <p className="text-white/70">Laddar spel...</p> : null}

        {errorMessage ? (
          <div className="rounded-xl border border-red-400/20 bg-red-500/10 p-4 text-red-200">{errorMessage}</div>
        ) : null}

        {!isLoading && !errorMessage ? (
          <>
            <p className="text-lg text-white/70">Showing {filteredGames.length} games</p>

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
          </>
        ) : null}
      </section>
    </main>
  );
}
