import type { SalesByGenrePoint } from "../../types/analysis";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";

type SalesByGenreChartProps = {
  data: SalesByGenrePoint[];
};


/**
 * Renders the drill-down chart for global sales grouped by genre.
 *
 * @param props - Chart data.
 * @returns Horizontal bar chart for genre breakdown.
 */
export default function SalesByGenreChart({ data }: SalesByGenreChartProps) {
  return (
    <div className="w-full min-w-0">
      <ResponsiveContainer width="100%" height={360}>
        <BarChart data={data} layout="vertical" margin={{ top: 16, right: 16, left: 16, bottom: 16 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.12)" />

          <XAxis type="number" unit="M" stroke="#FFF" />
          <YAxis stroke="#FFF" type="category" dataKey="genre" width={100} interval={0} />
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
            itemStyle={{
              color: "black",
            }}
          />
          <Bar dataKey="totalGlobalSales" radius={[0, 8, 8, 0]} fill="#818cf8" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
