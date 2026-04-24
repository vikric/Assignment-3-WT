import { useState } from "react";
import AnalysisFilters from "../components/analysis/AnalysisFilters";
import GenreBreakdownSection from "../components/analysis/GenreBreakdown";
import GlobalSalesByYearSection from "../components/analysis/GlobalSalesByYear";
import TopGamesByGlobalSalesSection from "../components/analysis/TopGamesByGlobalSales";
import TopGamesByUserRatingSection from "../components/analysis/TopGamesByUserRating";
import { useGameFilterOptions } from "../hooks/useGameFilterOptions";
import { useGameSalesAnalysis } from "../hooks/useGameSalesAnalysis";
import AnalysisStatusMessages from "../components/analysis/AnalysisStatusMessages";

/**
 * Renders the analysis page with interactive aggregated charts.
 *
 * @returns Analysis page component.
 */
export default function AnalysisPage() {
  const [selectedGenre, setSelectedGenre] = useState<string>("All Genres");
  const [selectedPlatform, setSelectedPlatform] =
    useState<string>("All Platforms");
  const [selectedPublisher, setSelectedPublisher] =
    useState<string>("All Publishers");

  const {
    genres,
    platforms,
    publishers,
    isLoading: isLoadingFilterOptions,
    errorMessage: filterOptionsErrorMessage,
  } = useGameFilterOptions();

  const {
    salesByYear,
    salesByGenre,
    topGamesByGlobalSales,
    topGamesByUserRating,
    selectedYear,
    isLoadingOverview,
    isLoadingBreakdown,
    isLoadingTopLists,
    errorMessage,
    selectYear,
  } = useGameSalesAnalysis({
    selectedGenre,
    selectedPlatform,
    selectedPublisher,
  });

  return (
    <section className="min-h-screen bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 px-6 py-8 text-white">
      <div className="mx-auto max-w-7xl space-y-8">
        <header className="space-y-2">
          <h1 className="text-5xl font-bold tracking-tight">Analysis</h1>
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

        {/* Show Status messages */}
        <AnalysisStatusMessages
          isLoadingFilterOptions={isLoadingFilterOptions}
          filterOptionsErrorMessage={filterOptionsErrorMessage}
          errorMessage={errorMessage}
        />

        {/* Show Global Sales section */}
        <GlobalSalesByYearSection
          salesByYear={salesByYear}
          selectedYear={selectedYear}
          isLoadingOverview={isLoadingOverview}
          onYearSelect={selectYear}
        />

        {/* Show Genre breakdown section */}
        <GenreBreakdownSection
          selectedYear={selectedYear}
          salesByGenre={salesByGenre}
          isLoadingBreakdown={isLoadingBreakdown}
        />

        {/* Show Top games listed by global sales section */}
        <TopGamesByGlobalSalesSection
          games={topGamesByGlobalSales}
          isLoading={isLoadingTopLists}
        />

        {/* Show top games listed by user rating section */}
        <TopGamesByUserRatingSection
          games={topGamesByUserRating}
          isLoading={isLoadingTopLists}
        />
      </div>
    </section>
  );
}
