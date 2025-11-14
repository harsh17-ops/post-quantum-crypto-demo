"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { CryptoResult } from "@/lib/api";

interface ComparisonChartProps {
  data: CryptoResult[];
}

export function ComparisonChart({ data }: ComparisonChartProps) {
  // Transform data for chart
  const chartData = data.map((item) => ({
    method: item.method,
    "Keygen (ms)": parseFloat(item.keygen_ms.toFixed(2)),
    "Encapsulation (ms)": parseFloat(item.encaps_ms.toFixed(2)),
    "Decapsulation (ms)": parseFloat(item.decaps_ms.toFixed(2)),
  }));

  const COLORS = [
    "hsl(var(--color-chart-1))",
    "hsl(var(--color-chart-2))",
    "hsl(var(--color-chart-3))",
  ];

  return (
    <div className="w-full rounded-xl border border-border bg-card p-6 shadow-md">
      <h3 className="mb-6 text-lg font-semibold text-card-foreground">
        Performance Metrics Comparison
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          <XAxis dataKey="method" stroke="var(--color-foreground)" />
          <YAxis stroke="var(--color-foreground)" />
          <Tooltip
            contentStyle={{
              backgroundColor: "var(--color-background)",
              border: "1px solid var(--color-border)",
              borderRadius: "0.625rem",
            }}
            labelStyle={{ color: "var(--color-foreground)" }}
          />
          <Legend />
          <Bar dataKey="Keygen (ms)" fill={COLORS[0]} radius={[8, 8, 0, 0]} />
          <Bar
            dataKey="Encapsulation (ms)"
            fill={COLORS[1]}
            radius={[8, 8, 0, 0]}
          />
          <Bar
            dataKey="Decapsulation (ms)"
            fill={COLORS[2]}
            radius={[8, 8, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
