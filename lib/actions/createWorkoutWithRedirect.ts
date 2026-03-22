"use server";
import { redirect } from "next/navigation";
import { createWorkout } from "../db/workouts";

export async function createWorkoutWithRedirect() {
  let data;
  try {
    data = await createWorkout();
  } catch (error) {
    console.log("error", error);
  }
  if (data?.id) {
    redirect(`/workout/${data?.id}`);
  }
}
