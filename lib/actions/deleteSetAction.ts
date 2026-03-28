"use server";

import { deleteSet } from "@/lib/db/workouts";

export async function deleteSetAction(setId: string) {
  return await deleteSet(setId);
}
