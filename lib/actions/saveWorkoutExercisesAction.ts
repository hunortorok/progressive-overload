"use server";

import { WorkoutState } from "@/app/(protected)/workout/[workoutId]/types";
import { saveWorkoutExercises } from "@/lib/db/workouts";

export async function saveWorkoutExercisesAction(
  workoutId: string,
  state: WorkoutState,
) {
  return await saveWorkoutExercises(workoutId, state);
}
