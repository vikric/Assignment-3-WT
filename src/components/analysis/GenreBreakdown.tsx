import SalesByGenreChart from "./SalesByGenreChart";
import type { SalesByGenrePoint } from "../../types/analysis";

type GenreBreakdownSectionProps = {
  selectedYear: number | null;
  salesByGenre: SalesByGenrePoint[];
  isLoadingBreakdown: boolean;
};

/**
 * Renders the genre breakdown section for the selected year.
 *
 * @param props - Section data and loading state.
 * @returns Genre breakdown section.
 */
export default function GenreBreakdownSection({
  selectedYear,
  salesByGenre,
  isLoadingBreakdown,
}: GenreBreakdownSectionProps) {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg backdrop-blur-sm">
      <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Genre Breakdown</h2>
          <p className="text-sm text-white/65">
            {selectedYear === null
              ? "Select a year in the overview chart to inspect the most important genres."
              : `Detailed global sales breakdown for ${selectedYear}.`}
          </p>
        </div>
      </div>

      {selectedYear === null ? (
        <div className="rounded-2xl border border-dashed border-white/10 bg-white/5 p-8 text-white/70">
          No year selected yet.
        </div>
      ) : null}

      {selectedYear !== null && isLoadingBreakdown ? (
        <p className="text-white/70">Loading genre breakdown...</p>
      ) : null}

      {selectedYear !== null &&
      !isLoadingBreakdown &&
      salesByGenre.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-white/70">
          No genre breakdown matched the selected year and filters.
        </div>
      ) : null}

      {selectedYear !== null &&
      !isLoadingBreakdown &&
      salesByGenre.length > 0 ? (
        <SalesByGenreChart data={salesByGenre} />
      ) : null}
    </section>
  );
}