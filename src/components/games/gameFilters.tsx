import type { ChangeEvent } from "react";
import SearchableSelect from "../ui/searchableSelect";
type GameFiltersProps = {
  searchTerm: string;
  selectedGenre: string;
  selectedPlatform: string;
  selectedPublisher: string;
  genres: string[];
  platforms: string[];
  publishers: string[];
  limit: number;
  onSearchTermChange: (value: string) => void;
  onGenreChange: (value: string) => void;
  onPlatformChange: (value: string) => void;
  onPublisherChange: (value: string) => void;
  onLimitChange: (limit: number) => void;
};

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
  onSearchTermChange,
  onGenreChange,
  onPlatformChange,
  onPublisherChange,
  onLimitChange,
}: GameFiltersProps) {
  /**
   * Handles search input changes.
   *
   * @param event - Input change event.
   * @returns Nothing.
   */
  function handleSearchChange(event: ChangeEvent<HTMLInputElement>): void {
    onSearchTermChange(event.target.value);
  }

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
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-5">
        <div>
          <label htmlFor="game-name-search" className="mb-2 block text-sm text-white/70">
            Search by name
          </label>

          <input
            id="game-name-search"
            type="text"
            value={searchTerm}
            onChange={handleSearchChange}
            placeholder="Search game name..."
            className="w-full rounded-xl border border-white/10 bg-white/15 px-4 py-3 text-white placeholder:text-white/40 outline-none"
          />
        </div>

        <SearchableSelect
          label="Genre"
          options={genres}
          selectedValue={selectedGenre}
          defaultValue="All Genres"
          placeholder="Search genre..."
          onChange={onGenreChange}
        />

        <SearchableSelect
          label="Platform"
          options={platforms}
          selectedValue={selectedPlatform}
          defaultValue="All Platforms"
          placeholder="Search platform..."
          onChange={onPlatformChange}
        />

        <SearchableSelect
          label="Publisher"
          options={publishers}
          selectedValue={selectedPublisher}
          defaultValue="All Publishers"
          placeholder="Search publisher..."
          onChange={onPublisherChange}
        />

        <div>
          <label className="mb-2 block text-sm text-white/70">Results per page</label>
          <select
          
            value={limit}
            onChange={handleLimitSelect}
            className="w-full rounded-xl border border-white/10 bg-white/15 px-4 py-3 text-white outline-none"
          >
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
      </div>
    </section>
  );
}
