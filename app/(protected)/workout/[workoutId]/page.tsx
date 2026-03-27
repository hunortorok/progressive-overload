import WorkoutPageUI from "@/app/(protected)/workout/[workoutId]/_components/WorkoutPageUI";
import { getWorkoutById } from "@/lib/db/workouts";

export default async function WorkoutPage({
  params,
}: {
  params: { workoutId: string };
}) {
  const { workoutId } = await params;
  const workoutData = await getWorkoutById(workoutId);

  if (!workoutData) return <div>Workout not found</div>;

  return <WorkoutPageUI workoutData={workoutData} workoutId={workoutId} />;
}
