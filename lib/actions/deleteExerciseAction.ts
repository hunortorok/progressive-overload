"use server";

import { deleteExercise } from "@/lib/db/workouts";

export async function deleteExerciseAction(exerciseId: string) {
  return await deleteExercise(exerciseId);
}
