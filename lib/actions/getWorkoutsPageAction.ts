"use server";

import { getWorkoutsPage } from "@/lib/db/workouts";

export async function getWorkoutsPageAction(
  page: number = 1,
  pageSize: number = 10,
) {
  return await getWorkoutsPage(page, pageSize);
}
