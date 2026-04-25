import GameFilters from "../components/games/gameFilters";
import LibraryCard from "../components/games/libraryCard";
import Pagination from "../components/ui/paginationControls";
import { useGameFilterOptions } from "../hooks/useGameFilterOptions";
import { useLibrary } from "../hooks/useLibrary";

/**
 * Renders the authenticated user's library page.
 *
 * @returns The library page component.
 */
export default function MyLibraryPage() {
  const {
    genres,
    platforms,
    publishers,
    isLoading: isLoadingFilterOptions,
    errorMessage: filterOptionsErrorMessage,
  } = useGameFilterOptions();

  const {
    library,
    pagination,
    isLoading,
    errorMessage,
    searchTerm,
    selectedGenre,
    selectedPlatform,
    selectedPublisher,
    handleSearchTermChange,
    handleGenreChange,
    handlePlatformChange,
    handlePublisherChange,
    goToPage,
    goToNextPage,
    goToPreviousPage,
    changeLimit,
    removeLibraryEntry,
    updateEntryStatus,
    updateEntryRating,
  } = useLibrary();

  return (
    <main className="min-h-screen bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 px-6 py-8 text-white">
      <section className="mx-auto max-w-7xl space-y-8">
        <header className="space-y-2">
          <h1 className="text-5xl font-bold tracking-tight">My Library</h1>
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
          onSearchTermChange={handleSearchTermChange}
          onGenreChange={handleGenreChange}
          onPlatformChange={handlePlatformChange}
          onPublisherChange={handlePublisherChange}
          onLimitChange={changeLimit}
        />

        {isLoadingFilterOptions ? <p className="text-white/70">Loading filter options...</p> : null}

        {filterOptionsErrorMessage ? (
          <div className="rounded-xl border border-red-400/20 bg-red-500/10 p-4 text-red-200">
            {filterOptionsErrorMessage}
          </div>
        ) : null}

        {isLoading ? <p className="text-white/70">Loading library...</p> : null}

        {errorMessage ? (
          <div className="rounded-xl border border-red-400/20 bg-red-500/10 p-4 text-red-200">{errorMessage}</div>
        ) : null}

        {!isLoading && !errorMessage ? (
          <>
            {library.length === 0 ? (
              <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-white/70">
                No games matched your filter.
              </div>
            ) : (
              <section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
                {library.map((libraryEntry) => (
                  <LibraryCard
                    key={libraryEntry.id}
                    library={libraryEntry}
                    onDelete={removeLibraryEntry}
                    onStatusChange={updateEntryStatus}
                    onRatingChange={updateEntryRating}
                  />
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
