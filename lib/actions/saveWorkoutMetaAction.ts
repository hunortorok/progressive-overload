"use server";

import { WorkoutState } from "@/app/(protected)/workout/[workoutId]/types";
import { saveWorkoutMeta } from "@/lib/db/workouts";

export async function saveWorkoutMetaAction(
  workoutId: string,
  state: WorkoutState,
) {
  return await saveWorkoutMeta(workoutId, state);
}
