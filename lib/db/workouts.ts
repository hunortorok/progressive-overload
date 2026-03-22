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

export async function getWorkout(workoutId: string) {
  const { supabase, user } = await getAuthUser();

  const { data, error } = await supabase
    .from("workouts")
    .select()
    .eq("id", workoutId)
    .eq("user_id", user.id)
    .single();

  if (error) throw error;

  return data;
}
