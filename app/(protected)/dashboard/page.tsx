import { WorkoutsList } from "@/app/(protected)/workouts/[page]/WorkoutsList";
import { getWorkoutsPageAction } from "@/lib/actions/getWorkoutsPageAction";
import ProgressChart from "@/components/charts/ChartLineDefault/ProgressChart";

export default async function ProtectedPage() {
  const pageNum = 1;
  const pageSize = 2;

  const { workouts, totalPages } = await getWorkoutsPageAction(
    pageNum,
    pageSize,
  );
  return (
    <div className="flex flex-col items-center w-full">
      <ProgressChart exerciseName="Bench Press" />
      <WorkoutsList
        initialWorkouts={workouts}
        initialPage={pageNum}
        totalPages={totalPages}
        pageSize={pageSize}
      />
    </div>
  );
}
