"use client";

import { TrendingUp } from "lucide-react";
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import type { ChartPoint } from "./useExerciseProgress";

type MetricType = "weight" | "reps";

export function ProgressChartUI({
  data,
  selectedMetric,
  onMetricChange,
  selectedExercise,
  onExerciseChange,
  availableExercises,
  isLoading,
}: {
  data: ChartPoint[];
  selectedMetric: MetricType;
  onMetricChange: (metric: MetricType) => void;
  selectedExercise: string;
  onExerciseChange: (exercise: string) => void;
  availableExercises: string[];
  isLoading: boolean;
}) {
  const metricLabel =
    selectedMetric === "weight" ? "Weight (kg)" : "Reps (avg)";

  const chartConfig = {
    value: {
      label: metricLabel,
      color: "var(--chart-1)",
    },
  } satisfies ChartConfig;

  return (
    <Card className="w-full sm:w-1/2">
      <CardHeader>
        <div className="space-y-4">
          <div>
            <CardTitle>Exercise Progress</CardTitle>
            <CardDescription>Weight progression over time</CardDescription>
          </div>
          <div className="flex gap-4">
            <Select
              value={selectedExercise}
              onValueChange={onExerciseChange}
              disabled={isLoading}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select exercise..." />
              </SelectTrigger>
              <SelectContent>
                {availableExercises.map((exercise) => (
                  <SelectItem key={exercise} value={exercise}>
                    {exercise}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select
              value={selectedMetric}
              onValueChange={onMetricChange}
              disabled={isLoading}
            >
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Select metric..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="weight">Weight / time</SelectItem>
                <SelectItem value="reps">Reps / time</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {data.length > 0 ? (
          <ChartContainer config={chartConfig}>
            <LineChart data={data} margin={{ left: 12, right: 12 }}>
              <CartesianGrid vertical={false} />

              <XAxis
                dataKey="label"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />

              <YAxis />

              <ChartTooltip
                cursor={false}
                content={
                  <ChartTooltipContent
                    labelFormatter={(label, payload) => {
                      const rawDate = payload?.[0]?.payload?.date;

                      if (!rawDate) return label;

                      return new Date(rawDate).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      });
                    }}
                  />
                }
              />

              <Line
                dataKey="value"
                type="monotone"
                stroke="var(--color-value)"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ChartContainer>
        ) : (
          <div className="flex h-64 items-center justify-center text-muted-foreground">
            No data available for {selectedExercise}
          </div>
        )}
      </CardContent>

      <CardFooter className="flex-col items-start gap-2 text-sm">
        <div className="flex gap-2 font-medium leading-none">
          Tracking strength progression <TrendingUp className="h-4 w-4" />
        </div>
        <div className="text-muted-foreground leading-none">
          Based on logged workout sessions
        </div>
      </CardFooter>
    </Card>
  );
}
