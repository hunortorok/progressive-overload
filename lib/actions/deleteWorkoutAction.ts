"use server";

import { deleteWorkout } from "@/lib/db/workouts";

export async function deleteWorkoutAction(workoutId: string) {
  return await deleteWorkout(workoutId);
}
