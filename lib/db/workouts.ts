import { WorkoutState } from "@/app/(protected)/workout/[workoutId]/types";
import getAuthUser from "../auth/getAuthUser";

export type WorkoutData = {
  id: string;
  user_id: string;
  created_at: string;
  name: string;
  date: string;
};

export async function createWorkout() {
  const { supabase, user } = await getAuthUser();

  const { data, error } = await supabase
    .from("workouts")
    .insert({ user_id: user.id })
    .select()
    .single();

  if (error) throw error;

  return data;
}

export async function getWorkoutById(workoutId: string) {
  const { supabase, user } = await getAuthUser();

  const { data: workoutData, error } = await supabase
    .from("workouts")
    .select(
      `
      id,
      name,
      date,
      workout_exercises (
        id,
        name,
        exercise_sets (
          id,
          reps,
          weight
        )
      )
    `,
    )
    .eq("id", workoutId)
    .eq("user_id", user.id)
    .single();

  if (error) {
    console.error("Supabase error:", error);
  }

  return workoutData;
}

export async function getWorkoutsPage(page: number = 1, pageSize: number = 10) {
  const from = (page - 1) * pageSize;
  const to = page * pageSize - 1;
  const { supabase } = await getAuthUser();

  const { data, error, count } = await supabase
    .from("workouts")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false })
    .range(from, to);

  if (error) {
    console.error("Error fetching workouts:", error);
  }

  return {
    workouts: data || [],
    total: count || 0,
    page,
    pageSize,
    totalPages: Math.ceil((count || 0) / pageSize),
  };
}

export async function saveWorkout(workoutId: string, state: WorkoutState) {
  const { supabase } = await getAuthUser();

  try {
    // Upsert workout
    await supabase
      .from("workouts")
      .upsert({ id: workoutId, name: state.name, date: state.date });

    // Batch upsert exercises
    const exercisesToUpsert = state.workout_exercises.map((ex) => ({
      id: ex.id,
      workout_id: workoutId,
      name: ex.name,
    }));

    await supabase.from("workout_exercises").upsert(exercisesToUpsert);

    // Batch upsert sets
    const setsToUpsert = state.workout_exercises.flatMap((ex) =>
      ex.exercise_sets.map((s) => ({
        id: s.id,
        exercise_id: ex.id,
        reps: s.reps,
        weight: s.weight,
      })),
    );

    if (setsToUpsert.length > 0) {
      await supabase.from("exercise_sets").upsert(setsToUpsert);
    }

    return { success: true };
  } catch (error) {
    console.error("Server autosave error:", error);
    return { success: false, error };
  }
}
