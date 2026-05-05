import { getExerciseDataPointsAction } from "@/lib/actions/getExerciseDataPointsAction";
import { getUniqueExerciseNamesAction } from "@/lib/actions/getUniqueExerciseNamesAction";
import { ProgressChartContainer } from "./ProgressChartContainer";

export default async function ProgressChart({
  exerciseName,
}: {
  exerciseName: string;
}) {
  const data = await getExerciseDataPointsAction(exerciseName);
  const exerciseNames = await getUniqueExerciseNamesAction();

  return (
    <ProgressChartContainer
      data={data}
      initialExerciseName={exerciseName}
      availableExercises={exerciseNames}
    />
  );
}
