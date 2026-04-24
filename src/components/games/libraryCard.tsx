import type { ChangeEvent } from "react";
import type { Library } from "../../types/library";
import { CalendarDays, Tag, Gamepad2 } from "lucide-react";

type LibraryCardProps = {
  library: Library;
  onDelete: (libraryId: number) => Promise<void>;
  onStatusChange: (
    libraryId: number,
    status: Library["status"],
  ) => Promise<void>;
  onRatingChange: (libraryId: number, rating: number | null) => Promise<void>;
};

const STATUS_OPTIONS: Library["status"][] = [
  "backlog",
  "playing",
  "completed",
  "dropped",
];

/**
 * Renders one entry from the user's library.
 *
 * @param props - Component props.
 * @returns A library card component.
 */
export default function LibraryCard({
  library,
  onDelete,
  onStatusChange,
  onRatingChange,
}: LibraryCardProps) {
  /**
   * Handles status selection changes.
   *
   * @param event - Select change event.
   */
  function handleStatusChange(event: ChangeEvent<HTMLSelectElement>): void {
    const nextStatus = event.target.value as Library["status"];
    void onStatusChange(library.id, nextStatus);
  }

  /**
   * Handles rating selection changes.
   *
   * @param event - Select change event.
   */
  function handleRatingChange(event: ChangeEvent<HTMLSelectElement>): void {
    const value = event.target.value;

    if (value === "") {
      void onRatingChange(library.id, null);
      return;
    }

    void onRatingChange(library.id, Number(value));
  }

  return (
    <article
      className="
    h-full overflow-hidden rounded-2xl border border-white/10 bg-white/5
    shadow-lg transition hover:border-white/25
  "
    >
      <div className="flex h-full flex-col p-4 text-white">
        <div className="space-y-4">
          <div>
            <h2 className="text-2xl font-bold">{library.game_name}</h2>
            <p className="mt-1 text-white/70">Publisher: {library.publisher}</p>
          </div>

          <div className="flex items-center gap-4 text-white/60">
            <span className="flex items-center gap-1">
              <Gamepad2 className="h-4 w-4" />
              {library.platform}
            </span>

            <span className="flex items-center gap-1">
              <Tag className="h-4 w-4" />
              {library.genre}
            </span>
          </div>

          <span className="flex items-center gap-1 text-white/60">
            <CalendarDays className="h-4 w-4" />
            {library.year}
          </span>
        </div>

        <div className="mt-auto space-y-4 pt-6">
          <div className="space-y-2">
            <label className="block pl-2  text-white/70">Status</label>
            <select
              value={library.status}
              onChange={handleStatusChange}
              className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none"
            >
              {STATUS_OPTIONS.map((statusOption) => (
                <option
                  key={statusOption}
                  value={statusOption}
                  className="bg-slate-900"
                >
                  {statusOption.charAt(0).toUpperCase() + statusOption.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="flex pl-2 items-center  text-white/70">
              Rating
            </label>
            <select
              value={library.rating ?? ""}
              onChange={handleRatingChange}
              className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none"
            >
              <option value="" className="bg-slate-900">
                No rating
              </option>
              {Array.from({ length: 10 }, (_, index) => index + 1).map(
                (ratingValue) => (
                  <option
                    key={ratingValue}
                    value={ratingValue}
                    className="bg-slate-900"
                  >
                    {ratingValue}/10
                  </option>
                ),
              )}
            </select>
          </div>

          <button
            type="button"
            onClick={() => void onDelete(library.id)}
            className="w-full cursor-pointer rounded-xl bg-indigo-600 px-4 py-3
            font-semibold text-white transition hover:bg-red-500"
          >
            Remove from Library
          </button>
        </div>
      </div>
    </article>
  );
}
