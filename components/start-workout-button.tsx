import { createWorkoutWithRedirect } from "@/lib/actions/createWorkoutWithRedirect";
import { Button } from "./ui/button";

export default function StartWorkoutButton() {
  return (
    <form action={createWorkoutWithRedirect}>
      <Button type="submit" variant="outline" size="lg">
        Start Workout
      </Button>
    </form>
  );
}
