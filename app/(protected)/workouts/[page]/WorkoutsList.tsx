"use client";

import Link from "next/link";
import { FC, useState } from "react";
import { Edit } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getWorkoutsPageAction } from "@/lib/actions/getWorkoutsPageAction";
import { PaginationNav } from "./PaginationControls";

// TODO: Impelement infinite scroll instead of pagination controls
// TODO: Add loading skeleton that doesn't cause layout shift when loading new pages
// TODO: Add "No workouts yet" state with a call to action to start a workout
// TODO: Calling getWorkoutsPageAction in both the dashboard and workouts page causes duplicate data fetching
interface Workout {
  id: string;
  name: string;
  created_at: string;
}

interface WorkoutListProps {
  initialWorkouts: Workout[];
  initialPage: number;
  totalPages: number;
  pageSize: number;
}

export const WorkoutsList: FC<WorkoutListProps> = ({
  initialWorkouts,
  initialPage,
  totalPages,
  pageSize,
}) => {
  const [workouts, setWorkouts] = useState<Workout[]>(initialWorkouts);
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [loading, setLoading] = useState(false);

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

  const loadPage = async (page: number) => {
    setLoading(true);
    const { workouts: newWorkouts } = await getWorkoutsPageAction(
      page,
      pageSize,
    );
    setWorkouts(newWorkouts);
    setCurrentPage(page);
    setLoading(false);
    window.scrollTo({ top: 0, behavior: "smooth" }); // optional: scroll to top
  };

  return (
    <div className="space-y-4 w-full sm:w-1/2">
      {/* TODO: Add loading skeleton that doesn't cause layout shift when loading
      new pages */}
      {workouts.map((workout) => (
        <Card
          key={workout.id}
          className="flex items-center justify-between p-4"
        >
          <CardContent className="p-0 flex flex-row items-center justify-between w-full">
            <div className="flex flex-col sm:flex-row sm:gap-4">
              <span className="font-medium text-lg">{workout.name}</span>
              <span className="text-sm text-muted-foreground">
                {formatDate(workout.created_at)}
              </span>
            </div>
            <Link
              href={`/workout/${workout.id}`}
              className="text-primary hover:text-primary/80"
            >
              <Edit className="w-5 h-5" />
            </Link>
          </CardContent>
          <Separator />
        </Card>
      ))}
      <PaginationNav
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={loadPage}
      />
    </div>
  );
};
