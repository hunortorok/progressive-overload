"use server";

import { WorkoutState } from "@/app/(protected)/workout/[workoutId]/types";
import { saveWorkout } from "@/lib/db/workouts";

export async function saveWorkoutAction(
  workoutId: string,
  state: WorkoutState,
) {
  return await saveWorkout(workoutId, state);
}
