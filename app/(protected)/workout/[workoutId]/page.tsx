import WorkoutPageUI from "@/components/WorkoutPageUI/WorkoutPageUI";
import { getWorkout } from "@/lib/db/workouts";

export default async function WorkoutPage({
  params,
}: {
  params: { workoutId: string };
}) {
  const { workoutId } = await params;
  const workoutData = await getWorkout(workoutId);

  if (!workoutData) return <div>Workout not found</div>;

  return <WorkoutPageUI workoutData={workoutData} />;
}
