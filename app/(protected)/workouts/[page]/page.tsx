import { WorkoutsList } from "./WorkoutsList";
import { getWorkoutsPageAction } from "@/lib/actions/getWorkoutsPageAction";

export default async function WorkoutsPage({
  params,
}: {
  params: { page: string };
}) {
  const { page } = await params;
  const pageNum = parseInt(page, 10) || 1;
  const pageSize = 10;

  const { workouts, totalPages } = await getWorkoutsPageAction(
    pageNum,
    pageSize,
  );

  // TODO: URL doesn't update when navigating to next page

  return (
    <div className="flex flex-col items-center w-full">
      <WorkoutsList
        initialWorkouts={workouts}
        initialPage={pageNum}
        totalPages={totalPages}
        pageSize={pageSize}
      />
    </div>
  );
}
