import SearchableSelect from "../ui/searchableSelect";

type AnalysisFiltersProps = {
  selectedGenre: string;
  selectedPlatform: string;
  selectedPublisher: string;
  genres: string[];
  platforms: string[];
  publishers: string[];
  onGenreChange: (value: string) => void;
  onPlatformChange: (value: string) => void;
  onPublisherChange: (value: string) => void;
};

/**
 * Renders analysis-specific filters that control the chart data.
 *
 * @param props - Filter values and change handlers.
 * @returns Filter section for the analysis page.
 */
export default function AnalysisFilters({
  selectedGenre,
  selectedPlatform,
  selectedPublisher,
  genres,
  platforms,
  publishers,
  onGenreChange,
  onPlatformChange,
  onPublisherChange,
}: AnalysisFiltersProps) {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/5 p-5 ">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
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
      </div>
    </section>
  );
}
