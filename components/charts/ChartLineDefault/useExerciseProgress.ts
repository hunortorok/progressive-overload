import { useMemo } from "react";
import { format } from "date-fns";

type RawSet = {
  weight: number | null;
  reps: number | null;
  workout_exercises: {
    name?: string;
    workouts: {
      date: string;
    };
    base_exercises?: {
      exercise_name?: string;
    };
  };
};

export type ChartPoint = {
  date: string;
  label: string;
  value: number;
};

type UseExerciseProgressParams = {
  data: RawSet[];
  exerciseName: string;
};

export function useExerciseProgress({
  data,
  exerciseName,
}: UseExerciseProgressParams) {
  return useMemo(() => {
    if (!data?.length) {
      return {
        weightOverTime: [],
        repsOverTime: [],
      };
    }

    const weightMap = new Map<string, number>();
    const repsMap = new Map<string, number[]>();

    for (const row of data) {
      const exercise = row.workout_exercises;
      const date = exercise?.workouts?.date;
      const exerciseTypeName =
        exercise?.base_exercises?.exercise_name ?? exercise?.name;

      if (!exercise || exerciseTypeName !== exerciseName || !date) continue;

      // --- WEIGHT (max per day)
      if (row.weight != null) {
        const current = weightMap.get(date);
        if (!current || row.weight > current) {
          weightMap.set(date, row.weight);
        }
      }

      // --- REPS (avg per day later, for now collect)
      if (row.reps != null) {
        if (!repsMap.has(date)) {
          repsMap.set(date, []);
        }
        repsMap.get(date)!.push(row.reps);
      }
    }

    const weightOverTime: ChartPoint[] = Array.from(weightMap.entries())
      .sort((a, b) => new Date(a[0]).getTime() - new Date(b[0]).getTime())
      .map(([date, value]) => ({
        date, // full ISO (for tooltip)
        label: format(new Date(date), "MM/dd"), // axis
        value,
      }));

    const repsOverTime: ChartPoint[] = Array.from(repsMap.entries())
      .sort((a, b) => new Date(a[0]).getTime() - new Date(b[0]).getTime())
      .map(([date, values]) => ({
        date,
        label: format(new Date(date), "MM/dd"),
        value: values.reduce((a, b) => a + b, 0) / values.length,
      }));

    return {
      weightOverTime,
      repsOverTime,
    };
  }, [data, exerciseName]);
}
