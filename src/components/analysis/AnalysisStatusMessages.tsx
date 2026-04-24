type AnalysisStatusMessagesProps = {
  isLoadingFilterOptions: boolean;
  filterOptionsErrorMessage: string;
  errorMessage: string;
};

/**
 * Renders loading and error messages for the analysis page.
 *
 * @param props - Status and error state for filter options and analysis data.
 * @returns Status message block.
 */
export default function AnalysisStatusMessages({
  isLoadingFilterOptions,
  filterOptionsErrorMessage,
  errorMessage,
}: AnalysisStatusMessagesProps) {
  return (
    <>
      {isLoadingFilterOptions ? (
        <p className="text-white/70">Loading filter options...</p>
      ) : null}

      {filterOptionsErrorMessage ? (
        <div className="rounded-xl border border-red-400/20 bg-red-500/10 p-4 text-red-200">
          {filterOptionsErrorMessage}
        </div>
      ) : null}

      {errorMessage ? (
        <div className="rounded-xl border border-red-400/20 bg-red-500/10 p-4 text-red-200">
          {errorMessage}
        </div>
      ) : null}
    </>
  );
}