import WorkoutForm from "@/app/(protected)/workout/[workoutId]/_components/WorkoutForm";
export default async function WorkoutPageUI({
  workoutData,
  workoutId,
}: {
  workoutData: any;
  workoutId: string;
}) {
  console.log("Workout data in UI:", workoutData);
  return (
    <div className="flex flex-col w-full items-center">
      <WorkoutForm initialData={workoutData} workoutId={workoutId} />
    </div>
  );
}
