import Link from "next/link";
import { IconLayoutDashboard, IconBarbell } from "@tabler/icons-react";
import StartWorkoutButton from "@/components/start-workout-button";

export function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background flex flex-row flex-1 justify-center">
      <div className="flex flex-row h-16 justify-center items-center w-full sm:w-1/4">
        <div className="flex flex-1 justify-center">
          <Link href="/dashboard" className="flex items-center">
            <IconLayoutDashboard className="h-6 w-6" />
          </Link>
        </div>

        <div className="flex flex-1 justify-center">
          <StartWorkoutButton />
        </div>

        <div className="flex flex-1 justify-center">
          <Link href="/workouts/1" className="flex items-center">
            <IconBarbell className="h-6 w-6" />
          </Link>
        </div>
      </div>
    </nav>
  );
}
