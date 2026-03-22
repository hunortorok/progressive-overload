import WorkoutForm from "@/app/(protected)/workout/[workoutId]/_components/WorkoutForm";
import { WorkoutData } from "@/lib/db/workouts";
export default async function WorkoutPageUI({
  workoutData,
}: {
  workoutData: WorkoutData;
}) {
  return (
    <div>
      <WorkoutForm />
    </div>
  );
}
