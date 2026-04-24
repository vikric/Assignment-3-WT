import SalesByYearChart from "./SalesByYearChart";
import type { SalesByYearPoint } from "../../types/analysis";

type GlobalSalesByYearSectionProps = {
  salesByYear: SalesByYearPoint[];
  selectedYear: number | null;
  isLoadingOverview: boolean;
  onYearSelect: (year: number) => void;
};

/**
 * Renders the yearly global sales overview section.
 *
 * @param props - Section data, loading state and year selection callback.
 * @returns Yearly sales overview section.
 */
export default function GlobalSalesByYearSection({
  salesByYear,
  selectedYear,
  isLoadingOverview,
  onYearSelect,
}: GlobalSalesByYearSectionProps) {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg">
      <div className="mb-4 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Global Sales by Year</h2>
          <p className="text-sm text-white/65">
            Click a year to drill down into the genre breakdown for that period.
          </p>
        </div>
      </div>

      {isLoadingOverview ? (
        <p className="text-white/70">Loading yearly analysis...</p>
      ) : null}

      {!isLoadingOverview && salesByYear.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-white/70">
          No yearly sales data matched your filters.
        </div>
      ) : null}

      {!isLoadingOverview && salesByYear.length > 0 ? (
        <SalesByYearChart
          data={salesByYear}
          selectedYear={selectedYear}
          onYearSelect={onYearSelect}
        />
      ) : null}
    </section>
  );
}