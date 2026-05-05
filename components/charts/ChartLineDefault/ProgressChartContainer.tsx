"use client";

import { useState } from "react";
import { ProgressChartUI } from "./ProgressChartUI";
import { useExerciseProgress } from "./useExerciseProgress";
import { getExerciseDataPointsAction } from "@/lib/actions/getExerciseDataPointsAction";

type MetricType = "weight" | "reps";

export function ProgressChartContainer({
  data,
  initialExerciseName,
  availableExercises,
}: {
  data: any;
  initialExerciseName: string;
  availableExercises: string[];
}) {
  const [selectedMetric, setSelectedMetric] = useState<MetricType>("weight");
  const [selectedExercise, setSelectedExercise] = useState(initialExerciseName);
  const [chartData, setChartData] = useState(data);
  const [isLoading, setIsLoading] = useState(false);

  const { weightOverTime, repsOverTime } = useExerciseProgress({
    data: chartData,
    exerciseName: selectedExercise,
  });

  const displayData =
    selectedMetric === "weight" ? weightOverTime : repsOverTime;

  const handleExerciseChange = async (exerciseName: string) => {
    setSelectedExercise(exerciseName);
    setIsLoading(true);
    try {
      const newData = await getExerciseDataPointsAction(exerciseName);
      setChartData(newData);
    } catch (error) {
      console.error("Error fetching exercise data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ProgressChartUI
      data={displayData}
      selectedMetric={selectedMetric}
      onMetricChange={setSelectedMetric}
      selectedExercise={selectedExercise}
      onExerciseChange={handleExerciseChange}
      availableExercises={availableExercises}
      isLoading={isLoading}
    />
  );
}
