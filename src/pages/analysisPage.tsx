import { useState } from "react";
import AnalysisFilters from "../components/analysis/AnalysisFilters";
import SalesByGenreChart from "../components/analysis/SalesByGenreChart";
import SalesByYearChart from "../components/analysis/SalesByYearChart";
import { useGameFilterOptions } from "../hooks/useGameFilterOptions";
import { useGameSalesAnalysis } from "../hooks/useGameSalesAnalysis";

/**
 * Renders the analysis page with interactive aggregated charts.
 *
 * @returns Analysis page component.
 */
export default function AnalysisPage() {
  const [selectedGenre, setSelectedGenre] = useState<string>("All Genres");
  const [selectedPlatform, setSelectedPlatform] = useState<string>("All Platforms");
  const [selectedPublisher, setSelectedPublisher] = useState<string>("All Publishers");

  const {
    genres,
    platforms,
    publishers,
    isLoading: isLoadingFilterOptions,
    errorMessage: filterOptionsErrorMessage,
  } = useGameFilterOptions();

  const { salesByYear, salesByGenre, selectedYear, isLoadingOverview, isLoadingBreakdown, errorMessage, selectYear } =
    useGameSalesAnalysis({
      selectedGenre,
      selectedPlatform,
      selectedPublisher,
    });

  return (
    <section className="min-h-screen bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 px-6 py-8 text-white">
      <div className="mx-auto max-w-7xl space-y-8">
        <header className="space-y-2">
          <h1 className="text-5xl font-bold tracking-tight">Analysis</h1>
          <p className="text-lg text-white/65">
            Explore aggregated sales data across the entire catalogue without rendering all raw rows in one chart.
          </p>
        </header>

        <AnalysisFilters
          selectedGenre={selectedGenre}
          selectedPlatform={selectedPlatform}
          selectedPublisher={selectedPublisher}
          genres={genres}
          platforms={platforms}
          publishers={publishers}
          onGenreChange={setSelectedGenre}
          onPlatformChange={setSelectedPlatform}
          onPublisherChange={setSelectedPublisher}
        />

        {isLoadingFilterOptions ? <p className="text-white/70">Loading filter options...</p> : null}

        {filterOptionsErrorMessage ? (
          <div className="rounded-xl border border-red-400/20 bg-red-500/10 p-4 text-red-200">
            {filterOptionsErrorMessage}
          </div>
        ) : null}

        {errorMessage ? (
          <div className="rounded-xl border border-red-400/20 bg-red-500/10 p-4 text-red-200">{errorMessage}</div>
        ) : null}

        <section className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg ">
          <div className="mb-4 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold">Global Sales by Year</h2>
              <p className="text-sm text-white/65">
                Click a year to drill down into the genre breakdown for that period.
              </p>
            </div>
          </div>

          {isLoadingOverview ? <p className="text-white/70">Loading yearly analysis...</p> : null}

          {!isLoadingOverview && salesByYear.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-white/70">
              No yearly sales data matched your filters.
            </div>
          ) : null}

          {!isLoadingOverview && salesByYear.length > 0 ? (
            <SalesByYearChart data={salesByYear} selectedYear={selectedYear} onYearSelect={selectYear} />
          ) : null}
        </section>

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

          {selectedYear !== null && !isLoadingBreakdown && salesByGenre.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-white/70">
              No genre breakdown matched the selected year and filters.
            </div>
          ) : null}

          {selectedYear !== null && !isLoadingBreakdown && salesByGenre.length > 0 ? (
            <SalesByGenreChart data={salesByGenre} />
          ) : null}
        </section>
      </div>
    </section>
  );
}
