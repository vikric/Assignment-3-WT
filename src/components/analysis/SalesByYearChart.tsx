import type { SalesByYearPoint } from "../../types/analysis";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, Rectangle } from "recharts";

type SalesByYearChartProps = {
  data: SalesByYearPoint[];
  selectedYear: number | null;
  onYearSelect: (year: number) => void;
};

type CustomBarShapeProps = {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  payload?: SalesByYearPoint;
  radius?: number | [number, number, number, number]};

function renderBarShape(props: CustomBarShapeProps, selectedYear: number | null, onYearSelect: (year: number) => void) {
  const { x = 0, y = 0, width = 0, height = 0, payload, radius = [8, 8, 0, 0],} = props;

  if (!payload) {
    return null;
  }

  const isSelected = payload.year === selectedYear;
  const fill = isSelected ? "#818cf8" : "rgba(129,140,248,0.55)";

  return (
    <Rectangle
      x={x}
      y={y}
      width={width}
      height={height}
      fill={fill}
      cursor="pointer"
      radius={radius}
      onClick={() => onYearSelect(payload.year)}
    />
  );
}

/**
 * Renders the overview chart for global sales grouped by year.
 *
 * @param props - Chart data and selection handler.
 * @returns Interactive yearly sales chart.
 */
export default function SalesByYearChart({ data, selectedYear, onYearSelect }: SalesByYearChartProps) {
  /**
   * Handles clicks on chart bars and safely extracts the selected year.
   *
   * @param entry - Recharts callback payload.
   * @returns Nothing.
   */

  return (
    <div className="w-full min-w-0">
      <ResponsiveContainer width="100%" height={360}>
        <BarChart data={data} margin={{ top: 16, right: 16, left: 8, bottom: 16 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.12)" />
          <XAxis dataKey="year" stroke="#FFF" interval={1}/>
          <YAxis stroke="#FFF" unit="M" />
          <Tooltip
            cursor={false}
            contentStyle={{
              backgroundColor: "#5979c3",
              border: "10px solid rgba(255,255,255,0.1)",
              borderRadius: "16px",
            }}
            formatter={(value) => {
              return [`${value}M`, "Global sales"];
            }}
            labelFormatter={(value) => `Year: ${value}`}
          />
          <Bar dataKey="totalGlobalSales" shape={(props) => renderBarShape(props, selectedYear, onYearSelect)} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
