import { ChartLineDefault } from "@/components/charts/ChartLineDefault";
import StartWorkoutButton from "@/components/start-workout-button";
import { WorkoutList } from "@/app/(protected)/workouts/[page]/WorkoutsList";
import { InfoIcon } from "lucide-react";

export default function ProtectedPage() {
  return (
    <div className="flex-1 w-full flex flex-col gap-12">
      <div className="w-full flex flex-col justify-center">
        <div className="bg-accent text-sm p-3 px-5 rounded-md text-foreground flex gap-3 items-center">
          <InfoIcon size="16" strokeWidth={2} />
          This is a protected page that you can only see as an authenticated
          user
        </div>
        <ChartLineDefault />
        {/* <WorkoutList /> */}
        <StartWorkoutButton />
      </div>
    </div>
  );
}
