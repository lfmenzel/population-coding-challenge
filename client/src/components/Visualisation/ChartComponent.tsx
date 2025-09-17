import { FC, useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart.tsx";
import { cn } from "@/helper.ts";
import { useTranslation } from "react-i18next";

export interface ChartComponentProps {
  data?: any[];
  className?: string;
}

export const ChartComponent: FC<ChartComponentProps> = ({
  data,
  className = "",
}) => {
  const chartConfig = {
    data: {
      label: "totalPopulation",
      color: "var(--colors-chart-chart-4)",
    },
  } satisfies ChartConfig;

  const { t } = useTranslation();

  interface ChartDataType {
    year: string;
    totalPopulation: number;
  }

  const [chartData, setChartData] = useState<ChartDataType[]>([]);

  useEffect(() => {
    if (data) {
      setChartData(
        data.map((row) => {
          return {
            year: String(row.Year),
            totalPopulation: row["Total Population"],
          };
        }),
      );
    }
  }, [data]);

  return (
    <ChartContainer
      config={chartConfig}
      className={cn("h-[300px] w-full", className)}
    >
      {chartData && (
        <BarChart accessibilityLayer data={chartData}>
          <CartesianGrid vertical={true} />
          <XAxis
            dataKey="year"
            tickLine={false}
            tickMargin={10}
            axisLine={true}
            className="font-bold text-lg"
          />
          <YAxis
            tickLine={false}
            tickFormatter={(value) => {
              return `${value / 1000000}${t("population.unit")}`;
            }}
            className="font-bold text-lg"
          />
          <Bar dataKey="totalPopulation" fill="var(--color-data)" radius={4} />
          <ChartTooltip
            labelClassName="text-sm font-bold"
            content={
              <ChartTooltipContent
                formatter={(value, name) => (
                  <div className="text-muted-foreground flex min-w-[130px] items-center text-sm">
                    {t(`population.${name}`)}
                    <div className="text-foreground flex items-baseline gap-0.5 font-mono font-medium tabular-nums ml-2">
                      {value.toLocaleString(t("locale"))}
                    </div>
                  </div>
                )}
              />
            }
          />
        </BarChart>
      )}
    </ChartContainer>
  );
};
