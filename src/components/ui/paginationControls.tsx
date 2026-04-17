import type { PaginationState } from "../../types/pagination.types";
import { getVisiblePageNumbers } from "../../utils/pagination";

type PaginationProps = {
  pagination: PaginationState;
  onPrevious: () => void;
  onNext: () => void;
  onPageSelect: (pageNumber: number) => void;
};

/**
 * Renders pagination controls.
 *
 * @param props - Pagination state and handlers.
 * @returns Pagination component.
 */
export default function Pagination({ pagination, onPrevious, onNext, onPageSelect }: PaginationProps) {
  const visiblePageNumbers = getVisiblePageNumbers(pagination.page, pagination.totalPages, 4);

  const firstVisiblePage = visiblePageNumbers[0];
  const lastVisiblePage = visiblePageNumbers[visiblePageNumbers.length - 1];

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <button
        type="button"
        onClick={onPrevious}
        disabled={!pagination.hasPrevPage}
        className="rounded-xl border border-white/10 bg-white/10 px-4 py-2 disabled:cursor-not-allowed disabled:opacity-40"
      >
        &lt;
      </button>

      {firstVisiblePage > 1 ? (
        <button
          type="button"
          onClick={() => onPageSelect(1)}
          className="rounded-xl border border-white/10 bg-white/10 px-4 py-2"
        >
          1
        </button>
      ) : null}

      {visiblePageNumbers.map((pageNumber) => {
        const isActivePage = pageNumber === pagination.page;

        return (
          <button
            key={pageNumber}
            type="button"
            onClick={() => onPageSelect(pageNumber)}
            className={[
              "rounded-xl border px-4 py-2",
              isActivePage
                ? "border-indigo-400 bg-indigo-500 text-white"
                : "border-white/10 bg-white/10 text-white hover:bg-white/15",
            ].join(" ")}
          >
            {pageNumber}
          </button>
        );
      })}

      {lastVisiblePage < pagination.totalPages ? (
        <button
          type="button"
          onClick={() => onPageSelect(pagination.totalPages)}
          className="rounded-xl border border-white/10 bg-white/10 px-4 py-2"
        >
          {pagination.totalPages}
        </button>
      ) : null}

      <button
        type="button"
        onClick={onNext}
        disabled={!pagination.hasNextPage}
        className="rounded-xl border border-white/10 bg-white/10 px-4 py-2 disabled:cursor-not-allowed disabled:opacity-40"
      >
        &gt;
      </button>
    </div>
  );
}
