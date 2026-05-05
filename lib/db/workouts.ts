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
  const { supabase } = await getAuthUser();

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

export async function saveWorkoutMeta(workoutId: string, state: WorkoutState) {
  const { supabase } = await getAuthUser();

  if (!state.name && !state.date) return; // nothing to save

  const { error } = await supabase
    .from("workouts")
    .update({ name: state.name, date: state.date })
    .eq("id", workoutId);

  if (error) console.error("Error saving workout meta:", error);
}

// Save exercises + sets (upsert is fine)
export async function saveWorkoutExercises(
  workoutId: string,
  state: WorkoutState,
) {
  const { supabase } = await getAuthUser();

  const exercisesToUpsert = state.workout_exercises.map((ex) => ({
    id: ex.id,
    workout_id: workoutId,
    name: ex.name,
    order: ex.order,
  }));

  if (exercisesToUpsert.length > 0) {
    const { error } = await supabase
      .from("workout_exercises")
      .upsert(exercisesToUpsert);
    if (error) console.error("Error saving exercises:", error);
  }

  const setsToUpsert = state.workout_exercises.flatMap((ex) =>
    ex.exercise_sets.map((s) => ({
      id: s.id,
      exercise_id: ex.id,
      reps: s.reps,
      weight: s.weight,
      order: s.order,
    })),
  );

  if (setsToUpsert.length > 0) {
    const { error } = await supabase.from("exercise_sets").upsert(setsToUpsert);
    if (error) console.error("Error saving sets:", error);
  }
}

export async function deleteWorkout(workoutId: string) {
  const { supabase } = await getAuthUser();

  const { error } = await supabase
    .from("workouts")
    .delete()
    .eq("id", workoutId);

  if (error) {
    console.error("Error deleting workout:", error);
  } else {
    console.log("Workout deleted");
  }
}

export async function deleteExercise(exerciseId: string) {
  const { supabase } = await getAuthUser();
  const { error } = await supabase
    .from("workout_exercises")
    .delete()
    .eq("id", exerciseId);

  if (error) console.error("Error deleting exercise:", error);
  else console.log("Exercise deleted");
}

export async function deleteSet(setId: string) {
  const { supabase } = await getAuthUser();
  const { error } = await supabase
    .from("exercise_sets")
    .delete()
    .eq("id", setId);

  if (error) console.error("Error deleting set:", error);
  else console.log("Set deleted");
}

export async function getExerciseDataPoints(exerciseName: string) {
  const { supabase } = await getAuthUser();
  const { data, error } = await supabase
    .from("exercise_sets")
    .select(
      `
    weight,
    reps,
    workout_exercises!inner (
      workouts!inner (
        date
      ),
      base_exercises!inner (
        exercise_name
      )
    )
  `,
    )
    .not("weight", "is", null)
    .eq("workout_exercises.base_exercises.exercise_name", exerciseName);

  if (error) {
    console.error(error);
    return [];
  }

  console.log("Data points for exercise", exerciseName, data);
  return data || [];
}

export async function getUniqueExerciseNames() {
  const { supabase } = await getAuthUser();
  const { data, error } = await supabase
    .from("base_exercises")
    .select("exercise_name")
    .order("exercise_name", { ascending: true });

  if (error) {
    console.error("Error fetching exercise names:", error);
    return [];
  }

  // Extract names and deduplicate using a Set, preserving order
  const uniqueNames = Array.from(
    new Set(
      (data ?? []).map((item: { exercise_name: string }) => item.exercise_name),
    ),
  );

  return uniqueNames;
}
