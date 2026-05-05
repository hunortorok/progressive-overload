"use server";

import { getUniqueExerciseNames } from "@/lib/db/workouts";

export async function getUniqueExerciseNamesAction() {
  return await getUniqueExerciseNames();
}
