"use server";

import { getExerciseDataPoints } from "@/lib/db/workouts";

export async function getExerciseDataPointsAction(exerciseName: string) {
  return await getExerciseDataPoints(exerciseName);
}
