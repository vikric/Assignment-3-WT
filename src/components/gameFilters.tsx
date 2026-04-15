import type { ChangeEvent } from "react";

type GameFiltersProps = {
  searchTerm: string;
  selectedGenre: string;
  selectedPlatform: string;
  selectedPublisher: string;
  genres: string[];
  platforms: string[];
  publishers: string[];
  limit: number;
  onSearchChange: (value: string) => void;
  onGenreChange: (value: string) => void;
  onPlatformChange: (value: string) => void;
  onPublisherChange: (value: string) => void;
  onLimitChange: (limit: number) => void;
}

/**
 * Renders the game filter controls.
 *
 * @param props - Filter values and change handlers.
 * @returns Filter form component.
 */
export default function GameFilters({
  searchTerm,
  selectedGenre,
  selectedPlatform,
  selectedPublisher,
  genres,
  platforms,
  publishers,
  limit,
  onSearchChange,
  onGenreChange,
  onPlatformChange,
  onPublisherChange,
  onLimitChange,
}: GameFiltersProps) {
  /**
   * Handles page size selection.
   *
   * @param event - Select change event.
   * @returns Nothing.
   */
  function handleLimitSelect(event: ChangeEvent<HTMLSelectElement>): void {
    onLimitChange(Number(event.target.value));
  }

  return (
    <section className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        <input
          type="text"
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search games..."
          className="rounded-xl border border-white/10 bg-white/15 px-4 py-3 text-white outline-none placeholder:text-white"
        />

        <select value={selectedGenre} onChange={(event) => onGenreChange(event.target.value)}>
          {genres.map((genre) => (
            <option key={genre} value={genre} className="bg-slate-900">
              {genre}
            </option>
          ))}
        </select>

        <select value={selectedPlatform} onChange={(event) => onPlatformChange(event.target.value)}>
          {platforms.map((platform) => (
            <option key={platform} value={platform} className="bg-slate-900">
              {platform}
            </option>
          ))}
        </select>

        <select value={selectedPublisher} onChange={(event) => onPublisherChange(event.target.value)}>
          {publishers.map((publisher) => (
            <option key={publisher} value={publisher} className="bg-slate-900">
              {publisher}
            </option>
          ))}
        </select>

        <select value={limit} onChange={handleLimitSelect}>
          <option value={8} className="bg-slate-900">
            8 per page
          </option>
          <option value={12} className="bg-slate-900">
            12 per page
          </option>
          <option value={20} className="bg-slate-900">
            20 per page
          </option>
        </select>
      </div>
    </section>
  );
}
